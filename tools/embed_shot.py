"""The embed image, drawn by the installed Chrome: embed.html's scene at the moment the editor's sliders set, laid
out in a window the editor's size, the camera's part of it at 1200x630. dev.py serves it at /__embed.png?state=<the editor's state, as JSON> for the editor's Save PNG.

Run by itself, with the dev server up, it draws the small pictures link embeds show: assets/embed-small.png, and
embed-small_christmas.png in the hat and snow.

A browser draws a copy of a page (an SVG foreignObject) with some letters of the title's gradient missing, so the editor
asks a real one for a screenshot instead.
"""
import io
import json
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

WIDTH, HEIGHT = 1200, 630
SUPERSAMPLE = 2

# the small pictures: their size, and the part of a window shown there; a window this short has the sea close under the
# title, as the page lays it out
SMALL_SIZE = (260, 106)
SMALL_WINDOW = {"width": 1100, "height": 664}
SMALL_PART = {"x": 185, "y": 65, "width": 730, "height": 298}
SMALL_STATE = {"waves": 32.04, "title": 1680, "glitch": [0, 0, 0, 0], "float": 0.8, "waterline": 0.5, "zoom": 1,
               **SMALL_WINDOW}
# the scene at a moment, once its fonts and pictures are in and it has been drawn
SHOW = """async (state) => {
    await document.fonts.ready;
    scene.show(state);
    await Promise.all([...document.images].map((img) => img.decode()));
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
}"""


def shot(base: str, state_json: str) -> bytes:
    """the PNG, from the scene served at `base` (the dev server's root URL)"""
    state = json.loads(state_json)
    window = {"width": round(state["width"]), "height": round(state["height"])}
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel="chrome", headless=True)
        try:
            # the camera's part of the window first, then the window drawn at SUPERSAMPLE times the image's size
            # over that part and brought down, so what the camera's zoom enlarges stays sharp
            page = browser.new_page(viewport=window)
            page.goto(f"{base}embed.html?scene")
            page.wait_for_function("window.scene !== undefined")
            part = page.evaluate("(state) => scene.crop(state)", state)
            page.close()
            page = browser.new_page(viewport=window, device_scale_factor=SUPERSAMPLE * WIDTH / part["w"])
            page.goto(f"{base}embed.html?scene")
            page.wait_for_function("window.scene !== undefined")
            page.evaluate(SHOW, state)
            png = page.screenshot(clip={"x": part["x"], "y": part["y"], "width": part["w"], "height": part["h"]})
        finally:
            browser.close()
    image = Image.open(io.BytesIO(png)).convert("RGB").resize((WIDTH, HEIGHT), Image.LANCZOS)
    out = io.BytesIO()
    image.save(out, "PNG")
    return out.getvalue()


def small(base: str) -> None:
    """write the small pictures, plain and in winter dress"""
    assets = Path(__file__).resolve().parent.parent / "assets"
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel="chrome", headless=True)
        page = browser.new_page(viewport=SMALL_WINDOW, device_scale_factor=SUPERSAMPLE)
        page.goto(f"{base}embed.html?scene")
        page.wait_for_function("window.scene !== undefined")
        for name, plain in (("embed-small", True), ("embed-small_christmas", False)):
            page.evaluate("(plain) => document.documentElement.classList.toggle('no-winter', plain)", plain)
            page.evaluate(SHOW, SMALL_STATE)
            image = Image.open(io.BytesIO(page.screenshot(clip=SMALL_PART))).convert("RGB")
            image.resize(SMALL_SIZE, Image.LANCZOS).save(assets / f"{name}.png", optimize=True)
        browser.close()


if __name__ == "__main__":
    small("http://127.0.0.2:8732/")
