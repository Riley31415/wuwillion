import { Group } from "../group.js";
import { things } from "../model.js";

// what kind of exploration one is, each a parent of its things: a flower or ore from the Material list is a
// collectable too, a game mode (Fishing) a minigame
export const ExplorationType = things(Group.ExplorationType, {
  Collectable: ["Collectable", [], "Collectables", "Collectible"],
  // solved by thought: a mechanism, a block or a trail to follow
  Puzzle: ["Puzzle", [], "Puzzles"],
  // won by skill: a race, a dodge, a duel, a quiz
  Minigame: ["Minigame", [], "Minigames", "Challenge"],
  // won by defeating the enemies there
  CombatChallenge: ["Combat Challenge", [], "Combat Challenges"],
  // broken to reach what it blocks or hides
  Obstacle: ["Obstacle", [], "Obstacles"],
  // a place to stop and take in the view
  ScenicSpot: ["Scenic Spot", [], "Scenic Spots"],
  Utility: ["Utility", [], "Utilities", "Exploration Tool"],
});
