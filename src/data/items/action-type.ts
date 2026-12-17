import { Group } from "../group.js";
import { rarity, things } from "../model.js";
import { Rarity } from "../tiers.js";

export const ActionType = things(Group.ActionType, {
  BasicAttack: ["Basic Attack", [], "Basic", "Normal Attack", "Normal"],
  HeavyAttack: ["Heavy Attack", [], "Heavy", "Charged Attack", "Charged"],
  ResonanceSkill: ["Resonance Skill", [], "Skill"],
  ResonanceLiberation: ["Resonance Liberation", [], "Liberation", "Ultimate", "Ult"],
  ForteCircuit: ["Forte Circuit", [], "Forte"],
  IntroSkill: ["Intro Skill", [], "Intro"],
  OutroSkill: ["Outro Skill", [], "Outro"],
  EchoSkill: ["Echo Skill", [], "Echo"],
  Swap: ["Swap"],
  DodgeCounter: ["Dodge Counter"],
  PerfectDodge: ["Perfect Dodge", [], "Dodge"],
  ...rarity(Rarity.Uncommon, {
    Parry: ["Parry", [], "Counterattack"],
    // an attack a Resonator's kit makes on its own, beside the active one's (the Coordinated Attack damage type is
    // another thing)
    CoordinatedAttackActionType: ["Coordinated Attack", [], "Coord Attack", "Coord", "Coords"],
  }),
  ...rarity(Rarity.Rare, {
    TuneBreak: ["Tune Break"],
    Dash: ["Dash"],
    Jump: ["Jump"],
    MidAirAttack: ["Mid-air Attack", [], "Mid-air", "Aerial Attack", "Aerial", "Plunging Attack",
      "Plunging", "Plunge"],
  }),
});
