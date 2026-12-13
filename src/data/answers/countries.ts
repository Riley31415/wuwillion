import type { Answer } from "../answer.js";

/** a collab run in one country only */
export enum Country {
  Cn = "CN exclusive",
  Jp = "JP exclusive",
  Kr = "KR exclusive",
}

export const COUNTRIES: Answer[] = [
  { name: Country.Cn, tags: [] },
  { name: Country.Jp, tags: [] },
  { name: Country.Kr, tags: [] },
];
