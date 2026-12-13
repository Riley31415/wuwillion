import type { Answer } from "../answer.js";
import { Rarity } from "../tiers.js";

/** what a hit's damage counts as */
export enum DamageType {
  BasicAttack = "Basic Attack",
  HeavyAttack = "Heavy Attack",
  ResonanceSkill = "Resonance Skill",
  ResonanceLiberation = "Resonance Liberation",
  GlacioDMG = "Glacio DMG",
  FusionDMG = "Fusion DMG",
  ElectroDMG = "Electro DMG",
  AeroDMG = "Aero DMG",
  SpectroDMG = "Spectro DMG",
  HavocDMG = "Havoc DMG",
  EchoSkill = "Echo Skill",
  IntroSkill = "Intro Skill",
  OutroSkill = "Outro Skill",
  NegativeStatusDMG = "Negative Status DMG",
  SpectroFrazzle = "Spectro Frazzle",
  AeroErosion = "Aero Erosion",
  TuneBreak = "Tune Break",
  TuneRupture = "Tune Rupture",
  Healing = "Healing",
  CoordinatedAttack = "Coordinated Attack",
  HavocBane = "Havoc Bane",
  FusionBurst = "Fusion Burst",
  ElectroFlare = "Electro Flare",
  GlacioChafe = "Glacio Chafe",
  TuneHack = "Tune Hack",
  PhysicalDMG = "Physical DMG",
}

export const DAMAGE_TYPES: Answer[] = [
  // Names from wuwa_calc's engine enums (Type/Subtype/Attribute/Cast) and kit/status files (status.ts, tunebreak.ts,
  // zani.ts, hiyuki.ts, hsin.ts, rover_spectro.ts); release-gated to <= 3.8, Tune Concord (4.0 beta) left out.
  { name: DamageType.BasicAttack, base: Rarity.Common, tags: [], aliases: ["BA"] },
  { name: DamageType.HeavyAttack, base: Rarity.Common, tags: [], aliases: ["HA"] },
  { name: DamageType.ResonanceSkill, base: Rarity.Common, tags: [], aliases: ["Skill"] },
  { name: DamageType.ResonanceLiberation, base: Rarity.Common, tags: [], aliases: ["Liberation", "Ultimate", "Lib"] },
  { name: DamageType.GlacioDMG, base: Rarity.Common, tags: [], aliases: ["Glacio"] },
  { name: DamageType.FusionDMG, base: Rarity.Common, tags: [], aliases: ["Fusion"] },
  { name: DamageType.ElectroDMG, base: Rarity.Common, tags: [], aliases: ["Electro"] },
  { name: DamageType.AeroDMG, base: Rarity.Common, tags: [], aliases: ["Aero"] },
  { name: DamageType.SpectroDMG, base: Rarity.Common, tags: [], aliases: ["Spectro"] },
  { name: DamageType.HavocDMG, base: Rarity.Common, tags: [], aliases: ["Havoc"] },

  { name: DamageType.EchoSkill, base: Rarity.Common, tags: [], aliases: ["Echo"] },
  { name: DamageType.IntroSkill, base: Rarity.Common, tags: [], aliases: ["Intro"] },
  { name: DamageType.OutroSkill, base: Rarity.Common, tags: [], aliases: ["Outro"] },

  { name: DamageType.NegativeStatusDMG, base: Rarity.Rare, tags: [], aliases: ["Negative Status"] },
  { name: DamageType.SpectroFrazzle, base: Rarity.Rare, tags: [] },
  { name: DamageType.AeroErosion, base: Rarity.Rare, tags: [] },
  { name: DamageType.TuneBreak, base: Rarity.Rare, tags: [] },
  { name: DamageType.TuneRupture, base: Rarity.Rare, tags: [] },
  { name: DamageType.Healing, base: Rarity.Uncommon, tags: [], aliases: ["Heal", "Heal over Time"] },
  { name: DamageType.CoordinatedAttack, base: Rarity.Uncommon, tags: [], aliases: ["Coord Attack"] },

  { name: DamageType.HavocBane, base: Rarity.Legendary, tags: [] },
  { name: DamageType.FusionBurst, base: Rarity.Legendary, tags: [] },
  { name: DamageType.ElectroFlare, base: Rarity.Legendary, tags: [] },
  { name: DamageType.GlacioChafe, base: Rarity.Legendary, tags: [] },

  { name: DamageType.TuneHack, base: Rarity.Legendary, tags: [] },

  { name: DamageType.PhysicalDMG, base: Rarity.Wuwillion, tags: [] },
];
