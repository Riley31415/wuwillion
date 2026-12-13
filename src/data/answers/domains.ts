import type { Answer } from "../answer.js";
import { Rarity } from "../tiers.js";
import { Cost } from "./costs.js";
import { Version } from "./version-numbers.js";

/** the Simulation Challenge grounds, a domain of no other family */
export enum Domain {
  GladiatorsPortrait = "Gladiator's Portrait",
  SparringGround = "Sparring Ground",
  B1NGO = "B.1.N.G.O.",
}

export const DOMAINS: Answer[] = [
  // the region-named Simulation Challenge grounds beside Jinzhou's (instancedungeonentrance 4042-4044): no Subregion or
  // MapRegion, which would make them regions
  {
    name: Domain.GladiatorsPortrait,
    base: Rarity.Legendary,
    note: "Rinascita's Simulation Challenge ground, 40 Waveplates",
    tags: [[Cost.Waveplates], [Version.V2_0]],
  },
  {
    name: Domain.SparringGround,
    base: Rarity.Legendary,
    note: "Xuanfang Hold's Simulation Challenge ground, 40 Waveplates",
    tags: [[Cost.Waveplates], [Version.V3_5]],
  },
  {
    name: Domain.B1NGO,
    base: Rarity.Legendary,
    note: "Startorch Academy's Simulation ground, named for its robot",
    tags: [[Cost.Waveplates], [Version.V3_0]],
    aliases: ["BINGO"],
  },
];
