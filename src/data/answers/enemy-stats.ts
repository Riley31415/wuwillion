import type { Answer } from "../answer.js";
import { Rarity } from "../tiers.js";

/** the stats an enemy has */
export enum EnemyStat {
  VibrationStrength = "Vibration Strength",
  Level = "Level",
  Attack = "Attack",
  MaxHP = "Max HP",
  Defense = "Defense",
  DMGReduction = "DMG Reduction",
  GlacioRES = "Glacio RES",
  FusionRES = "Fusion RES",
  ElectroRES = "Electro RES",
  AeroRES = "Aero RES",
  SpectroRES = "Spectro RES",
  HavocRES = "Havoc RES",
  PhysicalRES = "Physical RES",
  OffTuneBuildup = "Off-Tune Buildup",
}

export const ENEMY_STATS: Answer[] = [
  { name: EnemyStat.VibrationStrength, base: Rarity.Legendary, tags: [] },
  { name: EnemyStat.Level, base: Rarity.Common, tags: [] },
  { name: EnemyStat.Attack, base: Rarity.Common, tags: [], aliases: ["ATK"] },
  { name: EnemyStat.MaxHP, base: Rarity.Common, tags: [], aliases: ["HP", "hitpoints"] },
  { name: EnemyStat.Defense, base: Rarity.Common, tags: [], aliases: ["DEF"] },
  {
    name: EnemyStat.DMGReduction,
    base: Rarity.Legendary,
    tags: [],
  },
  { name: EnemyStat.GlacioRES, base: Rarity.Uncommon, tags: [] },
  { name: EnemyStat.FusionRES, base: Rarity.Uncommon, tags: [] },
  { name: EnemyStat.ElectroRES, base: Rarity.Uncommon, tags: [] },
  { name: EnemyStat.AeroRES, base: Rarity.Uncommon, tags: [] },
  { name: EnemyStat.SpectroRES, base: Rarity.Uncommon, tags: [] },
  { name: EnemyStat.HavocRES, base: Rarity.Uncommon, tags: [] },
  { name: EnemyStat.PhysicalRES, base: Rarity.Wuwillion, tags: [] },

  // What an enemy has or takes: its panel (Data Bank, Tower enemy info) and the target-side modifiers.
  {
    name: EnemyStat.OffTuneBuildup,
    base: Rarity.Rare,
    tags: [],
    aliases: ["Off-Tune", "Off-Tune Level", "Off-Tune Bar"],
  },
];
