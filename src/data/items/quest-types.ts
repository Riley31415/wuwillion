import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";
import { COMPANION_QUESTS } from "./companion-quests.js";
import { DAILY_QUESTS } from "./daily-quests.js";
import { EXPLORATION_QUESTS } from "./exploration-quests.js";
import { MAIN_QUESTS } from "./main-quests.js";
import { SIDE_QUESTS } from "./side-quests.js";
import { EPISODIC_QUESTS, TALES_QUESTS } from "./tales-quests.js";
import { EVENT_QUESTS } from "./event-quests.js";
import { TUTORIAL_QUESTS } from "./tutorial-quests.js";

const owns = (quests: Entry[]) => quests.map((e): [Thing] => [e.thing]);

// the quest log's types (the 3.8 questtype table), each owning its quests
export const QUEST_TYPES: Entry[] = [
  { thing: Thing.MainQuest, base: Rarity.Common, members: owns(MAIN_QUESTS), aliases: ["Main Story"] },
  { thing: Thing.SideQuest, base: Rarity.Common, members: owns(SIDE_QUESTS) },
  {
    thing: Thing.CompanionQuest, base: Rarity.Uncommon, members: owns(COMPANION_QUESTS),
    aliases: ["Companion Stories", "Companion Story"],
  },
  { thing: Thing.DailyQuest, base: Rarity.Uncommon, members: owns(DAILY_QUESTS) },
  { thing: Thing.ExplorationQuest, base: Rarity.Rare, members: owns(EXPLORATION_QUESTS) },
  { thing: Thing.EventQuest, base: Rarity.Rare, members: owns(EVENT_QUESTS) },
  { thing: Thing.TutorialQuest, base: Rarity.Legendary, members: owns(TUTORIAL_QUESTS) },
  { thing: Thing.TalesQuest, base: Rarity.Legendary, members: owns(TALES_QUESTS), aliases: ["Tales"] },
  { thing: Thing.EpisodicQuest, base: Rarity.Legendary, members: owns(EPISODIC_QUESTS), aliases: ["Episodic"] },
];
