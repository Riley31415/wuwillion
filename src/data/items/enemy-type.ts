import { Group } from "../group.js";
import { things } from "../model.js";

// what an enemy is, each type owning its enemies: its echo's cost, its class (weakest to a world boss), and what its
// Echo Skill does or which form it is; an enemy may be of several (Scar is Overlord and Calamity)
export const EnemyType = things(Group.EnemyType, {
  OneCost: ["1C echo", [], "1 Cost", "1 Cost Echo", "1-cost"],
  ThreeCost: ["3C echo", [], "3 Cost", "3 Cost Echo", "3-cost"],
  FourCost: ["4C echo", [], "4 Cost", "4 Cost Echo", "4-cost"],
  CommonClass: ["Common Class", [], "Common", "Common enemy"],
  EliteClass: ["Elite Class", [], "Elite", "Elite enemy"],
  OverlordClass: ["Overlord Class", [], "Overlord", "Overlord enemy"],
  CalamityClass: ["Calamity Class", [], "Calamity", "Calamity enemy"],
  EchoTransforms: ["Echo Skill transforms", [], "Transformation Echo"],
  EchoSummons: ["Echo Skill summons", [], "Summon Echo"],
  // its Echo Skill buffs the whole team, or the Resonator coming in after an Outro
  TeamBuff: ["Echo Skill buffs the team", [], "Team Buff", "Team Buff Echo", "Outro Buff", "Buff Echo"],
  NightmareEcho: ["Nightmare Echo", [], "Nightmare"],
});
