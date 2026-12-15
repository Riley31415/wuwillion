import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

// the Glider's skins (encore.moe's item data)
export const GLIDER_SKINS: Entry[] = [
  { thing: Thing.WindTalker, base: Rarity.Elusive },
  { thing: Thing.ClearDay, base: Rarity.Elusive },
  { thing: Thing.CosmicSpindle, base: Rarity.Elusive },
  { thing: Thing.CrimsonSky, base: Rarity.Elusive },
];
