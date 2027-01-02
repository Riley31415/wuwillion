"""Draws the small GIFs link embeds show, from embed.html's scene in the installed Chrome: assets/embed-small.gif,
embed-small_christmas.gif in the hat and snow, and embed-small_new-years.gif with lanterns and fireworks. It needs the
dev server up, and ffmpeg.
"""
import io
import json
import subprocess
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

# the small GIFs: their size, and the part of a window shown there; a window this short has the sea close under the
# title, as the page lays it out
SMALL_SIZE = (260, 136)
SMALL_WINDOW = {"width": 1100, "height": 780}
SMALL_PART = {"x": 185, "y": 70, "width": 730, "height": 382}
# each GIF and the event (src/events.ts) its scene is built in, whatever the date
GIFS = {"embed-small": "none", "embed-small_christmas": "winter", "embed-small_new-years": "new years"}
# their loop: one swing of the title's bob (4.8 s), its last FADE frames fading into the ones before its first,
# as the waves and the snow never come round; the peeb glides from the one's place to the other's, not drawn twice
FPS = 20
FRAMES = 96
FADE = 16
# where the loop starts on the title's clock (ms) and the waves' (s), and when each tagline word glitches (s into it)
TITLE_AT = 4800
WAVES_AT = 32.04
GLITCH_AT = [None, None, 0.9, 2.7]
# the scene at a moment, once its fonts and pictures are in and it has been drawn
SHOW = """async (state) => {
    await document.fonts.ready;
    scene.show(state);
    await Promise.all([...document.images].map((img) => img.decode()));
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
}"""

# where the peeb is at a state: px across, down and deep (always 0), and degrees turned; and putting it there
POSE = """(state) => {
    scene.show(state);
    return document.querySelector(".sinker").style.transform.match(/-?[\\d.]+(?=px|deg)/g).map(Number);
}"""
PLACE = """([x, y, z, turn]) => {
    document.querySelector(".sinker").style.transform = `translate3d(${x}px, ${y}px, ${z}px) rotate(${turn}deg)`;
}"""


def moment(frame: int) -> dict:
    """the scene's state at a frame of the loop; those before its first are negative"""
    t = frame / FPS
    return {"loop": t, "waves": WAVES_AT + t, "title": TITLE_AT + t * 1000, "float": 0.8,
            "glitch": [0 if at is None else max(0, (t - at) * 1000) for at in GLITCH_AT]}


def faded(into: int) -> float:
    """how far the loop's end has faded into its start, `into` frames (negative) before it comes round"""
    return (FADE + 1 + into) / (FADE + 1)


def save_gif(frames: list[Image.Image], path: Path) -> None:
    """write the frames as an endless GIF, all in one palette drawn from what moves in them"""
    size = f"{SMALL_SIZE[0]}x{SMALL_SIZE[1]}"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", size,
                    "-r", str(FPS), "-i", "-", "-filter_complex",
                    "split[a][b];[a]palettegen=stats_mode=diff[p];"
                    "[b][p]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle",
                    "-loop", "0", str(path)], input=b"".join(f.tobytes() for f in frames), check=True)


def small(base: str, event: str) -> list[Image.Image]:
    """a small GIF's frames, in an event's dress"""
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel="chrome", headless=True)
        page = browser.new_page(viewport=SMALL_WINDOW)
        # picked as the dev menu's dropdown picks it, before the scene is built
        save = json.dumps(json.dumps({"event": event}))
        page.add_init_script(f"localStorage.setItem('wuwillion.dev', {save})")
        page.goto(f"{base}embed.html")
        page.wait_for_function("window.scene !== undefined")
        page.evaluate("scene.ready")
        shots = []
        for frame in range(-FADE, FRAMES):
            into = frame if frame < 0 else frame - FRAMES  # frames to the loop's start: from -FADE, it is fading
            ends = [page.evaluate(POSE, moment(at)) for at in (FRAMES + into, into)] if into >= -FADE else []
            page.evaluate(SHOW, moment(frame))
            if ends:
                page.evaluate(PLACE, [a + (b - a) * faded(into) for a, b in zip(*ends)])
            image = Image.open(io.BytesIO(page.screenshot(clip=SMALL_PART))).convert("RGB")
            shots.append(image.resize(SMALL_SIZE, Image.LANCZOS))
        browser.close()
    before, loop = shots[:FADE], shots[FADE:]
    for into, image in zip(range(-FADE, 0), before):
        loop[into] = Image.blend(loop[into], image, faded(into))
    return loop


if __name__ == "__main__":
    # each drawn in a process of its own at once, and saved only when all are: a new file in assets/ has the dev server
    # reload the page
    with ProcessPoolExecutor() as pool:
        loops = list(pool.map(small, ["http://127.0.0.2:8732/"] * len(GIFS), GIFS.values()))
    for name, frames in zip(GIFS, loops):
        save_gif(frames, Path(__file__).resolve().parent.parent / "assets" / f"{name}.gif")
