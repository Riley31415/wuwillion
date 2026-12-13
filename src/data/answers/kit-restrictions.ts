import type { Answer } from "../answer.js";
import { Rarity } from "../tiers.js";

/** what a kit needs of its team or gives it, a Resonator tagged with each it has or enables: healing, a shield,
 *  a status to build up, a Tune state to trigger */
export enum KitRestriction {
  Healing = "Healing",
  Shield = "Shield",
  HPDrain = "HP Drain",
  Unison = "Unison",
  NegativeStatus = "Negative Status",
  SpectroFrazzle = "Spectro Frazzle",
  AeroErosion = "Aero Erosion",
  HavocBane = "Havoc Bane",
  FusionBurst = "Fusion Burst",
  ElectroFlare = "Electro Flare",
  GlacioChafe = "Glacio Chafe",
  TuneStrain = "Tune Strain",
  TuneRupture = "Tune Rupture",
  TuneHack = "Tune Hack",
}

export const KIT_RESTRICTIONS: Answer[] = [
  { name: KitRestriction.Healing, base: Rarity.Common, tags: [], aliases: ["Heal", "Heal over Time"] },
  { name: KitRestriction.Shield, base: Rarity.Common, tags: [], aliases: ["Shield Stacking"] },
  { name: KitRestriction.HPDrain, base: Rarity.Uncommon, tags: [], aliases: ["HP Consumption", "Self-damage"] },
  { name: KitRestriction.NegativeStatus, base: Rarity.Rare, tags: [] },
  { name: KitRestriction.SpectroFrazzle, base: Rarity.Rare, tags: [] },
  { name: KitRestriction.AeroErosion, base: Rarity.Rare, tags: [] },
  { name: KitRestriction.Unison, base: Rarity.Rare, tags: [], aliases: ["Unison Response"] },
  { name: KitRestriction.TuneStrain, base: Rarity.Rare, tags: [] },
  { name: KitRestriction.TuneRupture, base: Rarity.Rare, tags: [] },
  { name: KitRestriction.HavocBane, base: Rarity.Legendary, tags: [] },
  { name: KitRestriction.FusionBurst, base: Rarity.Legendary, tags: [] },
  { name: KitRestriction.ElectroFlare, base: Rarity.Legendary, tags: [] },
  { name: KitRestriction.TuneHack, base: Rarity.Legendary, tags: [] },

  // the status everyone has seen since launch but no well-known team is built on
  { name: KitRestriction.GlacioChafe, base: Rarity.Wuwillion, tags: [] },
];
