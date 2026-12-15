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
    base: Rarity.Elusive,
    aliases: ["Overflowing Palettes"],
  },
  {
    thing: Thing.VoidStormZone,
    base: Rarity.Elusive,
    aliases: ["Void Storm", "Void Storm Zones"],
  },
  {
    thing: Thing.DreamPatrol,
    base: Rarity.Elusive,
    aliases: ["Dream Patrols"],
  },
  {
    thing: Thing.TheThreeFratellisChallenge,
    base: Rarity.Elusive,
    aliases: ["Three Fratellis' Challenge", "Three Fratellis Challenge", "Three Fratellis"],
  },
  {
    thing: Thing.MechascoutTransition,
    base: Rarity.Elusive,
    aliases: ["Mechascout"],
  },
  // the wiki's Exploration page: each region's challenges
  { thing: Thing.EchoChallenge, base: Rarity.Rare },
  { thing: Thing.SquarefieldSparring, base: Rarity.Rare },
  { thing: Thing.BoatRacing, base: Rarity.Rare },
  { thing: Thing.AceWings, base: Rarity.Elusive },
  { thing: Thing.FlashDodge, base: Rarity.Elusive },
  { thing: Thing.SuperCloudRideChallenge, base: Rarity.Elusive },
  { thing: Thing.YhoransTacticalTrial, base: Rarity.Elusive },
  { thing: Thing.AetherfinChallenge, base: Rarity.Elusive },
  { thing: Thing.DreamsOfCindertide, base: Rarity.Elusive },
  { thing: Thing.TurbulentSurge, base: Rarity.Elusive },
  { thing: Thing.HerosSlash, base: Rarity.Elusive },
  { thing: Thing.RouteConstructorRacingChallenge, base: Rarity.Elusive },
  { thing: Thing.ThreatElimination, base: Rarity.Elusive },
  { thing: Thing.TrainingDummy, base: Rarity.Elusive },
];
