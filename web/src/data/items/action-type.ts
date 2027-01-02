import { Group } from "../group.js";
import { rarity, things } from "../model.js";
import { Rarity } from "../tiers.js";

export const ActionType = things(Group.ActionType, {
  BasicAttack: ["Basic Attack", [], "BA", "Basic", "Normal Attack", "Normal", "Auto", "Autos", "Light Attack",
    "Auto Attack"],
  HeavyAttack: ["Heavy Attack", [], "HA", "Heavy", "Charged Attack", "Charged", "Heavies"],
  ResonanceSkill: ["Resonance Skill", [], "Skill", "Res Skill", "RS"],
  ResonanceLiberation: ["Resonance Liberation", [], "Liberation", "Lib", "Ultimate", "Ult", "RL"],
  ForteCircuit: ["Forte Circuit", [], "Forte", "Forte Skill"],
  IntroSkill: ["Intro Skill", [], "Intro"],
  OutroSkill: ["Outro Skill", [], "Outro"],
  EchoSkill: ["Echo Skill", [], "Echo"],
  Swap: ["Swap", [], "Switch", "Quick Swap", "Swapping", "Switching"],
  DodgeCounter: ["Dodge Counter", [], "Counter", "Dodge Counterattack", "DC"],
  PerfectDodge: ["Perfect Dodge", [], "Dodge", "Dodging", "Evade", "Evasion"],
  Jump: ["Jump", [], "Jumping"],
  ...rarity(Rarity.Uncommon, {
    Parry: ["Parry", [], "Counterattack", "Parries", "Parrying", "Deflect"],
    // an attack a Resonator's kit makes on its own, beside the active one's (the Coordinated Attack damage type is
    // another thing)
    CoordinatedAttackActionType: ["Coordinated Attack", [], "Coord Attack", "Coord", "Coords"],
  }),
  ...rarity(Rarity.Rare, {
    TuneBreak: ["Tune Break", [], { note: "cast on an enemy at full Off-Tune" }],
    Dash: ["Dash", [], "Dashing", "Running", "Sprint", "Sprinting"],
    MidAirAttack: ["Mid-air Attack", [], "Mid-air", "Aerial Attack", "Aerial", "Plunging Attack",
      "Plunging", "Plunge", "Jump Attack"],
    GlideActionType: ["Glide", [], "Gliding", "Glider"],
    UtilityActionType: ["Utility", [], "Utilities", { note: "Roccia's Magic Box" }],
  }),
  ...rarity(Rarity.Elusive, {
    // the Pistols' aiming state, a heading of its own in Ciaccona's kit
    AimedAttack: ["Aimed Attack", [], "Aimed Shot", "Aimed", "Aim", "Aiming", "Aiming Mode"],
  }),
  ...rarity(Rarity.Wuwillion, {
    GrappleActionType: ["Grapple", [], "Grappling", "Grappling Hook", "Grapple Hook"],
  }),
});
