import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

export const DAILY_QUESTS: Entry[] = [
  // daily quests, by their quest-log titles (wuwa.aza.gg's quest list, senseos.gg's story order)
  { thing: Thing.StandUpMaster, base: Rarity.Rare, aliases: ["Crosstalk"] },
  { thing: Thing.MountainHunter, base: Rarity.Rare },
  {
    thing: Thing.MargheritasDailySpecial,
    base: Rarity.Rare,
    aliases: ["Margheritas Daily Special"],
  },
  { thing: Thing.AceSalesman, base: Rarity.Legendary },
  { thing: Thing.HerbExpeditioner, base: Rarity.Legendary },
  { thing: Thing.InTheNameOfChivalry, base: Rarity.Legendary },
  { thing: Thing.ScienceGoneMad, base: Rarity.Legendary },
  { thing: Thing.ShortDaysShorterNights, base: Rarity.Legendary },
  { thing: Thing.FirstEncounterWithYihu, base: Rarity.Legendary },
  { thing: Thing.TacitPartnership, base: Rarity.Legendary },
  { thing: Thing.LaterInTheStory, base: Rarity.Legendary },
  { thing: Thing.ThirdRatePainter, base: Rarity.Legendary },
  // the Jinzhou daily everyone ran, whose meme of a title no one thinks of as a quest's
  {
    thing: Thing.SaveTheWorldSaveTheCat,
    base: Rarity.Wuwillion,
    aliases: ["Save the Cat"],
  },
];
