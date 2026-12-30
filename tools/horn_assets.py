"""Build assets/peebs/webp/dragon-horns.webp: the horns of Jinhsi's Peach Blossom outfit (not used for now).

    python -I tools/horn_assets.py <folder>

<folder> holds the data export's `unpak export` of the live build with the regex `JinxiDragonHornMd20011/Model/`.
"""
import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image

OUT = Path(__file__).resolve().parent.parent / "assets/peebs/webp/dragon-horns.webp"
HORNS = "Client/Content/Aki/Character/Weapon/Prop/Role/JinxiProp"
MODEL = "Md20011"
WIDTH = 200


def horns(root: Path, size: int = 1000) -> Image.Image:
    """The pair from the front, textured and softly lit: the mesh lies with its x up and its z across."""
    base = root / HORNS / f"R2T1JinxiDragonHorn{MODEL}/Model"
    mesh = json.loads((base / f"R2T1JinxiDragonHorn{MODEL}.skmesh.json").read_text())
    texture = np.asarray(Image.open(base / f"T_R2T1JinxiDragonHorn{MODEL}_D.png").convert("RGB"), float) / 255
    at = np.array(mesh["pos"], float).reshape(-1, 3)[:, [2, 1, 0]]
    normals = np.array(mesh["normal"], float).reshape(-1, 4)[:, [2, 1, 0]]
    uvs = np.array(mesh["uv"][0], float).reshape(-1, 2)
    at -= (at.max(0) + at.min(0)) / 2
    scale = size * 0.86 / max(np.ptp(at[:, 0]), np.ptp(at[:, 2]))
    x, y, z = size / 2 + at[:, 0] * scale, size / 2 - at[:, 2] * scale, at[:, 1]
    sun = np.array([-0.4, -0.7, 0.6]) / np.linalg.norm([-0.4, -0.7, 0.6])
    out, depth = np.zeros((size, size, 4)), np.full((size, size), np.inf)
    for tri in np.array(mesh["idx"]).reshape(-1, 3):
        tx, ty = x[tri], y[tri]
        area = (tx[1] - tx[0]) * (ty[2] - ty[0]) - (tx[2] - tx[0]) * (ty[1] - ty[0])
        if abs(area) < 1e-9:
            continue
        x0, x1, y0, y1 = int(tx.min()), int(tx.max()) + 2, int(ty.min()), int(ty.max()) + 2
        px, py = np.meshgrid(np.arange(x0, x1) + 0.5, np.arange(y0, y1) + 0.5)
        b = ((px - tx[0]) * (ty[2] - ty[0]) - (tx[2] - tx[0]) * (py - ty[0])) / area
        c = ((tx[1] - tx[0]) * (py - ty[0]) - (px - tx[0]) * (ty[1] - ty[0])) / area
        a = 1 - b - c
        far = a * z[tri[0]] + b * z[tri[1]] + c * z[tri[2]]
        box = np.s_[y0:y1, x0:x1]
        seen = (a >= 0) & (b >= 0) & (c >= 0) & (far < depth[box])
        weights = np.stack([a, b, c], -1)[seen]
        uv, normal = weights @ uvs[tri] % 1, weights @ normals[tri]
        normal /= np.linalg.norm(normal, axis=1, keepdims=True) + 1e-9
        color = texture[(uv[:, 1] * (len(texture) - 1)).astype(int), (uv[:, 0] * (texture.shape[1] - 1)).astype(int)]
        lit = np.clip(color * (0.72 + 0.4 * np.clip(normal @ sun, 0, 1))[:, None], 0, 1)
        depth[box][seen] = far[seen]
        out[box][seen] = np.c_[lit, np.ones(len(lit))]
    img = Image.fromarray((out * 255).astype("uint8"), "RGBA").resize((size // 2, size // 2), Image.LANCZOS)
    return img.crop(img.getchannel("A").point(lambda a: 255 * (a > 12)).getbbox())


def main() -> None:
    img = horns(Path(sys.argv[1]))
    img = img.resize((WIDTH, round(img.height * WIDTH / img.width)), Image.LANCZOS)
    img.save(OUT, quality=90, method=6)
    print(f"{OUT.name} {img.width}x{img.height} {OUT.stat().st_size} bytes")


if __name__ == "__main__":
    main()
