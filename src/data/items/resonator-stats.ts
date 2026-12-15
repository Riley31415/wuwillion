import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

export const RESONATOR_STATS: Entry[] = [
  // "Name a Wuthering Waves stat". Sources: encore.moe API v2 (echo/weapon/character JSON: panel and main-stat names),
  // wuwa_calc src/engine/def/stats.ts and kit/echo/weapon buff texts (in-game English wording), general game knowledge.
  // common: the panel's first stats, the echo stats everyone rolls, and the amplifications every Outro gives
  { thing: Thing.Attack, base: Rarity.Common, aliases: ["ATK", "ATK%"] },
  { thing: Thing.CritRate, base: Rarity.Common, aliases: ["CR", "Critical Rate"] },
  {
    thing: Thing.CritDMG,
    base: Rarity.Common,
    aliases: ["CD", "Critical DMG", "Crit Damage", "Critical Damage"],
  },
  {
    thing: Thing.EnergyRegen,
    base: Rarity.Common,
    aliases: ["Energy Recharge", "ER", "Energy Regeneration"],
  },
  { thing: Thing.AllDMGAmplification, base: Rarity.Common },
  { thing: Thing.GlacioDMGAmplification, base: Rarity.Common },
  { thing: Thing.FusionDMGAmplification, base: Rarity.Common },
  { thing: Thing.ElectroDMGAmplification, base: Rarity.Common },
  { thing: Thing.AeroDMGAmplification, base: Rarity.Common },
  { thing: Thing.SpectroDMGAmplification, base: Rarity.Common },
  { thing: Thing.HavocDMGAmplification, base: Rarity.Common },
  { thing: Thing.BasicAttackDMGAmplification, base: Rarity.Common },
  { thing: Thing.HeavyAttackDMGAmplification, base: Rarity.Common },
  { thing: Thing.ResonanceSkillDMGAmplification, base: Rarity.Common },
  {
    thing: Thing.ResonanceLiberationDMGAmplification,
    base: Rarity.Common,
    aliases: ["Liberation DMG Amplification"],
  },

  { thing: Thing.MaxHP, base: Rarity.Common, aliases: ["HP", "hitpoints"] },
  { thing: Thing.Defense, base: Rarity.Common, aliases: ["DEF"] },
  {
    thing: Thing.GlacioDMGBonus,
    base: Rarity.Common,
    aliases: ["Glacio DMG"],
  },
  {
    thing: Thing.FusionDMGBonus,
    base: Rarity.Common,
    aliases: ["Fusion DMG"],
  },
  {
    thing: Thing.ElectroDMGBonus,
    base: Rarity.Common,
    aliases: ["Electro DMG"],
  },
  {
    thing: Thing.AeroDMGBonus,
    base: Rarity.Common,
    aliases: ["Aero DMG"],
  },
  {
    thing: Thing.SpectroDMGBonus,
    base: Rarity.Common,
    aliases: ["Spectro DMG"],
  },
  {
    thing: Thing.HavocDMGBonus,
    base: Rarity.Common,
    aliases: ["Havoc DMG"],
  },
  {
    thing: Thing.BasicAttackDMGBonus,
    base: Rarity.Common,
    aliases: ["BA DMG Bonus", "BA DMG"],
  },
  {
    thing: Thing.HeavyAttackDMGBonus,
    base: Rarity.Common,
    aliases: ["HA DMG Bonus", "HA DMG"],
  },
  {
    thing: Thing.ResonanceSkillDMGBonus,
    base: Rarity.Common,
    aliases: ["Skill DMG Bonus"],
  },
  {
    thing: Thing.ResonanceLiberationDMGBonus,
    base: Rarity.Common,
    aliases: ["Liberation DMG Bonus", "Lib DMG Bonus"],
  },

  // uncommon: on the panel, but never rolled
  { thing: Thing.Level, base: Rarity.Uncommon },

  // rare: found in kit and buff texts; Healing Bonus, a main stat no one wants
  { thing: Thing.HealingBonus, base: Rarity.Rare },
  { thing: Thing.DEFIgnore, base: Rarity.Rare, aliases: ["DEF Shred"] },
  // the HUD's two energy bars, filled by hits and spent on Outro and Liberation
  { thing: Thing.ConcertoEnergy, base: Rarity.Rare, aliases: ["Concerto"] },
  { thing: Thing.ResonanceEnergy, base: Rarity.Rare },
  { thing: Thing.EchoSkillDMGBonus, base: Rarity.Rare },
  { thing: Thing.AllAttributeDMGBonus, base: Rarity.Rare },
  { thing: Thing.PhysicalDMGBonus, base: Rarity.Rare, aliases: ["Physical DMG"] },
  { thing: Thing.TuneBreakBoost, base: Rarity.Rare },
  { thing: Thing.OffTuneBuildupRate, base: Rarity.Rare },
  { thing: Thing.RESIgnore, base: Rarity.Rare, aliases: ["RES Shred", "RES PEN"] },
  { thing: Thing.DMGReduction, base: Rarity.Rare },
  { thing: Thing.MaxStamina, base: Rarity.Rare },
  {
    thing: Thing.InterruptionResistanceResonatorStat, name: "Interruption Resistance",
    base: Rarity.Rare,
    aliases: ["Anti-Interruption", "Interruption Recovery"],
  },

  // elusive: a few buffs name them, a player hardly would
  { thing: Thing.EchoSkillDMGAmplification, base: Rarity.Elusive },
  { thing: Thing.GlacioRES, base: Rarity.Elusive },
  { thing: Thing.FusionRES, base: Rarity.Elusive },
  { thing: Thing.ElectroRES, base: Rarity.Elusive },
  { thing: Thing.AeroRES, base: Rarity.Elusive },
  { thing: Thing.SpectroRES, base: Rarity.Elusive },
  { thing: Thing.HavocRES, base: Rarity.Elusive },
  { thing: Thing.AttackSpeed, base: Rarity.Elusive },
  {
    thing: Thing.MultiplierIncrease, base: Rarity.Elusive,
    aliases: ["MV Increase", "DMG Multiplier Increase", "Skill Multiplier"],
  },
  { thing: Thing.MovementSpeed, base: Rarity.Elusive },
  { thing: Thing.ConcertoRegen, base: Rarity.Elusive },
  { thing: Thing.FlightStamina, base: Rarity.Elusive },
  { thing: Thing.PhysicalDMGAmplification, base: Rarity.Elusive },
  { thing: Thing.PhysicalRES, base: Rarity.Elusive },
  { thing: Thing.GlacioRESIgnore, base: Rarity.Elusive },
  { thing: Thing.FusionRESIgnore, base: Rarity.Elusive },
  { thing: Thing.ElectroRESIgnore, base: Rarity.Elusive },
  { thing: Thing.AeroRESIgnore, base: Rarity.Elusive },
  { thing: Thing.SpectroRESIgnore, base: Rarity.Elusive },
  { thing: Thing.HavocRESIgnore, base: Rarity.Elusive },
  { thing: Thing.PhysicalRESIgnore, base: Rarity.Elusive },
  { thing: Thing.CoordinatedAttackDMGBonus, base: Rarity.Elusive },
  { thing: Thing.CoordinatedAttackDMGAmplification, base: Rarity.Elusive },
  { thing: Thing.NegativeStatusDMGAmplification, base: Rarity.Elusive },
  { thing: Thing.MaxResonanceEnergy, base: Rarity.Elusive },

  // wuwillion: a real buff stat (Cartethyia's Healing Received, Jingran's HP -> Incoming Healing Bonus conversion)
  // that almost nobody names, since nearly every heal buff in the game is the healer-side Healing Bonus instead.
  {
    thing: Thing.IncomingHealingBonus,
    base: Rarity.Wuwillion,
    aliases: ["Healing Received"],
  },
];
