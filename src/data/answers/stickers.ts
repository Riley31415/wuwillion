import type { Answer } from "../answer.js";
import { Rarity } from "../tiers.js";

/** the chat sticker sets */
export enum Sticker {
  SliceOfLife = "Slice of Life",
}

// the chat sticker sets
export const STICKERS: Answer[] = [
  { name: Sticker.SliceOfLife, base: Rarity.Legendary, tags: [] },
];
