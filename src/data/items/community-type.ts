import { Group } from "../group.js";
import { things } from "../model.js";

// what a community member is known for, each a parent of those known for it
export const CommunityType = things(Group.CommunityType, {
  Theorycrafter: ["Theorycrafter"],
  Speedrunner: ["Speedrunner"],
  ContentCreator: ["Content Creator"],
  KuroEmployee: ["Kuro Employee"],
  ToolSite: ["Tool Site"],
});
