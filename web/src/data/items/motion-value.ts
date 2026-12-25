import { Group } from "../group.js";
import { things } from "../model.js";

// a group of its own, so no action type question takes it
export const MotionValue = things(Group.MotionValue, {
  // how much DMG Multiplier an attack deals: every hit of one press summed, at skill Lv 10
  Over500: ["500%+ Motion Value"],
});
