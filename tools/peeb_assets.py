"""Pack the peeb emotes and the Santa hat (web/src/sea/peebs.ts) as lossless WebP, about 40% smaller than PNG.

    python -I tools/peeb_assets.py

Each picture in assets/peebs/png/ gets one in assets/peebs/webp/, checked to have the very same pixels.
"""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from PIL import Image

PEEBS = Path(__file__).resolve().parent.parent / "assets" / "peebs"


def pack(png: Path) -> str:
    img = Image.open(png)
    profile = img.info.get("icc_profile")
    img = img.convert("RGBA")
    out = PEEBS / "webp" / f"{png.stem}.webp"
    img.save(out, lossless=True, quality=100, method=6, exact=True, icc_profile=profile)
    if Image.open(out).convert("RGBA").tobytes() != img.tobytes():
        out.unlink()
        raise ValueError(f"{png.name} changed")
    return f"{out.name} {png.stat().st_size} -> {out.stat().st_size} bytes"


def main() -> None:
    with ThreadPoolExecutor(4) as pool:
        for line in pool.map(pack, sorted((PEEBS / "png").glob("*.png"))):
            print(line)


if __name__ == "__main__":
    main()
