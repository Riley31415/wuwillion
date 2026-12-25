import { Group } from "../group.js";
import { things } from "../model.js";

// where an item comes from, each its parent
export const ItemSource = things(Group.ItemSource, {
  EnemyDrop: ["Enemy Drop"],
  BossDrop: ["Boss Drop"],
  WeeklyBossDrop: ["Weekly Boss Material"],
  ForgeryDrop: ["Forgery Drop"],
  // picked up out in the world, by the game's own name for it: the items whose sources list it
  OverworldCollection: ["Overworld Collection"],
  // made at a Synthesis station
  Synthesizable: ["Synthesizable"],
  // forged at a Forge, the 4★ weapons from a mold and the Guardian ones from ore alone
  Forgeable: ["Forgeable"],
});
