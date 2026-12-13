import type { Answer } from "../answer.js";
import { Rarity } from "../tiers.js";

/** photo mode's selfie poses, selfie expressions and photo frames */
export enum PhotoMode {
  SelfiePoseSalute = "Selfie Pose: Salute",
  SelfieExpressionCool = "Selfie Expression: Cool",
  SchoolHeadlines = "School Headlines",
}

// encore.moe's Selfie Poses, Selfie Expressions and Photo Frames
export const PHOTO_MODE: Answer[] = [
  { name: PhotoMode.SelfiePoseSalute, base: Rarity.Legendary, tags: [] },
  { name: PhotoMode.SelfieExpressionCool, base: Rarity.Legendary, tags: [] },
  { name: PhotoMode.SchoolHeadlines, base: Rarity.Legendary, tags: [] },
];
