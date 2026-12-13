import type { Answer } from "../answer.js";
import { Rarity } from "../tiers.js";

/** the kinds of action a player casts in combat: an Action's type (which input casts it, or which part of the kit
 *  lists it), and each an answer of its own */
export enum ActionType {
  BasicAttack = "Basic Attack",
  HeavyAttack = "Heavy Attack",
  ResonanceSkill = "Resonance Skill",
  ResonanceLiberation = "Resonance Liberation",
  ForteCircuit = "Forte Circuit",
  IntroSkill = "Intro Skill",
  OutroSkill = "Outro Skill",
  EchoSkill = "Echo Skill",
  TuneBreak = "Tune Break",
  Swap = "Swap",
  QuickSwap = "Quick Swap",
  DodgeCounter = "Dodge Counter",
  PerfectDodge = "Perfect Dodge",
  Parry = "Parry",
  PlungingAttack = "Plunging Attack",
  MidAirAttack = "Mid-air Attack",
  JumpCancel = "Jump Cancel",
  DashCancel = "Dash Cancel",
}

export const ACTION_TYPES: Answer[] = [
  { name: ActionType.BasicAttack, base: Rarity.Common, tags: [], aliases: ["Normal Attack"] },
  { name: ActionType.HeavyAttack, base: Rarity.Common, tags: [] },
  { name: ActionType.ResonanceSkill, base: Rarity.Common, tags: [], aliases: ["Skill"] },
  { name: ActionType.ResonanceLiberation, base: Rarity.Common, tags: [], aliases: ["Liberation"] },
  { name: ActionType.ForteCircuit, base: Rarity.Common, tags: [], aliases: ["Forte"] },
  { name: ActionType.IntroSkill, base: Rarity.Common, tags: [], aliases: ["Intro"] },
  { name: ActionType.OutroSkill, base: Rarity.Common, tags: [], aliases: ["Outro"] },
  { name: ActionType.EchoSkill, base: Rarity.Common, tags: [], aliases: ["Echo"] },
  { name: ActionType.Swap, base: Rarity.Common, tags: [] },
  { name: ActionType.DodgeCounter, base: Rarity.Common, tags: [] },
  { name: ActionType.PerfectDodge, base: Rarity.Common, tags: [] },
  { name: ActionType.Parry, base: Rarity.Uncommon, tags: [], aliases: ["Counterattack"] },
  { name: ActionType.TuneBreak, base: Rarity.Rare, tags: [] },
  { name: ActionType.PlungingAttack, base: Rarity.Rare, tags: [] },
  { name: ActionType.MidAirAttack, base: Rarity.Rare, tags: [] },
  // techniques more than casts: known to those who play for it
  { name: ActionType.JumpCancel, base: Rarity.Legendary, tags: [] },
  { name: ActionType.DashCancel, base: Rarity.Legendary, tags: [], aliases: ["Dodge Cancel"] },
  { name: ActionType.QuickSwap, base: Rarity.Wuwillion, tags: [], aliases: ["Swap Cancel"] },
];
