import type { Answer } from "../answer.js";
import { Rarity } from "../tiers.js";

/** the scores an instrument plays */
export enum Instrument {
  WishForPeaceDriftingResonance = "Wish for Peace - Drifting Resonance",
}

// encore.moe's Instrument items
export const INSTRUMENTS: Answer[] = [
  { name: Instrument.WishForPeaceDriftingResonance, base: Rarity.Legendary, tags: [] },
];
