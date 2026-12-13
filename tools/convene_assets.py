"""Build res/convene/: the 5★ reveal's textures, light on black, for drawing additively (canvas "lighter").

    python -I tools/convene_assets.py ../wuwa_extract/out/convene <frames>

Glow, flare, halo and smoke come from wuwa_extract's convene export. The gold line is not among the exported
textures, so it is traced from the reference video (youtube.com/watch?v=UrqecIDREIU, 720p): <frames> holds
f_001.png... at 30 fps from 19.8 s (ffmpeg -ss 19.8 -t 4.2 -i video.mp4 -vf fps=30 f_%03d.png), and the line is the
median of the still frames f_046-f_055, so the motes drifting over it drop out; it is the 5★'s tacet mark. The 4★'s
and 6★'s are that same line stretched, its central spike kept as it is: the 4★'s squashed to a thin spindle, so the
spike stands alone, the 6★'s raised round it into a burst. Sizes are in that video's pixels.
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "res" / "convene"
GOLD = (1.0, 0.84, 0.5)
WARM = (1.0, 0.9, 0.74)
# the line's box in the 1280x720 video, centred on the screen centre where the stars sit, and its upscale
LINE_BOX = (240, 235, 1040, 485)
LINE_SCALE = 3
# the line's stroke, px, kept as it is stretched
STROKE = 6
# the 4★'s and 6★'s tacet marks: how far the 5★'s line is stretched up and down at `d` px along it from its central
# spike (which is kept as it is, for KEEP px each side)
KEEP = 40
MARKS = {
    "wave4": lambda d: 0.3 + 0.3 * np.clip(1 - (d / 700) ** 2, 0, 1),
    "wave6": lambda d: 1 + 0.9 * np.exp(-((d / 330) ** 2)),
}


def channel(img: Image.Image, which: str) -> np.ndarray:
    """One mask, 0..1: a colour channel, or the alpha of a white-on-transparent texture."""
    a = np.asarray(img.convert("RGBA"), dtype=np.float32) / 255
    return a[..., "RGBA".index(which)]


def tint(mask: np.ndarray, colour: tuple[float, float, float], white_from: float = 0.55) -> Image.Image:
    """The mask in the colour, its brightest part running to white as the game's HDR glow does."""
    core = np.clip((mask - white_from) / (1 - white_from), 0, 1)[..., None]
    out = mask[..., None] * np.array(colour, dtype=np.float32) * (1 - core) + core
    return Image.fromarray((np.clip(out, 0, 1) * 255).astype(np.uint8), "RGB")


def smoothstep(a: float, b: float, x: np.ndarray) -> np.ndarray:
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def line(frames: Path) -> np.ndarray:
    """The gold line: its gold or bright pixels in the median still frame, upscaled and re-sharpened."""
    stack = [np.asarray(Image.open(frames / f"f_{n:03d}.png").convert("RGB").crop(LINE_BOX), dtype=np.float32)
             for n in range(46, 56)]
    med = np.median(np.stack(stack), axis=0)
    gold = np.clip((med[..., 0] - med[..., 2] - 12) / 60, 0, 1) * np.clip((med[..., 0] - 30) / 120, 0, 1)
    # its brightest strokes and the centre of its axis run to white: count bright pixels too, so it has no gaps
    gold = np.maximum(gold, np.clip((med.mean(axis=2) - 90) / 80, 0, 1))
    gold = np.clip(gold / 0.6, 0, 1)  # thin diagonal strokes blur dim in the video: count them whole
    w, h = LINE_BOX[2] - LINE_BOX[0], LINE_BOX[3] - LINE_BOX[1]
    big = Image.fromarray((gold * 255).astype(np.uint8)).resize((w * LINE_SCALE, h * LINE_SCALE), Image.LANCZOS)
    return smoothstep(0.3, 0.7, np.asarray(big, dtype=np.float32) / 255)


def bloomed(crisp: np.ndarray) -> np.ndarray:
    """A line softly bloomed, as the video's glows."""
    bloom = np.asarray(Image.fromarray((crisp * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(5)),
                       dtype=np.float32) / 255
    return np.clip(crisp * 0.9 + bloom * 0.3, 0, 1)


def window(a: np.ndarray, r: np.ndarray, op) -> np.ndarray:
    """`op` (np.maximum or np.minimum) over each column, `r[x]` px up and down, fractional: a vertical dilation or
    erosion, by as much as each column needs."""
    h, w = a.shape
    stack = [a]
    for k in range(1, int(np.ceil(r.max())) + 2):
        up = np.pad(a, ((k, 0), (0, 0)))[:h]
        down = np.pad(a, ((0, k), (0, 0)))[k:]
        stack.append(op(stack[-1], op(up, down)))
    lo = np.floor(r).astype(int)
    f = r - lo
    cols = np.arange(w)
    stacked = np.stack(stack)
    return stacked[lo, :, cols].T * (1 - f) + stacked[lo + 1, :, cols].T * f


def stretched(crisp: np.ndarray, stretch) -> np.ndarray:
    """The line scaled up and down from its axis by `stretch(d)` at `d` px along it from its central spike, which is
    kept as it is; its strokes re-thickened or thinned back to STROKE, so they read as the same pen."""
    h, w = crisp.shape
    ys, xs = np.nonzero(crisp > 0.5)
    d = np.arange(w, dtype=np.float32) - xs[ys.argmin()]
    s = stretch(d)
    s = s + (1 - s) * np.exp(-((d / KEEP) ** 4))
    src = h / 2 + (np.arange(h, dtype=np.float32)[:, None] - h / 2) / s[None, :]
    y0 = np.clip(np.floor(src).astype(int), 0, h - 2)
    f = np.clip(src - y0, 0, 1)
    cols = np.arange(w)[None, :]
    out = crisp[y0, cols] * (1 - f) + crisp[y0 + 1, cols] * f
    out[(src < 0) | (src > h - 1)] = 0
    # a stroke across the line grows or shrinks with the stretch: grow it back, or wear it back down
    out = window(out, np.clip(STROKE * (1 - s) / 2, 0, None), np.maximum)
    return window(out, np.clip(STROKE * (s - 1) / 2, 0, None), np.minimum)


def star(size: int) -> Image.Image:
    """The rarity star, 92 video px across: a soft cream concave diamond in a wide warm diamond halo."""
    y, x = (np.mgrid[0:size, 0:size] - (size - 1) / 2) / (size / 2)
    d = (np.abs(x) ** 0.7 + np.abs(y) ** 0.7) ** (1 / 0.7)
    core = smoothstep(0.36, 0.2, d)
    halo = np.clip(1 - d / 1.05, 0, 1) ** 1.4 * 0.8 + np.exp(-(x * x + y * y) / 0.06) * 0.3
    rgb = core[..., None] * np.array((1.0, 0.93, 0.72)) + halo[..., None] * np.array((0.66, 0.5, 0.3))
    return Image.fromarray((np.clip(rgb, 0, 1) * 255).astype(np.uint8), "RGB")


def save(img: Image.Image, name: str) -> None:
    img.save(OUT / f"{name}.webp", quality=90, method=6)


def main() -> None:
    src = Path(sys.argv[1]) / "Client/Content/Aki"
    fx = src / "Effect/Texture"
    OUT.mkdir(parents=True, exist_ok=True)
    for old in OUT.glob("*.webp"):
        old.unlink()
    traced = line(Path(sys.argv[2]))
    save(tint(bloomed(traced) * 0.75, GOLD, 0.99), "wave")
    for name, stretch in MARKS.items():
        save(tint(bloomed(stretched(traced, stretch)) * 0.75, GOLD, 0.99), name)
    save(star(256), "sparkle")
    save(tint(channel(Image.open(fx / "Flare/T_Flare_004.png"), "R"), WARM), "flare")
    save(tint(channel(Image.open(fx / "Flare/T_Glow_001.png"), "A"), WARM, 0.4), "glow")
    save(Image.open(src / "Effect/UI/Textures/Flare/T_UI_Flare_007.png").convert("RGB"), "halo")
    wisp = channel(Image.open(fx / "Spark/T_Line_010.png"), "R")
    save(tint(wisp * 0.6, (0.75, 0.72, 0.68), 0.95), "wisp")
    for p in sorted(OUT.iterdir()):
        print(f"{p.name:16} {p.stat().st_size:>8}")


if __name__ == "__main__":
    main()
