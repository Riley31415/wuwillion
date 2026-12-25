"""Build assets/snow/, the snow lying on the title: a picture for each of its letters, by its place (0.webp the first),
so no two are alike, in the box the page gives the letter plus PAD em on every side
(style.css's .snow-cap lays it there).

    python -I tools/snow_assets.py [preview.png]

Chrome draws each letter in the title's font. Snow lies wherever ink faces up and is level enough to hold it: a mound
over the edge, a little past its ends, and an uneven hem hanging over the letter's front. It also gathers in the grooves
too steep to hold it (a W's), up to where they are GROOVE wide.
"""
import base64
import io
import os
import sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

ASSETS = Path(__file__).resolve().parent.parent / "assets"
OUT = ASSETS / "snow"
FONT = ASSETS / "fonts" / "lagu-sans" / "LaguSans-Bold.woff2"
TITLE = "WUWILLION"
SEED = 7  # another draws all the snow afresh
LINE = 0.95  # the title's line height
BASE = 0.896  # em: how far down the line its baseline is, which the page hangs the snow from
PAD = 0.2
EM = 800  # px, drawn at
SHARP = 200  # px an em is saved at: twice the title's largest
STEEP = 1.1  # the steepest edge that holds snow, down over across
LEAST = 0.06  # em: the narrowest edge that does
HIGH = 0.09  # em: a mound's height, less on a narrow edge
HEM = 0.035  # em: how far the hem hangs, give or take
PAST = 0.022  # em: how far a mound reaches past its edge
GROOVE = 0.04  # em: how wide a groove is where its snow ends
DEEP = 0.03  # em: the shallowest groove that gathers any
LAP = 0.022  # em: how far a groove's snow laps over its sides

DRAW = """async ([font, letter, em, line, base, pad]) => {
  const face = new FontFace("Title", `url(data:font/woff2;base64,${font})`);
  document.fonts.add(await face.load());
  const c = document.createElement("canvas"), x = c.getContext("2d");
  x.font = `${em}px Title`;
  c.width = Math.round(x.measureText(letter).width + 2 * pad * em);
  c.height = Math.round((line + 2 * pad) * em);
  x.font = `${em}px Title`;
  x.fillText(letter, pad * em, (pad + base) * em);
  return c.toDataURL().split(",")[1];
}"""


def smooth(ys: np.ndarray, reach: int) -> np.ndarray:
    """Each row averaged with those `reach` columns either side."""
    return np.convolve(np.pad(ys, reach, "edge"), np.ones(2 * reach + 1) / (2 * reach + 1), "valid")


def edges(ink: np.ndarray) -> list[tuple[np.ndarray, np.ndarray]]:
    """Every edge that holds snow, as its columns and the row of its ink at each."""
    tops = ink & ~np.vstack([np.zeros((1, ink.shape[1]), bool), ink[:-1]])
    open_, done = [], []
    for x in range(ink.shape[1]):
        rows = list(np.flatnonzero(tops[:, x]))
        for run in open_[:]:
            near = min(rows, key=lambda y: abs(y - run[-1][1]), default=None)
            if near is not None and abs(near - run[-1][1]) < 0.02 * EM:
                run.append((x, near))
                rows.remove(near)
            else:
                open_.remove(run)
                done.append(run)
        open_ += [[(x, y)] for y in rows]
    held, step = [], EM // 50
    for run in done + open_:
        xs, ys = np.array(run).T
        if len(xs) <= 2 * step:
            continue
        slope = np.abs(np.gradient(smooth(ys, step)))
        level = np.flatnonzero(slope < STEEP)
        for part in np.split(level, np.flatnonzero(np.diff(level) > 1) + 1):
            if len(part) >= LEAST * EM:
                held.append((xs[part], ys[part]))
    return held


def spans(row: np.ndarray) -> list[tuple[int, int]]:
    """The gaps in a row of ink with ink on both sides, as their first and last columns."""
    at = np.flatnonzero(row)
    return [(at[i] + 1, at[i + 1] - 1) for i in np.flatnonzero(np.diff(at) > 1)]


def grooves(ink: np.ndarray) -> list[tuple[np.ndarray, np.ndarray, int]]:
    """Every groove that gathers snow, as its columns, the row of its ink at each and the row its snow comes up to."""
    found = []
    for y in range(ink.shape[0] - 2, 0, -1):
        for a, b in spans(ink[y]):
            if not ink[y + 1, a:b + 1].all():
                continue
            # up from a groove's bottom, while it stays narrow and walled
            top, wide = y, (a, b)
            while top > 0:
                over = [s for s in spans(ink[top - 1]) if s[0] <= wide[1] and s[1] >= wide[0]]
                if len(over) != 1 or over[0][1] - over[0][0] > GROOVE * EM:
                    break
                top, wide = top - 1, over[0]
            if y - top >= DEEP * EM:
                # a bowl down to the groove's bottom, over the strokes either side
                xs = np.arange(wide[0] - round(LAP * EM), wide[1] + round(LAP * EM) + 1)
                middle = (a + b) / 2
                reach = np.where(xs < middle, middle - xs[0], xs[-1] - middle)
                found.append((xs, y - (y - top) * np.abs((xs - middle) / reach) ** 2.8, top))
    return found


def waves(n: int, rng: np.random.Generator, lengths: tuple[float, ...]) -> np.ndarray:
    """Smooth unevenness over n columns, -1 to 1: a sine of each length (em)."""
    at = np.arange(n) / EM
    return sum(np.sin(2 * np.pi * (at / long + rng.random())) for long in lengths) / len(lengths)


def snow(ink: np.ndarray, rng: np.random.Generator) -> Image.Image:
    """The snow lying on `ink`, white, bluer towards its hem."""
    h, w = ink.shape
    body, blue = np.zeros((h, w)), np.zeros((h, w))
    rows = np.arange(h)[:, None]
    lying = [(xs, ys, ys) for xs, ys in edges(ink)] + [(xs, ys, np.full(len(xs), top)) for xs, ys, top in grooves(ink)]
    for xs, ys, level in lying:
        left, right = (round(PAST * EM * rng.uniform(0.5, 1.6)) for _ in range(2))
        cols = np.arange(max(0, xs[0] - left), min(w, xs[-1] + right + 1))
        across = (cols - cols[0]) / (cols[-1] - cols[0]) * 2 - 1
        round_ = np.sqrt(np.clip(1 - np.abs(across) ** 3.2, 0, 1))
        # a mound fuller to one side, each its own height
        round_ *= 1 + rng.uniform(-0.3, 0.3) * across
        high = min(HIGH, 0.42 * len(xs) / EM) * EM * rng.uniform(0.75, 1.3)
        top = np.interp(cols, xs, level) - high * round_ * (1 + 0.16 * waves(len(cols), rng, (0.31, 0.17)))
        hang = HEM * EM * rng.uniform(0.6, 1.5)
        hang = hang * (1 + 0.75 * waves(len(cols), rng, (0.13, 0.075))) * round_ ** 0.5
        hem = np.interp(cols, xs, ys) + hang
        body[:, cols] = np.maximum(body[:, cols], (rows >= top) & (rows <= hem))
        blue[:, cols] = np.maximum(blue[:, cols], np.clip((rows - top) / np.maximum(hem - top, 1), 0, 1)
                                   * ((rows >= top) & (rows <= hem)))
    # softened, then cut again halfway: every corner rounded
    soft = Image.fromarray((body * 255).astype("uint8")).filter(ImageFilter.GaussianBlur(0.009 * EM))
    alpha = np.clip((np.asarray(soft) / 255 - 0.5) * 8 + 0.5, 0, 1)
    shade = np.asarray(Image.fromarray((blue * 255).astype("uint8")).filter(ImageFilter.GaussianBlur(0.012 * EM))) / 255
    shade = np.clip((shade - 0.35) / 0.65, 0, 1)[..., None]
    rgb = np.array([255, 255, 255]) * (1 - shade) + np.array([168, 200, 236]) * shade
    return Image.fromarray(np.dstack([rgb, alpha * 255]).round().astype("uint8"))


def save_cap(ink: Image.Image, place: int) -> Image.Image:
    """Save the snow on the title's letter at `place`, and give it back. Writing the WebP is slow."""
    cap = snow(np.asarray(ink) > 127, np.random.default_rng(SEED + place))
    cap = cap.resize((round(cap.width * SHARP / EM), round(cap.height * SHARP / EM)), Image.LANCZOS)
    cap.save(OUT / f"{place}.webp", quality=88, method=6)
    return cap


def main() -> None:
    from playwright.sync_api import sync_playwright
    font = base64.b64encode(FONT.read_bytes()).decode()
    inks = {}
    with sync_playwright() as p:
        browser = p.chromium.launch(channel="chrome")
        tab = browser.new_page()
        for letter in dict.fromkeys(TITLE):
            png = base64.b64decode(tab.evaluate(DRAW, [font, letter, EM, LINE, BASE, PAD]))
            inks[letter] = Image.open(io.BytesIO(png)).getchannel("A")
        browser.close()
    OUT.mkdir(exist_ok=True)
    with ProcessPoolExecutor(min(6, os.cpu_count() or 1)) as pool:
        saved = [pool.submit(save_cap, inks[letter], i) for i, letter in enumerate(TITLE)]
    caps = [cap.result() for cap in saved]
    print(f"{sum(p.stat().st_size for p in OUT.glob('*.webp'))} bytes")
    if len(sys.argv) > 1:
        preview(inks, caps).save(sys.argv[1])


def preview(inks: dict[str, Image.Image], caps: list[Image.Image]) -> Image.Image:
    """The title in its gold with its snow, on a night sky."""
    pad, gap = round(PAD * SHARP), round(0.1 * SHARP)
    wide = sum(cap.width - 2 * pad + gap for cap in caps) + 2 * pad
    tall = caps[0].height
    out = Image.new("RGBA", (wide, tall), (14, 18, 38, 255))
    fall = np.linspace(0, 1, tall)[:, None]
    gold = [np.interp((fall - pad / tall) / (1 - 2 * pad / tall), [0.15, 0.55, 1], stop)
            for stop in ([255, 255, 242], [247, 217, 173], [220, 112, 50])]
    x = 0
    for c, cap in zip(TITLE, caps):
        size = cap.size
        face = np.dstack([np.repeat(g, size[0], 1) for g in gold] + [np.asarray(inks[c].resize(size, Image.LANCZOS))])
        out.alpha_composite(Image.fromarray(face.round().astype("uint8")), (x, 0))
        out.alpha_composite(cap, (x, 0))
        x += size[0] - 2 * pad + gap
    return out


if __name__ == "__main__":
    main()
