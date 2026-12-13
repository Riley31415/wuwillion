import type { Answer } from "../answer.js";

/** how much DMG Multiplier an attack deals: every hit of one press summed, at skill Lv 10 */
export enum MotionValue {
  Over500 = "500%+ Motion Value",
}

export const MOTION_VALUES: Answer[] = [{ name: MotionValue.Over500, tags: [] }];
