import { Group } from "../group.js";
import { rarity, things } from "../model.js";
import { Rarity } from "../tiers.js";

export const EnemyStat = things(Group.EnemyStat, {
  LevelEnemyStat: ["Level"],
  AttackEnemyStat: ["Attack", [], "ATK"],
  MaxHPEnemyStat: ["Max HP", [], "HP", "hitpoints"],
  DefenseEnemyStat: ["Defense", [], "DEF"],
  ...rarity(Rarity.Uncommon, {
    GlacioRESEnemyStat: ["Glacio RES"],
    FusionRESEnemyStat: ["Fusion RES"],
    ElectroRESEnemyStat: ["Electro RES"],
    AeroRESEnemyStat: ["Aero RES"],
    SpectroRESEnemyStat: ["Spectro RES"],
    HavocRESEnemyStat: ["Havoc RES"],
  }),
  ...rarity(Rarity.Rare, {
    // What an enemy has or takes: its panel (Data Bank, Tower enemy info) and the target-side modifiers.
    OffTuneBuildup: ["Off-Tune Buildup", [], "Off-Tune", "Off-Tune Level", "Off-Tune Bar"],
  }),
  ...rarity(Rarity.Elusive, {
    VibrationStrength: ["Vibration Strength", [], "Vibration Bar", "Stagger", "Toughness"],
    DMGReductionEnemyStat: ["DMG Reduction"],
  }),
  ...rarity(Rarity.Wuwillion, {
    PhysicalRESEnemyStat: ["Physical RES"],
  }),
});
