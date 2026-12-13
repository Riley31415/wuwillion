import type { Answer } from "../answer.js";
import { Version } from "./version-numbers.js";

/** the Matrix's runs, a cycle a version: it opened in 3.0 as the Doubled Pawns Matrix and was reworked and renamed
 *  the Endstate Matrix in 3.2, so MatrixVersion.V3_1 reads "Doubled Pawns Matrix 3.1" and V3_2 "Endstate Matrix 3.2";
 *  a run in several versions has a tag for each */
const OPENED = 3;
const RENAMED = 3.2;
type RunVersion = Exclude<keyof typeof Version, `${string}_x` | `V1_${string}` | `V2_${string}`>;
export type MatrixVersion = `${"Doubled Pawns" | "Endstate"} Matrix ${string}`;
export const MatrixVersion = {} as Record<RunVersion, MatrixVersion>;
for (const [k, v] of Object.entries(Version)) {
  if (k.endsWith("_x") || Number(v) < OPENED) continue;
  MatrixVersion[k as RunVersion] = `${Number(v) < RENAMED ? "Doubled Pawns" : "Endstate"} Matrix ${v}`;
}

export const MATRIX_VERSIONS: Answer[] = [
  { name: MatrixVersion.V3_0, tags: [] },
  { name: MatrixVersion.V3_1, tags: [] },
  { name: MatrixVersion.V3_2, tags: [] },
  { name: MatrixVersion.V3_3, tags: [] },
  { name: MatrixVersion.V3_4, tags: [] },
  { name: MatrixVersion.V3_5, tags: [] },
  { name: MatrixVersion.V3_6, tags: [] },
  { name: MatrixVersion.V3_7, tags: [] },
  { name: MatrixVersion.V3_8, tags: [] },
  { name: MatrixVersion.V4_0, tags: [] },
];
