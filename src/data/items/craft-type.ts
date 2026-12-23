import { Group } from "../group.js";
import { things } from "../model.js";

// how an item is made, each its parent
export const CraftType = things(Group.CraftType, {
  // made at a Synthesis station
  Synthesizable: ["Synthesizable"],
  // forged at a Forge, the 4★ weapons from a mold and the Guardian ones from ore alone
  Forgeable: ["Forgeable"],
});
