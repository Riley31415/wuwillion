import { Group } from "../group.js";
import { things } from "../model.js";

// what kind of exploration one is, each a parent of its things: a flower or ore from the Material list is a
// collectable too, a game mode (Fishing) a minigame
export const ExplorationType = things(Group.ExplorationType, {
  Collectable: ["Collectable", [], "Collectables", "Collectible"],
  Puzzle: ["Puzzle", [], "Puzzles"],
  Minigame: ["Minigame", [], "Minigames", "Challenge"],
  Utility: ["Utility", [], "Utilities", "Exploration Tool"],
});
