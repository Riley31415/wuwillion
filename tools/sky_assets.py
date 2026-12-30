"""Build assets/skies/, the skies over the sea, each WIDE times as wide as high: mornye.webp from Mornye's convene
backdrop (T_LuckdrawBgMoNing_R) and the convene scene's starfield (T_Star), and the rest from BACKDROPS, other
backdrops of the game's, and LOADING, its loading screens, each cut at its horizon, its sides carried out (`carried`).

    python -I tools/sky_assets.py <raw> <convene> <loading>

<raw> and <convene> are folders of those names in the data export's convene output, of the live build.
<loading> holds LOADING's screens as encore.moe serves them, from
https://api-v2.encore.moe/resource/Data/Game/Aki/UI/UIResources/Common/Image/BgCg/Loading/<name>.webp (1920x1080;
the local extract lacks them).

The backdrop's glowing planet edge runs at an angle and is bright only to one side, so it is rotated level at its
brightest point and mirrored there: a symmetric arch, centred. It is cut off a little under where the arch meets
its sides, so a band of planet shows under the glow, and its top fades into SKY, the colour the page fills above it
with; past its ends the arch runs on down out of the frame, out to WIDE times the height. Its own stars, clustered
and mirrored, are taken out, and the starfield laid across the whole top instead, fading out into the glow.
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

OUT = Path(__file__).resolve().parent.parent / "assets" / "skies"
BG = "Client/Content/Aki/UI/UIResources/Common/Image/BgCgBig/{}.png"
ART = BG.format("T_LuckdrawBgMoNing_R")
SKY = (8, 10, 24)  # web/src/style.css's .sky background colour
UNDER = 90  # px of planet kept under the arch's ends
FADE = 0.35  # of the height, from the top, faded into SKY
STARS = "Client/Content/Aki/Scene/NewGacha/Textures/T_Star.png"
STARS_TO = 0.92  # of the height, from the top, the starfield reaches before it is gone into the glow
STAR_SCALE = 1.6  # the starfield's tiles enlarged, so its stars survive the page scaling the sky down
STAR_GAIN = 2.6  # and brightened
WIDE = 6  # the sky's width over its height: the arch carried on sideways, so a wide screen crops it, never stretches
ARCH_PX = 2400  # the arch's width in the saved image
# saved name: the backdrop (under BgCgBig: T_LuckdrawBg*_R a convene's) and the band of
# its height kept (the page cuts the top 23% of that), its bottom where the sky meets the sea; a thinner band is wider
# for its height, so less of a wide screen is its carried-on sides
BACKDROPS = {
    "shorekeeper": ("T_LuckdrawBgShouanren_R", (0.3, 1.0)),
    "sigrika": ("T_LuckdrawBgXiGeLiKa_R", (0.2, 0.74)),
    "cantarella": ("T_LuckdrawBgKanteleila_R", (0.2, 1.0)),
    "night": ("T_T_ViewSwitchBg", (0.25, 1.0)),
    "phoebe": ("T_LuckdrawBgFeibi_R", (0.25, 0.93)),
    "xiangliyao": ("T_LuckdrawBgXiangliyao_R", (0.2, 1.0)),
    "zhezhi": ("T_LuckdrawBgZhezhi_R", (0.2, 1.0)),
    "roccia": ("T_LuckdrawBgLuokeke_R", (0.15, 0.88)),
    "phrolova": ("T_LuckdrawBgFuluoluo_R", (0.05, 0.8)),
    "dusk": ("Activity/Activity32/RhythmShip/T_RhythmShipLevelBg", (0.0, 1.0)),
}
# the same from the loading screens: name under <loading>, band
LOADING = {
    "moon": ("T_BgloadingDamaobosszhan", (0.1, 0.6)),
    "clouds": ("T_BgloadingUGC_LNXT_03", (0.05, 0.6)),
    "whales": ("T_Dungeon_Linaxita016_UI", (0.0, 0.66)),
    "portal": ("T_Dungeon_Lahailuo26", (0.05, 0.65)),
}
BACKDROP_PX = 830  # a backdrop sky's height in the saved image, as tall as Mornye's
TRIM = 8  # px cut off every side of a backdrop first: some have a frame round them
SHADE_BLUR = 12  # an edge's colours are blurred down the rows by its height over this, so its detail does not streak
EDGE = 24  # px of a backdrop's outer columns its sides fade into, averaged across in each row
SIDE_FADE = 0.3  # of the height, in from a backdrop's edge, it takes to ease into its edge's colour
FAR_FADE = 1.2  # of the height, out from its edge, that colour takes to become both sides' one


def unstarred(img: Image.Image, glow: float) -> Image.Image:
    """The image without its stars (clustered, mirrored, haloed): the sky above the glow smoothed out entirely,
    easing back to the image itself over the last stretch before the glow row."""
    a = np.asarray(img, dtype=float)
    smooth = np.asarray(img.filter(ImageFilter.GaussianBlur(30)), dtype=float)
    keep = np.clip((np.arange(img.height) - 0.6 * glow) / (0.3 * glow), 0, 1)[:, None, None]
    return Image.fromarray((a * keep + smooth * (1 - keep)).round().astype(np.uint8))


def starfield(tile: Image.Image, width: int, height: int) -> np.ndarray:
    """The starfield laid across width x height, each tile turned or flipped differently so no repeat shows; 0-1."""
    turns = [None, Image.Transpose.ROTATE_90, Image.Transpose.ROTATE_180, Image.Transpose.FLIP_LEFT_RIGHT,
             Image.Transpose.ROTATE_270, Image.Transpose.FLIP_TOP_BOTTOM]
    field = Image.new("L", (width, height))
    size = tile.width
    for row in range(-(-height // size)):
        for col in range(-(-width // size)):
            turn = turns[(row * 5 + col * 2) % len(turns)]
            field.paste(tile.transpose(turn) if turn else tile, (col * size, row * size))
    return np.asarray(field, dtype=float) / 255


def edge(img: Image.Image) -> np.ndarray:
    """The planet's edge under the glow, as a parabola: in each column, the first row below the brightest (in the
    lower part) where the light falls under half; fitted only where the glow is bright, the dark end being noise."""
    lum = np.asarray(img.convert("L"), dtype=float)
    xs = np.arange(20, img.width - 20, 20)
    cores = [lum[img.height // 3:, x].argmax() + img.height // 3 for x in xs]
    bright = np.array([lum[y, x] for x, y in zip(xs, cores)])
    ys = np.array([y + np.argmax(lum[y:, x] < lum[y, x] / 2) for x, y in zip(xs, cores)])
    lit = bright >= 0.35 * bright.max()
    return np.polyfit(xs[lit], ys[lit], 2)


def widened(half: np.ndarray, curve: np.ndarray, width: int) -> np.ndarray:
    """The left half carried on past its outer edge to `width`: each new column is the edge's colours lowered as far
    as the arch's curve has fallen by then, SKY above them, so the arch runs on down out of the frame."""
    profile = half[:, :8].mean(axis=1)
    xs = np.arange(half.shape[1] - width, 0)
    drop = np.round(np.polyval(curve, xs) - np.polyval(curve, 0)).astype(int)
    rows = np.arange(half.shape[0])[:, None] - drop[None, :]
    pad = np.where((rows >= 0)[..., None], profile[np.clip(rows, 0, None)], np.array(SKY, dtype=float))
    return np.concatenate([pad, half], axis=1)


def carried(img: Image.Image, width: int) -> np.ndarray:
    """img centred in `width`, its sides carried on in its edges' colours, row by row (blurred down the rows), so a
    horizon runs on out of the frame: it eases into them over its outer SIDE_FADE of the height, and they into one
    colour for both sides, their mean blurred further, over the next FAR_FADE."""
    a = np.asarray(img, dtype=float)
    left = (width - img.width) // 2
    wide = np.empty((img.height, width, 3))
    blur = ImageFilter.GaussianBlur(img.height / SHADE_BLUR)
    shades = [np.asarray(img.crop((x0, 0, x0 + EDGE, img.height)).filter(blur), dtype=float).mean(axis=1)
              for x0 in (0, img.width - EDGE)]
    mean = Image.fromarray(((shades[0] + shades[1]) / 2).round().astype(np.uint8)[:, None].repeat(EDGE, axis=1))
    far = np.asarray(mean.filter(ImageFilter.GaussianBlur(img.height / 10)), dtype=float).mean(axis=1)
    band, reach = round(SIDE_FADE * img.height), FAR_FADE * img.height
    # each side: its shade, its own columns from the edge in, and the carried-on ones from the edge out
    sides = ((shades[0], range(band), range(left - 1, -1, -1)),
             (shades[1], range(img.width - 1, img.width - 1 - band, -1), range(left + img.width, width)))
    for shade, near, out in sides:
        for d, x in enumerate(near):
            t = 1 - d / band
            t = t * t * (3 - 2 * t)
            a[:, x] = a[:, x] * (1 - t) + shade * t
        for d, x in enumerate(out):
            t = min(1.0, d / reach)
            t = t * t * (3 - 2 * t)
            wide[:, x] = shade * (1 - t) + far * t
    wide[:, left:left + img.width] = a
    return wide


def backdrop(path: Path, name: str, rows: tuple[float, float]) -> None:
    """A backdrop's sky: cut to `rows` of its height, scaled to BACKDROP_PX high, carried out to WIDE times that."""
    img = Image.open(path).convert("RGB")
    top, bottom = round(rows[0] * img.height), round(rows[1] * img.height)
    img = img.crop((TRIM, max(TRIM, top), img.width - TRIM, min(img.height - TRIM, bottom)))
    img = img.resize((round(img.width * BACKDROP_PX / img.height), BACKDROP_PX), Image.LANCZOS)
    sky = carried(img, WIDE * BACKDROP_PX)
    out = OUT / f"{name}.webp"
    Image.fromarray(sky.round().astype(np.uint8)).save(out, quality=85, method=6)
    print(f"{out.name} {out.stat().st_size} bytes")


def main() -> None:
    OUT.mkdir(exist_ok=True)
    for name, (art, rows) in BACKDROPS.items():
        backdrop(Path(sys.argv[1]) / BG.format(art), name, rows)
    for name, (screen, rows) in LOADING.items():
        backdrop(Path(sys.argv[3]) / f"{screen}.webp", name, rows)
    img = Image.open(Path(sys.argv[1]) / ART).convert("RGB")
    lum = np.asarray(img.convert("L"), dtype=float)
    cols = np.arange(img.width)
    cores = lum[img.height // 3:].argmax(axis=0) + img.height // 3
    peak = int(np.convolve(lum[cores, cols], np.ones(51) / 51, mode="same").argmax())
    fit = edge(img)
    angle = float(np.degrees(np.arctan(2 * fit[0] * peak + fit[1])))
    pivot = float(np.polyval(fit, peak))
    # the turn uncovers the left edge, cropped off, and a corner under the arch, given the planet's dark colour
    dark = tuple(int(c) for c in np.asarray(img)[-20:].reshape(-1, 3).mean(axis=0))
    level = img.rotate(angle, Image.BICUBIC, center=(peak, pivot), fillcolor=dark)
    left = int(np.ceil(abs(np.tan(np.radians(angle))) * max(pivot, img.height - pivot))) + 4
    half = level.crop((left, 0, peak, img.height))
    curve = edge(half)
    ends = float(np.polyval(curve, 0))
    half = unstarred(half, pivot)
    half = np.asarray(half.crop((0, 0, half.width, min(half.height, round(ends) + UNDER))), dtype=float)
    fade = np.clip(np.arange(half.shape[0]) / (FADE * half.shape[0]), 0, 1)[:, None, None]
    half = half * fade + np.array(SKY, dtype=float) * (1 - fade)
    arch_width = 2 * half.shape[1]
    half = widened(half, curve, round(WIDE * half.shape[0] / 2))
    arch = np.concatenate([half, half[:, ::-1]], axis=1) / 255
    # the starfield, a touch blue, added over the sky as light (screen), fading out down towards the glow
    tile = Image.open(Path(sys.argv[2]) / STARS).convert("L")
    tile = tile.resize((round(tile.width * STAR_SCALE),) * 2, Image.LANCZOS)
    stars = np.clip(starfield(tile, arch.shape[1], arch.shape[0]) * STAR_GAIN, 0, 1)
    reach = np.clip(1 - np.arange(arch.shape[0]) / (STARS_TO * arch.shape[0]), 0, 1) ** 0.6
    light = stars[..., None] * reach[:, None, None] * np.array([0.9, 0.95, 1.0])
    arch = 1 - (1 - arch) * (1 - light)
    sky = Image.fromarray((arch * 255).round().astype(np.uint8))
    scale = ARCH_PX / arch_width
    out = OUT / "mornye.webp"
    sky.resize((round(sky.width * scale), round(sky.height * scale)), Image.LANCZOS).save(out, quality=85, method=6)
    print(f"levelled {angle:.1f} deg at x {peak}, ends {ends - pivot:.0f} px under the top of the arch; "
          f"{out.name} {out.stat().st_size} bytes")


if __name__ == "__main__":
    main()
