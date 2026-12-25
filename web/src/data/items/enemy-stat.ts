import { Group } from "../group.js";
import { rarity, things } from "../model.js";
import { Rarity } from "../tiers.js";

export const EnemyStat = things(Group.EnemyStat, {
  LevelEnemyStat: ["Level", [], "Lv"],
  AttackEnemyStat: ["Attack", [], "ATK"],
  MaxHPEnemyStat: ["Max HP", [], "HP", "Health", "Max Health", "hitpoints"],
  DefenseEnemyStat: ["Defense", [], "DEF", "Defence", "Defense Level"],
  ...rarity(Rarity.Uncommon, {
    GlacioRESEnemyStat: ["Glacio RES", [], "Glacio Resistance", "RES", "Resistance"],
    FusionRESEnemyStat: ["Fusion RES", [], "Fusion Resistance", "RES", "Resistance"],
    ElectroRESEnemyStat: ["Electro RES", [], "Electro Resistance", "RES", "Resistance"],
    AeroRESEnemyStat: ["Aero RES", [], "Aero Resistance", "RES", "Resistance"],
    SpectroRESEnemyStat: ["Spectro RES", [], "Spectro Resistance", "RES", "Resistance"],
    HavocRESEnemyStat: ["Havoc RES", [], "Havoc Resistance", "RES", "Resistance"],
  }),
  ...rarity(Rarity.Rare, {
    VibrationStrength: ["Vibration Strength", [], "Vibration Bar", "Stagger", "Toughness", "Vib Bar", "Break Bar",
      { note: "white bar under its HP; empty, the enemy staggers" }],
    // What an enemy has or takes: its panel (Data Bank, Tower enemy info) and the target-side modifiers.
    OffTuneBuildup: ["Off-Tune Buildup", [], "Off-Tune", "Off-Tune Level", "Off-Tune Bar",
      { note: "when full, a Tune Break can be cast" }],
  }),
  ...rarity(Rarity.Elusive, {
    DMGReductionEnemyStat: ["DMG Reduction", [], "Damage Reduction", "DR"],
  }),
  ...rarity(Rarity.Wuwillion, {
    PhysicalRESEnemyStat: ["Physical RES", [], "Physical Resistance"],
  }),
});
