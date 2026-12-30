import { Group } from "../group.js";
import { things } from "../model.js";

// the elements (the game's Attributes), each owning its Resonators, the enemies that resist it more
// (enemies.md) and the Strider Mechsuit
export const Element = things(Group.Element, {
  Glacio: ["Glacio"],
  Fusion: ["Fusion"],
  Electro: ["Electro"],
  Aero: ["Aero"],
  Spectro: ["Spectro"],
  Havoc: ["Havoc"],
  // no Resonator's: an enemy's that resists no other element
  Physical: ["Physical"],
});
