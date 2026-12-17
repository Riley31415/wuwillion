import { Group } from "../group.js";
import { rarity, things } from "../model.js";
import { Rarity } from "../tiers.js";

export const DamageType = things(Group.DamageType, {
  // Names from wuwa_calc's engine enums (Type/Subtype/Attribute/Cast) and kit/status files (status.ts, tunebreak.ts,
  // zani.ts, hiyuki.ts, hsin.ts, rover_spectro.ts); release-gated to <= 3.8.
  // Each owns the actions dealing it: wuwa_calc's hit tags where it has the action, else the action's type and its
  // Resonator's element; an Outro wuwa_calc deals nothing with is left out
  BasicAttackDamageType: ["Basic Attack", [], "BA"],
  HeavyAttackDamageType: ["Heavy Attack", [], "HA"],
  ResonanceSkillDamageType: ["Resonance Skill", [], "Skill"],
  ResonanceLiberationDamageType: ["Resonance Liberation", [], "Liberation", "Ultimate", "Lib"],
  GlacioDMG: ["Glacio DMG", [], "Glacio"],
  FusionDMG: ["Fusion DMG", [], "Fusion"],
  ElectroDMG: ["Electro DMG", [], "Electro"],
  AeroDMG: ["Aero DMG", [], "Aero"],
  SpectroDMG: ["Spectro DMG", [], "Spectro"],
  HavocDMG: ["Havoc DMG", [], "Havoc"],
  EchoSkillDamageType: ["Echo Skill", [], "Echo"],
  IntroSkillDamageType: ["Intro Skill", [], "Intro"],
  OutroSkillDamageType: ["Outro Skill", [], "Outro"],
  ...rarity(Rarity.Rare, {
    NegativeStatusDMG: ["Negative Status DMG", [], "Negative Status"],
    SpectroFrazzleDamageType: ["Spectro Frazzle", [], "Frazzle"],
    AeroErosionDamageType: ["Aero Erosion", [], "Erosion"],
    TuneBreakDamageType: ["Tune Break"],
    TuneRuptureDamageType: ["Tune Rupture"],
    CoordinatedAttackDamageType: ["Coordinated Attack", [], "Coord Attack", "Coord"],
  }),
  ...rarity(Rarity.Elusive, {
    HavocBaneDamageType: ["Havoc Bane", [], "Bane"],
    FusionBurstDamageType: ["Fusion Burst", [], "Burst"],
    ElectroFlareDamageType: ["Electro Flare", [], "Flare"],
    GlacioChafeDamageType: ["Glacio Chafe", [], "Chafe"],
    TuneHackDamageType: ["Tune Hack"],
  }),
  ...rarity(Rarity.Wuwillion, {
    PhysicalDMG: ["Physical DMG"],
  }),
});
