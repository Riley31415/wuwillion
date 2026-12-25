"""Build assets/items/, the items that drift by in the sea among the schools (web/src/sea/ocean.ts's ITEMS).

    python -I tools/item_assets.py <icons>

<icons> holds ICONS' pictures as encore.moe serves them, from
https://api-v2.encore.moe/resource/Data/Game/Aki/UI/UIResources/Common/Image/IconA/<name>.webp (256x256).
Each is cut to what is drawn in it, centred in a square.
"""
import sys
from pathlib import Path

from PIL import Image

OUT = Path(__file__).resolve().parent.parent / "assets" / "items"
SIZE = 96  # px: about three times as large as the sea shows one, for sharp screens
SOLID = 40  # the least alpha that counts as drawn, so a faint shadow does not
ICONS = {
    "astrite": "T_IconA_zcpq_UI",
    "lustrous-tide": "T_IconA_qpmy_UI",
    "radiant-tide": "T_IconA_jzmy_UI",
    "forging-tide": "T_IconA_jzmy_01_UI",
    "lunite": "T_IconA_cdtq_UI",
}


def main() -> None:
    OUT.mkdir(exist_ok=True)
    for name, icon in ICONS.items():
        img = Image.open(Path(sys.argv[1]) / f"{icon}.webp").convert("RGBA")
        img = img.crop(img.getchannel("A").point(lambda a: 255 * (a >= SOLID)).getbbox())
        side = max(img.size)
        square = Image.new("RGBA", (side, side))
        square.paste(img, ((side - img.width) // 2, (side - img.height) // 2))
        out = OUT / f"{name}.webp"
        square.resize((SIZE, SIZE), Image.LANCZOS).save(out, quality=88, method=6)
        print(f"{out.name} {out.stat().st_size} bytes")


if __name__ == "__main__":
    main()
