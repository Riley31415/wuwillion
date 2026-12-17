"""The embed image, drawn by the installed Chrome: embed.html's scene at the moment the editor's sliders set, laid
out in a window the editor's size, the camera's part of it at 1200x630. dev.py serves it at /__embed.png?state=<the editor's state, as JSON> for the editor's Save PNG.

A browser draws a copy of a page (an SVG foreignObject) with some letters of the title's gradient missing, so the editor
asks a real one for a screenshot instead.
"""
import io
import json

from PIL import Image
from playwright.sync_api import sync_playwright

WIDTH, HEIGHT = 1200, 630
SUPERSAMPLE = 2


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
            page.evaluate("""async (state) => {
                await document.fonts.ready;
                scene.show(state);
                await Promise.all([...document.images].map((img) => img.decode()));
                await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
            }""", state)
            png = page.screenshot(clip={"x": part["x"], "y": part["y"], "width": part["w"], "height": part["h"]})
        finally:
            browser.close()
    image = Image.open(io.BytesIO(png)).convert("RGB").resize((WIDTH, HEIGHT), Image.LANCZOS)
    out = io.BytesIO()
    image.save(out, "PNG")
    return out.getvalue()
