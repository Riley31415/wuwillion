import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

export const COLLABORATIONS: Entry[] = [
  // Partners, each checked against an announcement or news (Inven Global, Famitsu, 4Gamer, Razer, pocketgamer.biz),
  // a note names the one country it ran in; one in the game or sold worldwide has none
  {
    thing: Thing.CyberpunkEdgerunners,
    base: Rarity.Common,
    aliases: ["Cyberpunk 2077", "CD Projekt Red", "CDPR", "Cyberpunk", "Edgerunners"],
  },
  {
    thing: Thing.Persona, base: Rarity.Common, aliases: ["Persona 5 Royal", "P5R", "Persona 3 Reload", "P3R",
      "Persona 5", "Persona 3"],
    members: [[Thing.MakotoYuki], [Thing.Joker], [Thing.Aigis], [Thing.Mona], [Thing.QUEEN], [Thing.VIOLET]],
  },
  {
    thing: Thing.SonicTheHedgehog, base: Rarity.Common, aliases: ["Sonic"],
    members: [[Thing.SonicTheHedgehogBikeCosmetic], [Thing.Shadow]],
  },
  {
    thing: Thing.ResidentEvil, base: Rarity.Common,
    members: [[Thing.ResidentEvilBikeCosmetic]],
  },
  {
    thing: Thing.AngryBirds, base: Rarity.Common,
    members: [[Thing.AngryBirdsBikeCosmetic]],
  },

  { thing: Thing.Razer, base: Rarity.Rare },
  {
    thing: Thing.KFC,
    base: Rarity.Uncommon, note: "CN only", aliases: ["Kentucky Fried Chicken"],
    members: [[Thing.WutherAsOne]],
  },
  { thing: Thing.MuseDash, base: Rarity.Rare },
  {
    thing: Thing.Haikyu, base: Rarity.Rare, aliases: ["Haikyuu"],
    members: [[Thing.HinataShoyo], [Thing.KageyamaTobio]],
  },
  {
    thing: Thing.KaijuNo8, base: Rarity.Rare,
    members: [[Thing.SoshiroHoshina], [Thing.KaijuNo8BikeCosmetic]],
  },

  { thing: Thing.RedMagic, base: Rarity.Rare, note: "CN only" },
  {
    thing: Thing.Pragmata, base: Rarity.Rare,
    members: [[Thing.PragmataBikeCosmetic]],
  },
  {
    thing: Thing.RidersRepublic, base: Rarity.Rare,
    members: [[Thing.RidersRepublicBikeCosmetic]],
  },
  { thing: Thing.PizzaHut, base: Rarity.Uncommon, note: "JP only" },
  {
    thing: Thing.Lawson,
    base: Rarity.Rare, note: "JP only",
    members: [[Thing.AFleetingEncounter]],
  },
  { thing: Thing.MOONDROP, base: Rarity.Rare, note: "CN and JP only" },

  { thing: Thing.Dominos, base: Rarity.Legendary, note: "KR only" },
  { thing: Thing.PIZZALA, base: Rarity.Legendary, note: "JP only" },
  { thing: Thing.SamsungGalaxy, base: Rarity.Legendary, note: "KR only", aliases: ["Samsung"] },
  { thing: Thing.MUSINSA, base: Rarity.Legendary, note: "KR only" },

  { thing: Thing.LotteCinema, base: Rarity.Legendary, note: "KR only", aliases: ["Lotte"] },

  {
    thing: Thing.KeihanRailway,
    base: Rarity.Wuwillion, note: "JP only", aliases: ["Keihan", "Eizan Railway"],
  },
  // the 3.5 special program's (Inven Global), and China's tea shops (game8)
  {
    thing: Thing.EscapeFromDuckovCollaboration,
    name: "Escape from Duckov",
    base: Rarity.Legendary,
    aliases: ["Duckov"],
  },
  { thing: Thing.HeyDolls, base: Rarity.Legendary, note: "mini-figures of Echoes" },
  { thing: Thing.CoCo, base: Rarity.Legendary, note: "China", aliases: ["CoCo Fresh Tea"] },
  { thing: Thing.NaixueTea, base: Rarity.Legendary, note: "China", aliases: ["Nayuki"] },
  { thing: Thing.MarchMonster, base: Rarity.Legendary },
];
