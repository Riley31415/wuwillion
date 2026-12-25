import { Group } from "../group.js";
import { rarity, things } from "../model.js";
import { Rarity } from "../tiers.js";

// a name with DMG after it, as the game writes it, and for the common types Damage in full: that long shared word
// lends its typo leeway to any "<word> damage", so on a rarer type it would score a wrong guess high
const dmg = (...names: string[]): string[] => names.map((n) => `${n} DMG`);
const dealt = (...names: string[]): string[] => [...dmg(...names), ...names.map((n) => `${n} Damage`)];
const short = (...names: string[]): string[] => [...names, ...dealt(...names)];

export const DamageType = things(Group.DamageType, {
  // Names from wuwa_calc's engine enums (Type/Subtype/Attribute/Cast) and kit/status files (status.ts, tunebreak.ts,
  // zani.ts, hiyuki.ts, hsin.ts, rover_spectro.ts); release-gated to <= 4.0.
  // Each owns the actions dealing it: wuwa_calc's hit tags where it has the action, else the action's type and its
  // Resonator's element; an Outro wuwa_calc deals nothing with is left out
  BasicAttackDamageType: ["Basic Attack", [], ...dealt("Basic Attack"),
    ...short("BA", "Basic", "Normal Attack", "Normal"), "Autos"],
  HeavyAttackDamageType: ["Heavy Attack", [], ...dealt("Heavy Attack"),
    ...short("HA", "Heavy", "Charged Attack", "Charged"), "Heavies"],
  ResonanceSkillDamageType: ["Resonance Skill", [], ...dealt("Resonance Skill"), ...short("Skill", "Res Skill"), "RS"],
  ResonanceLiberationDamageType: ["Resonance Liberation", [], ...dealt("Resonance Liberation"),
    ...short("Liberation", "Lib", "Ultimate", "Ult"), "RL"],
  GlacioDMG: ["Glacio DMG", [], "Glacio", "Glacio Damage"],
  FusionDMG: ["Fusion DMG", [], "Fusion", "Fusion Damage"],
  ElectroDMG: ["Electro DMG", [], "Electro", "Electro Damage"],
  AeroDMG: ["Aero DMG", [], "Aero", "Aero Damage"],
  SpectroDMG: ["Spectro DMG", [], "Spectro", "Spectro Damage"],
  HavocDMG: ["Havoc DMG", [], "Havoc", "Havoc Damage"],
  EchoSkillDamageType: ["Echo Skill", [], ...dealt("Echo Skill"), ...short("Echo")],
  IntroSkillDamageType: ["Intro Skill", [], ...dealt("Intro Skill"), ...short("Intro")],
  OutroSkillDamageType: ["Outro Skill", [], ...dealt("Outro Skill"), ...short("Outro")],
  ...rarity(Rarity.Uncommon, {
    FusionBurstDamageType: ["Fusion Burst", [], "Burst", ...dmg("Fusion Burst", "Burst"),
      { note: "explodes at max stacks" }],
    ElectroFlareDamageType: ["Electro Flare", [], "Flare", ...dmg("Electro Flare", "Flare"),
      { note: "periodic Electro DMG, losing half its stacks each time" }],
    GlacioChafeDamageType: ["Glacio Chafe", [], "Chafe", ...dmg("Glacio Chafe", "Chafe"),
      { note: "dealt each time Glacio Chafe is inflicted" }],
  }),
  ...rarity(Rarity.Rare, {
    NegativeStatusDMG: ["Negative Status DMG", [], "Negative Status", "Status Damage", "Damage over Time",
      { note: "Spectro Frazzle, Aero Erosion and the like" }],
    SpectroFrazzleDamageType: ["Spectro Frazzle", [], "Frazzle", ...dmg("Spectro Frazzle", "Frazzle"),
      { note: "periodic Spectro DMG, losing a stack each time" }],
    AeroErosionDamageType: ["Aero Erosion", [], "Erosion", ...dmg("Aero Erosion", "Erosion"),
      "Erosion Damage", { note: "periodic Aero DMG that grows with its stacks" }],
    TuneBreakDamageType: ["Tune Break", [], ...dmg("Tune Break"), "TB", "Break Damage",
      { note: "dealt to an enemy at full Off-Tune" }],
    TuneRuptureDamageType: ["Tune Rupture", [], ...dmg("Tune Rupture"),
      { note: "Responses such as Lynae's Spectral Analysis" }],
    CoordinatedAttackDamageType: ["Coordinated Attack", [], "Coordinated", "Coord Attack", "Coord",
      ...dmg("Coordinated Attack", "Coordinated", "Coord Attack", "Coord")],
    PhysicalDMG: ["Physical DMG", [], "Physical", { note: "Echo Skills such as Stonewall Bracer's" }],
  }),
  ...rarity(Rarity.Elusive, {
    TuneHackDamageType: ["Tune Hack", [], "Hack", ...dmg("Tune Hack", "Hack"),
      { note: "Rebecca's Meltdown and Lucy's Data Crash" }],
    TuneConcordDamageType: ["Tune Concord", [], ...dmg("Tune Concord"),
      { note: "Anna's Bloom of Voracity and Lucielle's Chambered Round" }],
  }),
  ...rarity(Rarity.Wuwillion, {
    UtilityDamageType: ["Utility DMG", [], "Utility", { note: "Roccia's Super Attractive Magic Box" }],
  }),
});
