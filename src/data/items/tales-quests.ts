import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

// the Tales Quests (the 3.8 questdata's type 17)
export const TALES_QUESTS: Entry[] = [
  {
    thing: Thing.MoonlikeHeartMortalLonging,
    base: Rarity.Elusive,
  },
];

// the Episodic Quests (the 3.8 questdata's type 16)
export const EPISODIC_QUESTS: Entry[] = [
  {
    thing: Thing.AtDreamsEdge,
    base: Rarity.Elusive,
    note: "Ch.3 side story",
    members: [
      [Thing.Lucilla], [Thing.Mornye], [Thing.Rebecca], [Thing.Sigrika],
      [Thing.Lucy], [Thing.Lynae], [Thing.LuukHerssen], [Thing.Rover],
    ],
  },
];
