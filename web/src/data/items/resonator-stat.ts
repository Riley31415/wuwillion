import { Group } from "../group.js";
import { rarity, things } from "../model.js";
import { Rarity } from "../tiers.js";

// a stat's other names, for each name of what it is of ("Heavy Attack", "HA"): DMG and RES spelled out, and
// players' words for amplifying a DMG or ignoring a RES
const each = (of: string[], forms: string[]): string[] => of.flatMap((o) => forms.map((f) => `${o} ${f}`));
const bonus = (...of: string[]): string[] => each(of, ["DMG", "Damage", "DMG Bonus", "Damage Bonus"]);
const amp = (...of: string[]): string[] => each(of, ["Amp", "DMG Amp", "Damage Amp"]);
const ignore = (of: string): string[] =>
  each([of], ["RES Shred", "RES PEN", "Resistance Ignore", "Resistance Shred", "Resistance PEN"]);
const BASIC = ["Basic Attack", "Basic", "BA", "Normal Attack"];
const HEAVY = ["Heavy Attack", "Heavy", "HA", "Charged Attack"];
const SKILL = ["Resonance Skill", "Skill", "Res Skill"];
const LIBERATION = ["Resonance Liberation", "Liberation", "Lib", "Ultimate", "Ult"];
const ECHO = ["Echo Skill", "Echo"];
const COORDINATED = ["Coordinated Attack", "Coordinated", "Coord Attack", "Coord"];

export const ResonatorStat = things(Group.ResonatorStat, {
  // "Name a Wuthering Waves stat". Sources: encore.moe API v2 (echo/weapon/character JSON: panel and main-stat names),
  // wuwa_calc src/engine/def/stats.ts and kit/echo/weapon buff texts (in-game English wording), general game knowledge.
  // common: the panel's first stats, the echo stats everyone rolls, and the amplifications every Outro gives
  Attack: ["Attack", [], "ATK", "ATK%"],
  CritRate: ["Crit. Rate", [], "CR", "Critical Rate", "Crit"],
  CritDMG: ["Crit. DMG", [], "CD", "Critical DMG", "Crit Damage", "Critical Damage", "Crit", "CDMG"],
  EnergyRegen: ["Energy Regen", [], "Energy Recharge", "ER", "Energy Regeneration", "Energy", "Regen"],
  AllDMGAmplification: ["All-DMG Amplification", [], "All Amp", "All Damage Amp", "DMG Amp", "Damage Amp"],
  GlacioDMGAmplification: ["Glacio DMG Amplification", [], ...amp("Glacio")],
  FusionDMGAmplification: ["Fusion DMG Amplification", [], ...amp("Fusion")],
  ElectroDMGAmplification: ["Electro DMG Amplification", [], ...amp("Electro")],
  AeroDMGAmplification: ["Aero DMG Amplification", [], ...amp("Aero")],
  SpectroDMGAmplification: ["Spectro DMG Amplification", [], ...amp("Spectro")],
  HavocDMGAmplification: ["Havoc DMG Amplification", [], ...amp("Havoc")],
  BasicAttackDMGAmplification: ["Basic Attack DMG Amplification", [], ...amp(...BASIC)],
  HeavyAttackDMGAmplification: ["Heavy Attack DMG Amplification", [], ...amp(...HEAVY)],
  ResonanceSkillDMGAmplification: ["Resonance Skill DMG Amplification", [], ...amp(...SKILL), "RS Amp"],
  ResonanceLiberationDMGAmplification: ["Resonance Liberation DMG Amplification", [], ...amp(...LIBERATION),
    "Res Lib Amp", "RL Amp"],
  MaxHP: ["Max HP", [], "HP", "Health", "Max Health", "hitpoints"],
  Defense: ["Defense", [], "DEF", "Defence"],
  GlacioDMGBonus: ["Glacio DMG Bonus", [], "Glacio", ...bonus("Glacio")],
  FusionDMGBonus: ["Fusion DMG Bonus", [], "Fusion", ...bonus("Fusion")],
  ElectroDMGBonus: ["Electro DMG Bonus", [], "Electro", ...bonus("Electro")],
  AeroDMGBonus: ["Aero DMG Bonus", [], "Aero", ...bonus("Aero")],
  SpectroDMGBonus: ["Spectro DMG Bonus", [], "Spectro", ...bonus("Spectro")],
  HavocDMGBonus: ["Havoc DMG Bonus", [], "Havoc", ...bonus("Havoc")],
  BasicAttackDMGBonus: ["Basic Attack DMG Bonus", [], ...bonus(...BASIC), "BA", "Basic Attack", "Basic"],
  HeavyAttackDMGBonus: ["Heavy Attack DMG Bonus", [], ...bonus(...HEAVY), "HA", "Heavy Attack", "Heavy"],
  ResonanceSkillDMGBonus: ["Resonance Skill DMG Bonus", [], ...bonus(...SKILL), "Res Skill", "RS DMG",
    "Resonance Skill", "Skill"],
  ResonanceLiberationDMGBonus: ["Resonance Liberation DMG Bonus", [], ...bonus(...LIBERATION), "Res Lib",
    "Res Lib DMG", "RL DMG", "Ultimate"],
  ...rarity(Rarity.Uncommon, {
    // uncommon: on the panel, but never rolled
    Level: ["Level", [], "Lv"],
  }),
  ...rarity(Rarity.Rare, {
    MovementSpeed: ["Movement Speed", [], "Speed"],
    AttackSpeed: ["Attack Speed"],
    EchoSkillDMGAmplification: ["Echo Skill DMG Amplification", [], ...amp(...ECHO)],
    GlacioRES: ["Glacio RES", [], "Glacio Resistance"],
    FusionRES: ["Fusion RES", [], "Fusion Resistance"],
    ElectroRES: ["Electro RES", [], "Electro Resistance"],
    AeroRES: ["Aero RES", [], "Aero Resistance"],
    SpectroRES: ["Spectro RES", [], "Spectro Resistance"],
    HavocRES: ["Havoc RES", [], "Havoc Resistance"],
    // rare: found in kit and buff texts; Healing Bonus, a main stat no one wants
    HealingBonus: ["Healing Bonus", [], "Healing", "Heal"],
    DEFIgnore: ["DEF Ignore", [], "DEF Shred", "DEF PEN", "Defense Ignore", "Defense Shred", "Defense PEN",
      "Ignore DEF", "DEF Reduction", "Defense Reduction"],
    // the HUD's two energy bars, filled by hits and spent on Outro and Liberation
    ConcertoEnergy: ["Concerto Energy", [], "Concerto", "Concerto Gauge"],
    ResonanceEnergy: ["Resonance Energy", [], "Liberation Energy", "Ult Energy"],
    EchoSkillDMGBonus: ["Echo Skill DMG Bonus", [], ...bonus(...ECHO)],
    AllAttributeDMGBonus: ["All-Attribute DMG Bonus", [], "All-Attribute Damage Bonus", "DMG Bonus", "Damage Bonus",
      "All DMG Bonus", "Elemental DMG", "Elemental DMG Bonus", "Elemental Damage Bonus"],
    PhysicalDMGBonus: ["Physical DMG Bonus", [], "Physical", ...bonus("Physical"), "Phys", "Phys Bonus"],
    TuneBreakBoost: ["Tune Break Boost"],
    OffTuneBuildupRate: ["Off-Tune Buildup Rate"],
    RESIgnore: ["RES Ignore", [], "RES Shred", "RES PEN", "Resistance Ignore", "Resistance Shred", "Resistance PEN",
      "Ignore RES", "RES Reduction"],
    DMGReduction: ["DMG Reduction", [], "Damage Reduction", "DR", "DMG RES", "Damage Resistance"],
    MaxStamina: ["Max Stamina", [], "Stam"],
    InterruptionResistanceResonatorStat: ["Interruption Resistance", [], "Resistance", "Anti-Interruption",
      "Interruption Recovery", "Super Armor"],
  }),
  ...rarity(Rarity.Elusive, {
    // elusive: a few buffs name them, a player hardly would
    MultiplierIncrease: ["Multiplier Increase", [], "MV Increase", "DMG Multiplier Increase", "Skill Multiplier",
      { note: "raises an attack's DMG Multiplier, as Carlotta's Final Bow" }],
    ConcertoRegen: ["Concerto Regen", [], "Concerto Energy Regen", "Concerto Regeneration", "Concerto Efficiency",
      { note: "Concerto Energy a skill gives" }],
    FlightStamina: ["Flight Stamina", [], "Fly Stamina", { note: "Carlotta cuts its cost by 20%" }],
    PhysicalDMGAmplification: ["Physical DMG Amplification", [], ...amp("Physical")],
    PhysicalRES: ["Physical RES", [], "Physical Resistance"],
    GlacioRESIgnore: ["Glacio RES Ignore", [], ...ignore("Glacio")],
    FusionRESIgnore: ["Fusion RES Ignore", [], ...ignore("Fusion")],
    ElectroRESIgnore: ["Electro RES Ignore", [], ...ignore("Electro")],
    AeroRESIgnore: ["Aero RES Ignore", [], ...ignore("Aero")],
    SpectroRESIgnore: ["Spectro RES Ignore", [], ...ignore("Spectro")],
    HavocRESIgnore: ["Havoc RES Ignore", [], ...ignore("Havoc")],
    PhysicalRESIgnore: ["Physical RES Ignore", [], ...ignore("Physical")],
    CoordinatedAttackDMGBonus: ["Coordinated Attack DMG Bonus", [], ...bonus(...COORDINATED)],
    CoordinatedAttackDMGAmplification: ["Coordinated Attack DMG Amplification", [], ...amp(...COORDINATED)],
    NegativeStatusDMGAmplification: ["Negative Status DMG Amplification", [], ...amp("Negative Status"), "DoT Amp"],
    // one status each, an Outro's buff
    SpectroFrazzleDMGAmplification: ["Spectro Frazzle DMG Amplification", [], ...amp("Spectro Frazzle", "Frazzle")],
    AeroErosionDMGAmplification: ["Aero Erosion DMG Amplification", [], ...amp("Aero Erosion", "Erosion")],
    FusionBurstDMGAmplification: ["Fusion Burst DMG Amplification", [], ...amp("Fusion Burst", "Burst")],
    GlacioChafeDMGAmplification: ["Glacio Chafe DMG Amplification", [], ...amp("Glacio Chafe", "Chafe")],
    MaxResonanceEnergy: ["Max Resonance Energy", [], "Max Energy"],
  }),
  ...rarity(Rarity.Wuwillion, {
    // wuwillion: a real buff stat (Cartethyia's Healing Received, Jingran's HP -> Incoming Healing Bonus conversion)
    // that almost nobody names, since nearly every heal buff in the game is the healer-side Healing Bonus instead.
    IncomingHealingBonus: ["Incoming Healing Bonus", [], "Healing Received",
      { note: "healing taken, as Jingran's from Max HP" }],
  }),
});
