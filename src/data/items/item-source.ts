import { Group } from "../group.js";
import { things } from "../model.js";

// what drops an item, each its parent
export const ItemSource = things(Group.ItemSource, {
  EnemyDrop: ["Enemy Drop"],
  BossDrop: ["Boss Drop"],
  WeeklyBossDrop: ["Weekly Boss Material"],
  ForgeryDrop: ["Forgery Drop"],
});
