import type { Answer } from "../answer.js";
import { Rarity } from "../tiers.js";

/** where a place is, in the same nations: a place within one (a city, an area of its map) is tagged with it */
export enum MapRegion {
  Huanglong = "Huanglong",
  Mengzhou = "Mengzhou",
  TheBlackShores = "the Black Shores",
  Rinascita = "Rinascita",
  Septimont = "Septimont",
  LahaiRoi = "Lahai-Roi",
  Ashinohara = "Ashinohara",
  NightCity = "Night City",
  TheNewFederation = "the New Federation",
}

export const MAP_REGIONS: Answer[] = [
  { name: MapRegion.Huanglong, base: Rarity.Common, tags: [] },
  { name: MapRegion.Mengzhou, base: Rarity.Common, tags: [] },
  { name: MapRegion.TheBlackShores, base: Rarity.Common, tags: [] },
  { name: MapRegion.Rinascita, base: Rarity.Common, tags: [] },
  { name: MapRegion.Septimont, base: Rarity.Common, tags: [] },
  { name: MapRegion.LahaiRoi, base: Rarity.Common, tags: [] },
  { name: MapRegion.Ashinohara, base: Rarity.Rare, tags: [] },
  { name: MapRegion.NightCity, base: Rarity.Uncommon, note: "Cyberpunk: Edgerunners", tags: [] },
  { name: MapRegion.TheNewFederation, base: Rarity.Rare, tags: [] },
];
