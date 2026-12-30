"""Build assets/new-year/lantern.webp: the lantern that crosses the sky at New Year's, Xiangli Yao's, with its glow.

    python -I tools/lantern_assets.py <folder>

<folder> holds the data export's `unpak export` of the live build with the regex `Xiangliyao01_LanternA\\.`.
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

OUT = Path(__file__).resolve().parent.parent / "assets" / "new-year" / "lantern.webp"
# its longer side as kept, and the room round it for its glow
SIZE = 150
ROOM = 45


def glowing(img: Image.Image) -> Image.Image:
    """The lantern in its kept size, in the light it gives off."""
    img = img.crop(img.getchannel("A").point(lambda a: 255 * (a > 12)).getbbox())
    scale = SIZE / max(img.size)
    # alpha weighted, so nothing dark bleeds in from the empty parts
    img = img.convert("RGBa").resize((round(img.width * scale), round(img.height * scale)), Image.LANCZOS).convert("RGBA")
    out = Image.new("RGBA", (img.width + ROOM * 2, img.height + ROOM * 2))
    shape = Image.new("L", out.size)
    shape.paste(img.getchannel("A"), (ROOM, ROOM))
    glow = np.maximum(np.asarray(shape.filter(ImageFilter.GaussianBlur(16)), float) * 0.55,
                      np.asarray(shape.filter(ImageFilter.GaussianBlur(5)), float) * 0.5)
    halo = Image.new("RGBA", out.size, "#ffb765")
    halo.putalpha(Image.fromarray(glow.astype("uint8")))
    out.alpha_composite(halo)
    out.alpha_composite(img, (ROOM, ROOM))
    return out


def main() -> None:
    picture = next(Path(sys.argv[1]).rglob("T_Polt_Xiangliyao01_LanternA.png"))
    img = glowing(Image.open(picture).convert("RGBA"))
    img.save(OUT, quality=90, method=6)
    print(f"{OUT.name} {img.width}x{img.height} {OUT.stat().st_size} bytes")


if __name__ == "__main__":
    main()
