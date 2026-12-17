import { Group } from "../group.js";
import { rarity, things } from "../model.js";
import { Rarity } from "../tiers.js";

export const ResonatorStat = things(Group.ResonatorStat, {
  // "Name a Wuthering Waves stat". Sources: encore.moe API v2 (echo/weapon/character JSON: panel and main-stat names),
  // wuwa_calc src/engine/def/stats.ts and kit/echo/weapon buff texts (in-game English wording), general game knowledge.
  // common: the panel's first stats, the echo stats everyone rolls, and the amplifications every Outro gives
  Attack: ["Attack", [], "ATK", "ATK%"],
  CritRate: ["Crit. Rate", [], "CR", "Critical Rate"],
  CritDMG: ["Crit. DMG", [], "CD", "Critical DMG", "Crit Damage", "Critical Damage"],
  EnergyRegen: ["Energy Regen", [], "Energy Recharge", "ER", "Energy Regeneration"],
  AllDMGAmplification: ["All-DMG Amplification"],
  GlacioDMGAmplification: ["Glacio DMG Amplification"],
  FusionDMGAmplification: ["Fusion DMG Amplification"],
  ElectroDMGAmplification: ["Electro DMG Amplification"],
  AeroDMGAmplification: ["Aero DMG Amplification"],
  SpectroDMGAmplification: ["Spectro DMG Amplification"],
  HavocDMGAmplification: ["Havoc DMG Amplification"],
  BasicAttackDMGAmplification: ["Basic Attack DMG Amplification"],
  HeavyAttackDMGAmplification: ["Heavy Attack DMG Amplification"],
  ResonanceSkillDMGAmplification: ["Resonance Skill DMG Amplification"],
  ResonanceLiberationDMGAmplification: ["Resonance Liberation DMG Amplification", [], "Liberation DMG Amplification"],
  MaxHP: ["Max HP", [], "HP", "hitpoints"],
  Defense: ["Defense", [], "DEF"],
  GlacioDMGBonus: ["Glacio DMG Bonus", [], "Glacio DMG"],
  FusionDMGBonus: ["Fusion DMG Bonus", [], "Fusion DMG"],
  ElectroDMGBonus: ["Electro DMG Bonus", [], "Electro DMG"],
  AeroDMGBonus: ["Aero DMG Bonus", [], "Aero DMG"],
  SpectroDMGBonus: ["Spectro DMG Bonus", [], "Spectro DMG"],
  HavocDMGBonus: ["Havoc DMG Bonus", [], "Havoc DMG"],
  BasicAttackDMGBonus: ["Basic Attack DMG Bonus", [], "BA DMG Bonus", "BA DMG"],
  HeavyAttackDMGBonus: ["Heavy Attack DMG Bonus", [], "HA DMG Bonus", "HA DMG"],
  ResonanceSkillDMGBonus: ["Resonance Skill DMG Bonus", [], "Skill DMG Bonus"],
  ResonanceLiberationDMGBonus: ["Resonance Liberation DMG Bonus", [], "Liberation DMG Bonus", "Lib DMG Bonus"],
  ...rarity(Rarity.Uncommon, {
    // uncommon: on the panel, but never rolled
    Level: ["Level"],
  }),
  ...rarity(Rarity.Rare, {
    // rare: found in kit and buff texts; Healing Bonus, a main stat no one wants
    HealingBonus: ["Healing Bonus"],
    DEFIgnore: ["DEF Ignore", [], "DEF Shred"],
    // the HUD's two energy bars, filled by hits and spent on Outro and Liberation
    ConcertoEnergy: ["Concerto Energy", [], "Concerto"],
    ResonanceEnergy: ["Resonance Energy"],
    EchoSkillDMGBonus: ["Echo Skill DMG Bonus"],
    AllAttributeDMGBonus: ["All-Attribute DMG Bonus"],
    PhysicalDMGBonus: ["Physical DMG Bonus", [], "Physical DMG"],
    TuneBreakBoost: ["Tune Break Boost"],
    OffTuneBuildupRate: ["Off-Tune Buildup Rate"],
    RESIgnore: ["RES Ignore", [], "RES Shred", "RES PEN"],
    DMGReduction: ["DMG Reduction"],
    MaxStamina: ["Max Stamina"],
    InterruptionResistanceResonatorStat: ["Interruption Resistance", [], "Anti-Interruption", "Interruption Recovery"],
  }),
  ...rarity(Rarity.Elusive, {
    // elusive: a few buffs name them, a player hardly would
    EchoSkillDMGAmplification: ["Echo Skill DMG Amplification"],
    GlacioRES: ["Glacio RES"],
    FusionRES: ["Fusion RES"],
    ElectroRES: ["Electro RES"],
    AeroRES: ["Aero RES"],
    SpectroRES: ["Spectro RES"],
    HavocRES: ["Havoc RES"],
    AttackSpeed: ["Attack Speed"],
    MultiplierIncrease: ["Multiplier Increase", [], "MV Increase", "DMG Multiplier Increase", "Skill Multiplier"],
    MovementSpeed: ["Movement Speed"],
    ConcertoRegen: ["Concerto Regen"],
    FlightStamina: ["Flight Stamina"],
    PhysicalDMGAmplification: ["Physical DMG Amplification"],
    PhysicalRES: ["Physical RES"],
    GlacioRESIgnore: ["Glacio RES Ignore"],
    FusionRESIgnore: ["Fusion RES Ignore"],
    ElectroRESIgnore: ["Electro RES Ignore"],
    AeroRESIgnore: ["Aero RES Ignore"],
    SpectroRESIgnore: ["Spectro RES Ignore"],
    HavocRESIgnore: ["Havoc RES Ignore"],
    PhysicalRESIgnore: ["Physical RES Ignore"],
    CoordinatedAttackDMGBonus: ["Coordinated Attack DMG Bonus"],
    CoordinatedAttackDMGAmplification: ["Coordinated Attack DMG Amplification"],
    NegativeStatusDMGAmplification: ["Negative Status DMG Amplification"],
    MaxResonanceEnergy: ["Max Resonance Energy"],
  }),
  ...rarity(Rarity.Wuwillion, {
    // wuwillion: a real buff stat (Cartethyia's Healing Received, Jingran's HP -> Incoming Healing Bonus conversion)
    // that almost nobody names, since nearly every heal buff in the game is the healer-side Healing Bonus instead.
    IncomingHealingBonus: ["Incoming Healing Bonus", [], "Healing Received"],
  }),
});
