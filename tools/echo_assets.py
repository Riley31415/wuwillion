"""Build assets/echoes/, dark Echoes to loom past deep in the sea, whole bodies drawn from the game's own models. Nothing
shows them for now.

    python -I tools/echo_assets.py <models>

<models> is where the data export's unpak put ECHOES' meshes and stances, run from its root:

    src/unpak/bin/unpak.exe export client/<live build>/Client <models> "Character/Monster/.*/(<ECHOES' folders>)/
        (.*/)?(Model/(SP1/)?M[LBEP]1[A-Za-z]+Md[0-9]+(_Body)?|Stand(0?[12])?)\\.uasset$"

Each is posed in its battle stance, seen from its front left so it faces left, and made a shadow: DARK where it is in
shade, nearer the water's own colour where it is lit, thinning out towards its outline.
"""
import json
import re
import sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

OUT = Path(__file__).resolve().parent.parent / "assets" / "echoes"
SIZE = 480  # px, the picture's sides
MARGIN = 14  # px kept clear round the body, so nothing is cut off
SCALE = 2  # drawn this many times larger first, then brought down
YAW = 38  # degrees it is turned from side on towards us
DARK = (4, 11, 20)
WATER = (15, 34, 55)  # the deep water's colour (ocean.ts's waterBackground)
HINT = 0.7  # how near WATER an Echo's brightest parts come
BLUR = 1.6  # px
SOFT = 7  # px: how deep in from its outline an Echo takes to reach its full dark
EDGE = 0.45  # the share of its dark left at the outline and in its thinnest parts
# parts that are glows and smoke in the game, not body
GLOW = re.compile(r"fx|effect|trail|hide|shadow|glow|smoke|fire|mask", re.I)
# 3- and 4-cost Echoes, each by the folder its stance is in (the phantomitem table's StandAnim)
ECHOES = {
    "calamity-effigy": "ML1MuyuMd00201",
    "ceto": "ML1MiwangzhishouMd00501",
    "corrosaurus": "MP1ShijilongMd00101",
    "dragon-of-dirge": "ML1GuLongMd00101",
    "feilian-beringal": "ML1FerLianMd00201",
    "fog-lionarch": "ME1WanZhengShiZiMd00101",
    "glacio-dreadmane": "ME1BinlangMd00201",
    "glommoth": "MP1BingmengmaMd00201",
    "hecate": "MB1HecateMd00601",
    "impermanence-heron": "ML1WuChangluMd00601",
    "jue": "MB1SuiguangMd00501",
    "kelpie": "ML1LinrenMd00201",
    "kerasaur": "MP1JiaoeMd00401",
    "lady-of-the-sea": "ML1RongYaoHuiJinMd00201",
    "lampylumen-myriad": "ML1HuiYingMd00101",
    "lightcrusher": "MP1TaguanghuMd00501",
    "lioness-of-glory": "ML1RongYaoShiXiangMd00101",
    "mourning-aix": "ML1AiShengGuYuanMd00501",
    "nameless-explorer": "ML1WuMingTanSuoZheMd00401",
    "reactor-husk": "ML1LuXinJiHaiMd00101",
    "sentry-construct": "ML1ShiXiangGuiMd00201",
    "spearback": "ME1JiancuxiongMd00001",
    "the-false-sovereign": "ML1WeiZuoShenWangMd00601",
    "violet-feathered-heron": "ME1JingNiaoMd00301",
    "voidborne-construct": "MB1MingShiHuaShenMd00601",
    "wreckborn-siren": "ME1JianniangMd00401",
}


def transforms(rot: np.ndarray, pos: np.ndarray, scale: np.ndarray, parents: list[int]) -> np.ndarray:
    """each bone's 4x4 in the model's space, from its rotation (xyzw), place and scale in its parent's"""
    x, y, z, w = rot.T
    turn = np.array([[1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w)],
                     [2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w)],
                     [2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)]]).transpose(2, 0, 1)
    out = np.tile(np.eye(4), (len(rot), 1, 1))
    out[:, :3, :3] = turn * scale[:, None, :]
    out[:, :3, 3] = pos
    for i, parent in enumerate(parents):  # a parent always comes before its children
        if parent >= 0:
            out[i] = out[parent] @ out[i]
    return out


def posed(mesh: dict, stance: dict) -> tuple[np.ndarray, np.ndarray]:
    """the mesh's points and normals in the stance's first frame"""
    bones = mesh["skeleton"]
    parents = [b["parent"] for b in bones]
    rot, pos, scale = (np.array([b[k] for b in bones], dtype=float) for k in ("rot", "pos", "scale"))
    bind = transforms(rot, pos, scale, parents)
    index = {b["name"]: i for i, b in enumerate(bones)}
    for track in stance["tracks"]:
        i = index.get(track["bone"])
        if i is None:
            continue
        if track.get("rot"):
            rot[i] = track["rot"][:4]
        if track.get("pos") and track.get("mode") != "Skeleton":
            pos[i] = track["pos"][:3]
    move = transforms(rot, pos, scale, parents) @ np.linalg.inv(bind)
    points = np.array(mesh["pos"], dtype=float).reshape(-1, 3)
    normals = np.array(mesh["normal"], dtype=float).reshape(len(points), -1)[:, :3]
    on = np.array(mesh["bones"]).reshape(len(points), -1)
    weights = np.array(mesh["weights"], dtype=float).reshape(len(points), -1)
    skin = np.einsum("vb,vbij->vij", weights, move[on])
    return (np.einsum("vij,vj->vi", skin[:, :3, :3], points) + skin[:, :3, 3],
            np.einsum("vij,vj->vi", skin[:, :3, :3], normals))


def body(mesh: dict) -> np.ndarray:
    """the triangles, as points' indices, without the glows"""
    index, parts = np.array(mesh["idx"]), []
    for start, count, material in mesh["sections"]:
        if not GLOW.search(mesh["materials"][material]["slot"] or ""):
            parts.append(index[start:start + count * 3])
    return np.concatenate(parts).reshape(-1, 3)


def drawn(mesh: dict, stance: dict) -> tuple[np.ndarray, np.ndarray]:
    """the body in a square SIZE * SCALE wide: how lit each pixel is, and where it is, both 0-1"""
    c, s = np.cos(np.radians(YAW)), np.sin(np.radians(YAW))
    # a model faces +y with z up: across the screen, down it, and towards us
    view = np.array([[-c, -s, 0], [0, 0, -1], [-s, c, 0]])
    points, normals = (v @ view.T for v in posed(mesh, stance))
    corners = body(mesh)
    at, facing = points[corners], normals[corners]
    low, high = at[..., :2].min((0, 1)), at[..., :2].max((0, 1))
    side = SIZE * SCALE
    zoom = (side - 2 * MARGIN * SCALE) / (high - low).max()
    at[..., :2] = (at[..., :2] - (low + high) / 2) * zoom + side / 2
    # each triangle filled with random points, three a pixel, the nearest to us drawn last
    a, b = at[:, 1] - at[:, 0], at[:, 2] - at[:, 0]
    area = np.abs(a[:, 0] * b[:, 1] - a[:, 1] * b[:, 0]) / 2
    which = np.repeat(np.arange(len(at)), np.ceil(area * 3 + 2).astype(int))
    rng = np.random.default_rng(0)
    u, v = np.sqrt(rng.random(len(which))), rng.random(len(which))
    share = np.stack([1 - u, u * (1 - v), u * v], axis=1)
    spots = np.einsum("nk,nkj->nj", share, at[which])
    normal = np.einsum("nk,nkj->nj", share, facing[which])
    normal /= np.linalg.norm(normal, axis=1, keepdims=True) + 1e-9
    light = np.array([-0.45, -0.75, 0.5])
    order = np.argsort(spots[:, 2])
    pixel = spots[order, 1].astype(int) * side + spots[order, 0].astype(int)
    lit, there = np.zeros(side * side), np.zeros(side * side)
    lit[pixel] = np.abs(normal[order] @ (light / np.linalg.norm(light)))
    there[pixel] = 1
    return lit.reshape(side, side), there.reshape(side, side)


def smaller(values: np.ndarray, blur: float) -> np.ndarray:
    """0-1 values at SIZE, blurred by `blur` px"""
    img = Image.fromarray((np.clip(values, 0, 1) * 255).round().astype(np.uint8))
    img = img.resize((SIZE, SIZE), Image.BOX).filter(ImageFilter.GaussianBlur(blur))
    return np.asarray(img, dtype=float) / 255


def shadow(job: tuple[str, str, Path]) -> str:
    name, folder, models = job
    home = next(p for p in models.rglob(folder) if p.is_dir())
    # the model itself, not its recoloured skins (Md1xxxx), and of its parts the largest: the whole body
    meshes = [p for p in home.rglob("*.skmesh.json") if not re.search(r"Md1\d{4}", p.name)]
    mesh = json.loads(max(meshes, key=lambda p: p.stat().st_size).read_text(encoding="utf-8"))
    stances = sorted(home.rglob("*.anim.json"), key=lambda p: (not re.match(r"stand0?2", p.name, re.I), p.name))
    lit, there = drawn(mesh, json.loads(stances[0].read_text(encoding="utf-8")))
    alpha = smaller(there, BLUR)
    light = smaller(lit, BLUR) / np.maximum(alpha, 0.05)  # over the body alone, not dimmed by the empty round it
    near = np.clip((smaller(there, SOFT) - 0.4) / 0.6, 0, 1)  # about half at the outline
    alpha *= EDGE + (1 - EDGE) * near * near * (3 - 2 * near)
    shade = np.array(DARK) + np.clip(light, 0, 1)[..., None] * HINT * (np.array(WATER) - np.array(DARK))
    out = OUT / f"{name}.webp"
    pixels = np.dstack([shade, alpha * 255]).round().astype(np.uint8)
    Image.fromarray(pixels, "RGBA").save(out, quality=80, method=6)
    return f"{out.name} {out.stat().st_size} bytes"


def main() -> None:
    OUT.mkdir(exist_ok=True)
    with ProcessPoolExecutor(6) as pool:
        for line in pool.map(shadow, [(name, folder, Path(sys.argv[1])) for name, folder in ECHOES.items()]):
            print(line)


if __name__ == "__main__":
    main()
