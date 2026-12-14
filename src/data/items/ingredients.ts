import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

export const INGREDIENTS: Entry[] = [
  // Cooking's processed ingredients, off the 3.8 datamine (cookprocessed), names from its English text
  { thing: Thing.HotpotBroth, base: Rarity.Legendary, aliases: ["Hot Pot Broth", "Hot Pot Base"] },
  { thing: Thing.Bouillon, base: Rarity.Legendary },
  { thing: Thing.MasterStock, base: Rarity.Legendary },
  { thing: Thing.SweetAndSourSauce, base: Rarity.Legendary, aliases: ["Sweet and Sour Sauce"] },
  { thing: Thing.Tofu, base: Rarity.Wuwillion },
];
