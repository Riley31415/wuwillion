"""Build assets/new-year/: the textures of the firework Jinhsi's Peach Blossom outfit lets off (NS_Fx_Jinxi_R1s_04_Firework).

    python -I tools/firework_assets.py <folder>

<folder> holds the data export's `unpak export` of the live build with the regex
`T_Flare_30056|T_Spark_30064|T_Wenli_40012|T_Mask_300155`. They are painted on black, to be added as light:
kept as light over nothing, for a canvas over the page.
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image

OUT = Path(__file__).resolve().parent.parent / "assets" / "new-year"


def texture(root: Path, name: str) -> np.ndarray:
    return np.asarray(Image.open(next(root.rglob(f"{name}.png"))).convert("RGB"), float) / 255


def main() -> None:
    root = Path(sys.argv[1])
    OUT.mkdir(exist_ok=True)
    specks = texture(root, "T_Wenli_40012")
    y, x = np.mgrid[-1:1:specks.shape[0] * 1j, -1:1:specks.shape[1] * 1j]
    # the specks through their mask, thinning to nothing at the picture's edge, so it shows no square
    mask = (0.35 + 0.65 * texture(root, "T_Mask_300155")) * np.clip(1 - np.hypot(x, y), 0, 1)[..., None] ** 0.5
    pictures = {"flare": texture(root, "T_Flare_30056"), "streak": texture(root, "T_Spark_30064"),
                "specks": specks * mask}
    for name, light in pictures.items():
        # the darkest of it is not quite black
        light = np.clip((light - 0.02) / 0.98, 0, 1)
        top = light.max(2, keepdims=True)
        pixels = np.concatenate([light / np.maximum(top, 1e-3), top], 2)
        path = OUT / f"{name}.webp"
        Image.fromarray((pixels * 255).round().astype("uint8"), "RGBA").save(path, quality=88, method=6)
        print(f"{path.name} {light.shape[1]}x{light.shape[0]} {path.stat().st_size} bytes")


if __name__ == "__main__":
    main()
