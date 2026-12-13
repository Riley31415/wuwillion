import type { Answer } from "../answer.js";
import { Rarity } from "../tiers.js";

/** the Glider's skins */
export enum GliderSkin {
  WindTalker = "Wind Talker",
  ClearDay = "Clear Day",
  CosmicSpindle = "Cosmic Spindle",
  CrimsonSky = "Crimson Sky",
}

// the Glider's skins (encore.moe's item data)
export const GLIDER_SKINS: Answer[] = [
  { name: GliderSkin.WindTalker, base: Rarity.Legendary, tags: [] },
  { name: GliderSkin.ClearDay, base: Rarity.Legendary, tags: [] },
  { name: GliderSkin.CosmicSpindle, base: Rarity.Legendary, tags: [] },
  { name: GliderSkin.CrimsonSky, base: Rarity.Legendary, tags: [] },
];
