import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

// the weapon projections (encore.moe's item data), each of its weapon type (the 3.8 weaponskin's model)
export const WEAPON_PROJECTIONS: Entry[] = [
  { thing: Thing.ProjectionPeachBlossom, base: Rarity.Rare },
  { thing: Thing.ProjectionBladeOfAThousandArts, base: Rarity.Elusive },
  { thing: Thing.ProjectionSomnoireAnchor, base: Rarity.Elusive },
  { thing: Thing.ProjectionOceansGift, base: Rarity.Elusive },
  { thing: Thing.ProjectionFormlessSword, base: Rarity.Elusive },
  { thing: Thing.ProjectionFormlessBroadblade, base: Rarity.Elusive },
  { thing: Thing.ProjectionFormlessGauntlets, base: Rarity.Elusive },
  { thing: Thing.ProjectionFormlessPistol, base: Rarity.Elusive },
  { thing: Thing.ProjectionFormlessRectifier, base: Rarity.Elusive },
];
