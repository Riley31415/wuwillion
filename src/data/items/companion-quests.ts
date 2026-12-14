import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

export const COMPANION_QUESTS: Entry[] = [
  // companion quests, by their quest-log titles (wuwa.aza.gg's quest list, senseos.gg's story order)
  { thing: Thing.WildHeartsReturn, base: Rarity.Common },
  { thing: Thing.SolitaryPath, base: Rarity.Common },
  { thing: Thing.ImmortalBlaze, base: Rarity.Uncommon },
  {
    thing: Thing.SmallWoolyBigAdventures,
    base: Rarity.Rare,
    aliases: ["Small Woolly, Big Adventures"],
  },
  { thing: Thing.RiversideGames, base: Rarity.Rare },
  {
    thing: Thing.TrueColors,
    base: Rarity.Rare,
    aliases: ["True Colours"],
  },
  { thing: Thing.StarryIsTheNight, base: Rarity.Rare },
  { thing: Thing.ReplicaOfPastDays, base: Rarity.Legendary },
  { thing: Thing.PasturesLikeOldTimes, base: Rarity.Legendary },
  {
    thing: Thing.ForkingPathsAmongTheStars,
    base: Rarity.Legendary,
    aliases: ["Forking Path Among the Stars"],
  },
  { thing: Thing.IfOnARainyNightAFamily, base: Rarity.Legendary },
  { thing: Thing.ABlazeInTheDark, base: Rarity.Legendary },
  { thing: Thing.AFleetingNightsDream, base: Rarity.Legendary },
  { thing: Thing.SailDayCaptain, base: Rarity.Legendary },
  { thing: Thing.DaybreakAtLast, base: Rarity.Legendary },
];
