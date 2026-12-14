import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

export const MINIGAMES: Entry[] = [
  {
    thing: Thing.TreasureSpot,
    base: Rarity.Rare,
    members: [[Thing.Rinascita], [Thing.Septimont], [Thing.Mengzhou], [Thing.LahaiRoi]],
    aliases: ["Treasure Spots"],
  },
  {
    thing: Thing.MotorbikeRacing,
    base: Rarity.Rare,
    members: [[Thing.LahaiRoi]],
    aliases: ["Motorbike Race", "Motorbike Races"],
  },

  {
    thing: Thing.OverflowingPalette,
    base: Rarity.Legendary,
    members: [[Thing.Rinascita], [Thing.Mengzhou]],
    aliases: ["Overflowing Palettes"],
  },
  {
    thing: Thing.VoidStormZone,
    base: Rarity.Legendary,
    members: [[Thing.LahaiRoi]],
    aliases: ["Void Storm", "Void Storm Zones"],
  },
  {
    thing: Thing.DreamPatrol,
    base: Rarity.Legendary,
    members: [[Thing.Rinascita], [Thing.Mengzhou]],
    aliases: ["Dream Patrols"],
  },
  {
    thing: Thing.TheThreeFratellisChallenge,
    base: Rarity.Legendary,
    members: [[Thing.Rinascita]],
    aliases: ["Three Fratellis' Challenge", "Three Fratellis Challenge", "Three Fratellis"],
  },
  {
    thing: Thing.MechascoutTransition,
    base: Rarity.Legendary,
    members: [[Thing.LahaiRoi]],
    aliases: ["Mechascout"],
  },
];
