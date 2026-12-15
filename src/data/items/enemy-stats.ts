import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

export const ENEMY_STATS: Entry[] = [
  { thing: Thing.VibrationStrength, base: Rarity.Legendary, aliases: ["Vibration Bar", "Stagger", "Toughness"] },
  { thing: Thing.LevelEnemyStat, name: "Level", base: Rarity.Common },
  { thing: Thing.AttackEnemyStat, name: "Attack", base: Rarity.Common, aliases: ["ATK"] },
  { thing: Thing.MaxHPEnemyStat, name: "Max HP", base: Rarity.Common, aliases: ["HP", "hitpoints"] },
  { thing: Thing.DefenseEnemyStat, name: "Defense", base: Rarity.Common, aliases: ["DEF"] },
  {
    thing: Thing.DMGReductionEnemyStat, name: "DMG Reduction",
    base: Rarity.Legendary,
  },
  { thing: Thing.GlacioRESEnemyStat, name: "Glacio RES", base: Rarity.Uncommon },
  { thing: Thing.FusionRESEnemyStat, name: "Fusion RES", base: Rarity.Uncommon },
  { thing: Thing.ElectroRESEnemyStat, name: "Electro RES", base: Rarity.Uncommon },
  { thing: Thing.AeroRESEnemyStat, name: "Aero RES", base: Rarity.Uncommon },
  { thing: Thing.SpectroRESEnemyStat, name: "Spectro RES", base: Rarity.Uncommon },
  { thing: Thing.HavocRESEnemyStat, name: "Havoc RES", base: Rarity.Uncommon },
  { thing: Thing.PhysicalRESEnemyStat, name: "Physical RES", base: Rarity.Wuwillion },

  // What an enemy has or takes: its panel (Data Bank, Tower enemy info) and the target-side modifiers.
  {
    thing: Thing.OffTuneBuildup,
    base: Rarity.Rare,
    aliases: ["Off-Tune", "Off-Tune Level", "Off-Tune Bar"],
  },
];
