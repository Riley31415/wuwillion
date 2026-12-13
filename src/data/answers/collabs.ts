import type { Answer } from "../answer.js";
import { Rarity } from "../tiers.js";
import { Country } from "./countries.js";

/** the companies and IPs the game has collabed with */
export enum Collab {
  CyberpunkEdgerunners = "Cyberpunk: Edgerunners",
  Persona = "Persona",
  SonicTheHedgehog = "Sonic the Hedgehog",
  ResidentEvil = "Resident Evil",
  AngryBirds = "Angry Birds",
  Razer = "Razer",
  KFC = "KFC",
  MuseDash = "Muse Dash",
  Haikyu = "Haikyu!!",
  KaijuNo8 = "Kaiju No. 8",
  RedMagic = "RedMagic",
  Pragmata = "Pragmata",
  RidersRepublic = "Riders Republic",
  PizzaHut = "Pizza Hut",
  MOONDROP = "MOONDROP",
  Dominos = "Domino's",
  PIZZALA = "PIZZA-LA",
  SamsungGalaxy = "Samsung Galaxy",
  MUSINSA = "MUSINSA",
  LotteCinema = "Lotte Cinema",
  KeihanRailway = "Keihan Railway",
}

export const COLLABS: Answer[] = [
  // Partners, each checked against an announcement or news (Inven Global, Famitsu, 4Gamer, Razer, pocketgamer.biz).
  { name: Collab.CyberpunkEdgerunners, base: Rarity.Common, tags: [], aliases: ["Cyberpunk", "Edgerunners"] },
  { name: Collab.Persona, base: Rarity.Common, tags: [], aliases: ["Persona 5", "Persona 3"] },
  { name: Collab.SonicTheHedgehog, base: Rarity.Common, tags: [], aliases: ["Sonic"] },
  { name: Collab.ResidentEvil, base: Rarity.Common, tags: [] },
  { name: Collab.AngryBirds, base: Rarity.Common, tags: [] },

  { name: Collab.Razer, base: Rarity.Rare, tags: [] },
  { name: Collab.KFC, base: Rarity.Uncommon, tags: [[Country.Cn]], aliases: ["Kentucky Fried Chicken"] },
  { name: Collab.MuseDash, base: Rarity.Rare, tags: [] },
  { name: Collab.Haikyu, base: Rarity.Rare, tags: [], aliases: ["Haikyuu"] },
  { name: Collab.KaijuNo8, base: Rarity.Rare, tags: [] },

  { name: Collab.RedMagic, base: Rarity.Rare, tags: [[Country.Cn]] },
  { name: Collab.Pragmata, base: Rarity.Rare, tags: [] },
  { name: Collab.RidersRepublic, base: Rarity.Rare, tags: [] },
  { name: Collab.PizzaHut, base: Rarity.Uncommon, tags: [[Country.Jp]] },
  { name: Collab.MOONDROP, base: Rarity.Rare, tags: [[Country.Cn], [Country.Jp]] },

  { name: Collab.Dominos, base: Rarity.Legendary, tags: [[Country.Kr]] },
  { name: Collab.PIZZALA, base: Rarity.Legendary, tags: [[Country.Jp]] },
  { name: Collab.SamsungGalaxy, base: Rarity.Legendary, tags: [[Country.Kr]], aliases: ["Samsung"] },
  { name: Collab.MUSINSA, base: Rarity.Legendary, tags: [[Country.Kr]] },

  { name: Collab.LotteCinema, base: Rarity.Legendary, tags: [[Country.Kr]], aliases: ["Lotte"] },

  { name: Collab.KeihanRailway, base: Rarity.Wuwillion, tags: [[Country.Jp]], aliases: ["Keihan", "Eizan Railway"] },
];
