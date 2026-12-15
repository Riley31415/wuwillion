import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

export const RESONATOR_ARCHETYPES: Entry[] = [
  { thing: Thing.Healing, base: Rarity.Common, aliases: ["Heal", "Heal over Time"] },
  { thing: Thing.Shield, base: Rarity.Common, aliases: ["Shield", "Shield Stacking"] },
  { thing: Thing.HPDrain, base: Rarity.Uncommon, aliases: ["HP Consumption", "Self-damage"] },
  { thing: Thing.NegativeStatus, base: Rarity.Rare },
  { thing: Thing.SpectroFrazzle, base: Rarity.Common },
  { thing: Thing.AeroErosion, base: Rarity.Common },
  { thing: Thing.Unison, base: Rarity.Rare, aliases: ["Unison Response"] },
  { thing: Thing.TuneStrain, base: Rarity.Rare },
  { thing: Thing.TuneRupture, base: Rarity.Rare },
  // 4.0's third branch, Anna's and Lucielle's
  { thing: Thing.TuneConcord, base: Rarity.Legendary },
  { thing: Thing.HavocBane, base: Rarity.Legendary },
  { thing: Thing.FusionBurst, base: Rarity.Legendary },
  { thing: Thing.ElectroFlare, base: Rarity.Legendary },
  { thing: Thing.TuneHack, base: Rarity.Legendary },
  { thing: Thing.EchoCasting, base: Rarity.Rare, aliases: ["Echo"] },

  // the status everyone has seen since launch, a team's core only since Lucilla (3.4) and still rarely named
  { thing: Thing.GlacioChafe, base: Rarity.Wuwillion },
  // the community's words for a team's shape: one carry, or quick swaps
  { thing: Thing.Hypercarry, base: Rarity.Rare, aliases: ["Hyper Carry"] },
];
