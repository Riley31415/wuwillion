import type { Answer } from "../answer.js";
import { Rarity } from "../tiers.js";
import { MapRegion } from "./map-regions.js";

/** the daily quests */
export enum DailyQuest {
  StandUpMaster = "Stand-up Master",
  MountainHunter = "Mountain Hunter",
  MargheritasDailySpecial = "Margherita's Daily Special",
  AceSalesman = "Ace Salesman",
  HerbExpeditioner = "Herb Expeditioner",
  InTheNameOfChivalry = "In the Name of Chivalry",
  ScienceGoneMad = "Science Gone Mad",
  ShortDaysShorterNights = "Short Days, Shorter Nights",
  FirstEncounterWithYihu = "First Encounter with Yi'hu",
  TacitPartnership = "Tacit Partnership",
  LaterInTheStory = "Later in the Story",
  ThirdRatePainter = "Third-Rate Painter",
  SaveTheWorldSaveTheCat = "Save the World? Save the Cat!",
}

export const DAILY_QUESTS: Answer[] = [
  // daily quests, by their quest-log titles (wuwa.aza.gg's quest list, senseos.gg's story order)
  { name: DailyQuest.StandUpMaster, base: Rarity.Rare, tags: [[MapRegion.Huanglong]], aliases: ["Crosstalk"] },
  { name: DailyQuest.MountainHunter, base: Rarity.Rare, tags: [[MapRegion.Huanglong]] },
  {
    name: DailyQuest.MargheritasDailySpecial,
    base: Rarity.Rare,
    tags: [[MapRegion.Rinascita]],
    aliases: ["Margheritas Daily Special"],
  },
  { name: DailyQuest.AceSalesman, base: Rarity.Legendary, tags: [[MapRegion.Huanglong]] },
  { name: DailyQuest.HerbExpeditioner, base: Rarity.Legendary, tags: [[MapRegion.Huanglong]] },
  { name: DailyQuest.InTheNameOfChivalry, base: Rarity.Legendary, tags: [[MapRegion.Huanglong]] },
  { name: DailyQuest.ScienceGoneMad, base: Rarity.Legendary, tags: [[MapRegion.Huanglong]] },
  { name: DailyQuest.ShortDaysShorterNights, base: Rarity.Legendary, tags: [] },
  { name: DailyQuest.FirstEncounterWithYihu, base: Rarity.Legendary, tags: [[MapRegion.Huanglong]] },
  { name: DailyQuest.TacitPartnership, base: Rarity.Legendary, tags: [[MapRegion.Huanglong]] },
  { name: DailyQuest.LaterInTheStory, base: Rarity.Legendary, tags: [[MapRegion.Huanglong]] },
  { name: DailyQuest.ThirdRatePainter, base: Rarity.Legendary, tags: [[MapRegion.Huanglong]] },
  // the Jinzhou daily everyone ran, whose meme of a title no one thinks of as a quest's
  {
    name: DailyQuest.SaveTheWorldSaveTheCat,
    base: Rarity.Wuwillion,
    tags: [[MapRegion.Huanglong]],
    aliases: ["Save the Cat"],
  },
];
