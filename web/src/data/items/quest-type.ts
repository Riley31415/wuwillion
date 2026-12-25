import { Group } from "../group.js";
import { rarity, things } from "../model.js";
import { Rarity } from "../tiers.js";

// the quest log's types (the 3.8 questtype table), each owning its quests
export const QuestType = things(Group.QuestType, {
  MainQuest: ["Main Quest", [], "Main Story"],
  // one part of an act or segue, which is the Main Quest: it counts as none of its own
  MainQuestPart: ["Main Quest Part"],
  SideQuest: ["Side Quest"],
  ...rarity(Rarity.Uncommon, {
    CompanionQuest: ["Companion Quest", [], "Companion Stories", "Companion Story"],
    DailyQuest: ["Daily Quest"],
  }),
  ...rarity(Rarity.Rare, {
    ExplorationQuest: ["Exploration Quest"],
    EventQuest: ["Event Quest"],
  }),
  ...rarity(Rarity.Elusive, {
    TutorialQuest: ["Tutorial Quest"],
    TalesQuest: ["Tales Quest", [], "Tales"],
    EpisodicQuest: ["Episodic Quest", [], "Episodic"],
  }),
});
