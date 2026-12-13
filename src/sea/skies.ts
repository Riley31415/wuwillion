import type { Mode } from "../game/history.js";

/** a sky over the sea: res/skies/{file}.webp, built by tools/sky_assets.py from a backdrop, 6 times as wide as high,
 * named for its resonator (from a convene's scene) or for what it shows */
export interface Sky {
  file: string;
  name: string;
}

export const SKIES: Sky[] = [
  { file: "mornye", name: "Mornye" },
  { file: "shorekeeper", name: "Shorekeeper" },
  { file: "sigrika", name: "Sigrika" },
  { file: "cantarella", name: "Cantarella" },
  { file: "night", name: "Night" },
  { file: "moon", name: "Moon" },
];

/** each mode's own sky, unless another is picked */
export const MODE_SKIES: Record<Mode, string> = { daily: "mornye", endless: "shorekeeper" };

export const skySrc = (file: string): string => `./res/skies/${file}.webp`;
