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
  { thing: Thing.AceSalesman, base: Rarity.Elusive },
  { thing: Thing.HerbExpeditioner, base: Rarity.Elusive },
  { thing: Thing.InTheNameOfChivalry, base: Rarity.Elusive },
  { thing: Thing.ScienceGoneMad, base: Rarity.Elusive },
  { thing: Thing.ShortDaysShorterNights, base: Rarity.Elusive },
  { thing: Thing.FirstEncounterWithYihu, base: Rarity.Elusive },
  { thing: Thing.TacitPartnership, base: Rarity.Elusive },
  { thing: Thing.LaterInTheStory, base: Rarity.Elusive },
  { thing: Thing.ThirdRatePainter, base: Rarity.Elusive },
  // the Jinzhou daily everyone ran, whose meme of a title no one thinks of as a quest's
  {
    thing: Thing.SaveTheWorldSaveTheCat,
    base: Rarity.Wuwillion,
    aliases: ["Save the Cat"],
  },
];
