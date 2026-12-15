import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

export const MINIGAMES: Entry[] = [
  {
    thing: Thing.TreasureSpot,
    base: Rarity.Rare,
    aliases: ["Treasure Spots"],
  },
  {
    thing: Thing.MotorbikeRacing,
    base: Rarity.Rare,
    aliases: ["Motorbike Race", "Motorbike Races"],
  },

  {
    thing: Thing.OverflowingPalette,
    base: Rarity.Legendary,
    aliases: ["Overflowing Palettes"],
  },
  {
    thing: Thing.VoidStormZone,
    base: Rarity.Legendary,
    aliases: ["Void Storm", "Void Storm Zones"],
  },
  {
    thing: Thing.DreamPatrol,
    base: Rarity.Legendary,
    aliases: ["Dream Patrols"],
  },
  {
    thing: Thing.TheThreeFratellisChallenge,
    base: Rarity.Legendary,
    aliases: ["Three Fratellis' Challenge", "Three Fratellis Challenge", "Three Fratellis"],
  },
  {
    thing: Thing.MechascoutTransition,
    base: Rarity.Legendary,
    aliases: ["Mechascout"],
  },
  // the wiki's Exploration page: each region's challenges
  { thing: Thing.EchoChallenge, base: Rarity.Rare },
  { thing: Thing.SquarefieldSparring, base: Rarity.Rare },
  { thing: Thing.BoatRacing, base: Rarity.Rare },
  { thing: Thing.AceWings, base: Rarity.Legendary },
  { thing: Thing.FlashDodge, base: Rarity.Legendary },
  { thing: Thing.SuperCloudRideChallenge, base: Rarity.Legendary },
  { thing: Thing.YhoransTacticalTrial, base: Rarity.Legendary },
  { thing: Thing.AetherfinChallenge, base: Rarity.Legendary },
  { thing: Thing.DreamsOfCindertide, base: Rarity.Legendary },
  { thing: Thing.TurbulentSurge, base: Rarity.Legendary },
  { thing: Thing.HerosSlash, base: Rarity.Legendary },
  { thing: Thing.RouteConstructorRacingChallenge, base: Rarity.Legendary },
  { thing: Thing.ThreatElimination, base: Rarity.Legendary },
  { thing: Thing.TrainingDummy, base: Rarity.Legendary },
];
