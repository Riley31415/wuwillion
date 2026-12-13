import type { Answer } from "../answer.js";

/** a faction or organization a character belongs to or has left, one with two or more members among the answers:
 *  "of X", since some share a name with a region */
export enum Faction {
  TheBlackShores = "of the Black Shores",
  TheFractsidus = "of the Fractsidus",
  StartorchAcademy = "of Startorch Academy",
  SpacetrekCollective = "of the Spacetrek Collective",
  PioneerAssociation = "of the Pioneer Association",
  RoyaTribe = "of the Roya Tribe",
  OrderOfTheDeep = "of the Order of the Deep",
  TheMontelliFamily = "of the Montelli Family",
  TroupeOfFools = "of the Troupe of Fools",
  JinzhouCityHall = "of Jinzhou City Hall",
  MidnightRangers = "of the Midnight Rangers",
  HuaxuAcademy = "of Huaxu Academy",
  PublicSecurityBureau = "of the Public Security Bureau",
  MinistryOfWar = "of the Ministry of War",
  LolloLogistics = "of Lollo Logistics",
}

export const FACTIONS: Answer[] = [
  { name: Faction.TheBlackShores, tags: [] },
  { name: Faction.TheFractsidus, tags: [] },
  { name: Faction.StartorchAcademy, tags: [] },
  { name: Faction.SpacetrekCollective, tags: [] },
  { name: Faction.PioneerAssociation, tags: [] },
  { name: Faction.RoyaTribe, tags: [] },
  { name: Faction.OrderOfTheDeep, tags: [] },
  { name: Faction.TheMontelliFamily, tags: [] },
  { name: Faction.TroupeOfFools, tags: [] },
  { name: Faction.JinzhouCityHall, tags: [] },
  { name: Faction.MidnightRangers, tags: [] },
  { name: Faction.HuaxuAcademy, tags: [] },
  { name: Faction.PublicSecurityBureau, tags: [] },
  { name: Faction.MinistryOfWar, tags: [] },
  { name: Faction.LolloLogistics, tags: [] },
];
