import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

export const INGREDIENTS: Entry[] = [
  // Cooking's processed ingredients, off the 3.8 datamine (cookprocessed), names from its English text
  { thing: Thing.HotpotBroth, base: Rarity.Legendary, aliases: ["Hot Pot Broth", "Hot Pot Base"] },
  { thing: Thing.Bouillon, base: Rarity.Legendary, aliases: ["Clear Soup"] },
  { thing: Thing.MasterStock, base: Rarity.Legendary, aliases: ["Braising Sauce"] },
  { thing: Thing.SweetAndSourSauce, base: Rarity.Legendary, aliases: ["Sweet and Sour Sauce"] },
  { thing: Thing.Tofu, base: Rarity.Wuwillion },
  // the raw ingredients a recipe takes (the wiki's Cooking Ingredient page)
  { thing: Thing.RawMeat, base: Rarity.Rare },
  { thing: Thing.Rice, base: Rarity.Rare },
  { thing: Thing.Flour, base: Rarity.Rare },
  { thing: Thing.BirdEgg, base: Rarity.Rare },
  { thing: Thing.FowlMeat, base: Rarity.Rare },
  { thing: Thing.Fish, base: Rarity.Rare },
  { thing: Thing.Milk, base: Rarity.Rare },
  { thing: Thing.Sugar, base: Rarity.Rare },
  { thing: Thing.Salt, base: Rarity.Rare },
  { thing: Thing.Chili, base: Rarity.Rare },
  { thing: Thing.CookingOil, base: Rarity.Rare },
  { thing: Thing.Tea, base: Rarity.Rare },
];
