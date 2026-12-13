import type { Answer } from "../answer.js";
import { Rarity } from "../tiers.js";
import { Resonator } from "./resonators.js";
import { Version } from "./version-numbers.js";

/** the companion quests, each a Resonator's story */
export enum CompanionQuest {
  WildHeartsReturn = "Wild Heart's Return",
  SolitaryPath = "Solitary Path",
  ImmortalBlaze = "Immortal Blaze",
  SmallWoolyBigAdventures = "Small Wooly, Big Adventures",
  RiversideGames = "Riverside Games",
  TrueColors = "True Colors",
  StarryIsTheNight = "Starry is the Night",
  ReplicaOfPastDays = "Replica of Past Days",
  PasturesLikeOldTimes = "Pastures Like Old Times",
  ForkingPathsAmongTheStars = "Forking Paths Among the Stars",
  IfOnARainyNightAFamily = "If On a Rainy Night a Family",
  ABlazeInTheDark = "A Blaze in the Dark",
  AFleetingNightsDream = "A Fleeting Night's Dream",
  SailDayCaptain = "Sail Day, Captain!",
  DaybreakAtLast = "Daybreak at Last",
}

export const COMPANION_QUESTS: Answer[] = [
  // companion quests, by their quest-log titles (wuwa.aza.gg's quest list, senseos.gg's story order)
  { name: CompanionQuest.WildHeartsReturn, base: Rarity.Common, tags: [[Resonator.Lingyang], [Version.V1_0]] },
  { name: CompanionQuest.SolitaryPath, base: Rarity.Common, tags: [[Resonator.Yinlin], [Version.V1_0]] },
  { name: CompanionQuest.ImmortalBlaze, base: Rarity.Uncommon, tags: [[Resonator.Changli], [Version.V1_1]] },
  {
    name: CompanionQuest.SmallWoolyBigAdventures,
    base: Rarity.Rare,
    tags: [[Resonator.Encore], [Version.V1_3]],
    aliases: ["Small Woolly, Big Adventures"],
  },
  { name: CompanionQuest.RiversideGames, base: Rarity.Rare, tags: [[Resonator.Jiyan], [Version.V1_0]] },
  {
    name: CompanionQuest.TrueColors,
    base: Rarity.Rare,
    tags: [[Resonator.Zhezhi], [Version.V2_0]],
    aliases: ["True Colours"],
  },
  { name: CompanionQuest.StarryIsTheNight, base: Rarity.Rare, tags: [[Resonator.Roccia], [Version.V2_0]] },
  { name: CompanionQuest.ReplicaOfPastDays, base: Rarity.Legendary, tags: [[Resonator.Jiyan], [Version.V1_0]] },
  { name: CompanionQuest.PasturesLikeOldTimes, base: Rarity.Legendary, tags: [[Resonator.Jiyan], [Version.V1_0]] },
  {
    name: CompanionQuest.ForkingPathsAmongTheStars,
    base: Rarity.Legendary,
    tags: [[Resonator.Camellya], [Version.V1_4]],
    aliases: ["Forking Path Among the Stars"],
  },
  { name: CompanionQuest.IfOnARainyNightAFamily, base: Rarity.Legendary, tags: [[Resonator.Carlotta], [Version.V2_0]] },
  { name: CompanionQuest.ABlazeInTheDark, base: Rarity.Legendary, tags: [[Resonator.Zani], [Version.V2_2]] },
  { name: CompanionQuest.AFleetingNightsDream, base: Rarity.Legendary, tags: [[Resonator.Cantarella], [Version.V2_2]] },
  { name: CompanionQuest.SailDayCaptain, base: Rarity.Legendary, tags: [[Resonator.Brant], [Version.V2_1]] },
  { name: CompanionQuest.DaybreakAtLast, base: Rarity.Legendary, tags: [] },
];
