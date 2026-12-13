import type { Answer } from "../answer.js";
import { Rarity } from "../tiers.js";

/** the weapon projections, a weapon's look over another */
export enum WeaponProjection {
  ProjectionPeachBlossom = "Projection: Peach Blossom",
  ProjectionBladeOfAThousandArts = "Projection: Blade of a Thousand Arts",
  ProjectionSomnoireAnchor = "Projection: Somnoire Anchor",
  ProjectionOceansGift = "Projection: Ocean's Gift",
  ProjectionFormlessSword = "Projection: Formless Sword",
  ProjectionFormlessBroadblade = "Projection: Formless Broadblade",
  ProjectionFormlessGauntlets = "Projection: Formless Gauntlets",
  ProjectionFormlessPistol = "Projection: Formless Pistol",
  ProjectionFormlessRectifier = "Projection: Formless Rectifier",
}

// the weapon projections (encore.moe's item data)
export const WEAPON_PROJECTIONS: Answer[] = [
  { name: WeaponProjection.ProjectionPeachBlossom, base: Rarity.Rare, tags: [] },
  { name: WeaponProjection.ProjectionBladeOfAThousandArts, base: Rarity.Legendary, tags: [] },
  { name: WeaponProjection.ProjectionSomnoireAnchor, base: Rarity.Legendary, tags: [] },
  { name: WeaponProjection.ProjectionOceansGift, base: Rarity.Legendary, tags: [] },
  { name: WeaponProjection.ProjectionFormlessSword, base: Rarity.Legendary, tags: [] },
  { name: WeaponProjection.ProjectionFormlessBroadblade, base: Rarity.Legendary, tags: [] },
  { name: WeaponProjection.ProjectionFormlessGauntlets, base: Rarity.Legendary, tags: [] },
  { name: WeaponProjection.ProjectionFormlessPistol, base: Rarity.Legendary, tags: [] },
  { name: WeaponProjection.ProjectionFormlessRectifier, base: Rarity.Legendary, tags: [] },
];
