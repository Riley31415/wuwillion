import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

export const DOMAINS: Entry[] = [
  // the region-named Simulation Challenge grounds beside Jinzhou's (instancedungeonentrance 4042-4044): no Subregion or
  // MapRegion, which would make them regions
  {
    thing: Thing.GladiatorsPortrait,
    base: Rarity.Elusive,
    note: "Rinascita's Simulation Challenge ground, 40 Waveplates",
  },
  {
    thing: Thing.SparringGround,
    base: Rarity.Elusive,
    note: "Xuanfang Hold's Simulation Challenge ground, 40 Waveplates",
  },
  {
    thing: Thing.B1NGO,
    base: Rarity.Elusive,
    note: "Startorch Academy's Simulation ground, named for its robot",
    aliases: ["BINGO"],
  },
];
