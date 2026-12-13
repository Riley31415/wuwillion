import type { Answer } from "../answer.js";

/** Whimpering Wastes runs, a season each: WastesSeason.S8 reads "Whimpering Wastes S8"; an answer in several
 *  takes a tag for each */
export enum WastesSeason {
  S1 = "Whimpering Wastes S1",
  S2 = "Whimpering Wastes S2",
  S3 = "Whimpering Wastes S3",
  S4 = "Whimpering Wastes S4",
  S5 = "Whimpering Wastes S5",
  S6 = "Whimpering Wastes S6",
  S7 = "Whimpering Wastes S7",
  S8 = "Whimpering Wastes S8",
  S9 = "Whimpering Wastes S9",
  S10 = "Whimpering Wastes S10",
  S11 = "Whimpering Wastes S11",
  S12 = "Whimpering Wastes S12",
  S13 = "Whimpering Wastes S13",
  S14 = "Whimpering Wastes S14",
  S15 = "Whimpering Wastes S15",
  S16 = "Whimpering Wastes S16",
  S17 = "Whimpering Wastes S17",
  S18 = "Whimpering Wastes S18",
  S19 = "Whimpering Wastes S19",
  S20 = "Whimpering Wastes S20",
  S21 = "Whimpering Wastes S21",
  S22 = "Whimpering Wastes S22",
  S23 = "Whimpering Wastes S23",
  S24 = "Whimpering Wastes S24",
  S25 = "Whimpering Wastes S25",
  S26 = "Whimpering Wastes S26",
}

export const WASTES_SEASONS: Answer[] = Object.values(WastesSeason).map((name) => ({ name, tags: [] }));
