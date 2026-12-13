import type { Answer } from "../answer.js";

/** what an answer costs to take part in */
export enum Cost {
  /** its rewards are claimed with Waveplates (the 3.8 data's exchangereward cost, item 5) */
  Waveplates = "costs Waveplates",
}

export const COSTS: Answer[] = [
  { name: Cost.Waveplates, tags: [] },
];
