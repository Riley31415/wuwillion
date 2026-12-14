import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

// the weapon projections (encore.moe's item data), each of its weapon type (the 3.8 weaponskin's model)
export const WEAPON_PROJECTIONS: Entry[] = [
  { thing: Thing.ProjectionPeachBlossom, base: Rarity.Rare },
  { thing: Thing.ProjectionBladeOfAThousandArts, base: Rarity.Legendary },
  { thing: Thing.ProjectionSomnoireAnchor, base: Rarity.Legendary },
  { thing: Thing.ProjectionOceansGift, base: Rarity.Legendary },
  { thing: Thing.ProjectionFormlessSword, base: Rarity.Legendary },
  { thing: Thing.ProjectionFormlessBroadblade, base: Rarity.Legendary },
  { thing: Thing.ProjectionFormlessGauntlets, base: Rarity.Legendary },
  { thing: Thing.ProjectionFormlessPistol, base: Rarity.Legendary },
  { thing: Thing.ProjectionFormlessRectifier, base: Rarity.Legendary },
];
