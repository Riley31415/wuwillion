import { Group } from "../group.js";
import { rarity, things } from "../model.js";
import { Rarity } from "../tiers.js";
import { Currency } from "./currency.js";
import { Version } from "./version.js";

export const MapRegion = things(Group.MapRegion, {
  // a region owns its places, quests and people; last its Resonators, from there or living there, a note saying
  // which where the two differ
  Huanglong: ["Huanglong", [Currency.WoodTexturedShard, Version.V1_0]],
  Mengzhou: ["Mengzhou", [Version.V2_4]],
  TheBlackShores: ["the Black Shores", [Version.V1_0]],
  Rinascita: ["Rinascita", [Currency.Monnaie, Version.V2_0]],
  Septimont: ["Septimont", [Version.V2_4]],
  LahaiRoi: ["Lahai-Roi", [Currency.Module, Version.V2_7]],
  TheNewFederation: ["the New Federation", [Currency.OldBottleCap, Version.V4_0], "New Fed"],
  ...rarity(Rarity.Uncommon, {
    NightCity: ["Night City", [Version.V3_4], "NC", { note: "Cyberpunk: Edgerunners" }],
  }),
  ...rarity(Rarity.Rare, {
    Ashinohara: ["Ashinohara", [Version.V2_8], { note: "Honami City's nation, where Hiyuki and Chisa are from" }],
  }),
});
