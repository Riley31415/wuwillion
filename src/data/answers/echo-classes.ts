import type { Answer } from "../answer.js";

/** an echo's class: its cost (Common 1, Elite 3, Overlord and Calamity 4), and what its Echo Skill does */
export enum EchoClass {
  OneCost = "1 Cost",
  ThreeCost = "3 Cost",
  FourCost = "4 Cost",
  /** its Echo Skill says "Transform into": a summon is not one */
  Transforms = "Echo Skill transforms",
  /** its Echo Skill calls up something that fights beside you, not a transformation */
  Summons = "Echo Skill summons",
}

export const ECHO_CLASSES: Answer[] = [
  { name: EchoClass.OneCost, tags: [] },
  { name: EchoClass.ThreeCost, tags: [] },
  { name: EchoClass.FourCost, tags: [] },
  { name: EchoClass.Transforms, tags: [] },
  { name: EchoClass.Summons, tags: [] },
];
