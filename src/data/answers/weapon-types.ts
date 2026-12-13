import type { Answer } from "../answer.js";

export enum WeaponType {
  Broadblade = "Broadblade",
  Sword = "Sword",
  Pistols = "Pistols",
  Gauntlets = "Gauntlets",
  Rectifier = "Rectifier",
}

export const WEAPON_TYPES: Answer[] = [
  { name: WeaponType.Broadblade, tags: [] },
  { name: WeaponType.Sword, tags: [] },
  { name: WeaponType.Pistols, tags: [] },
  { name: WeaponType.Gauntlets, tags: [] },
  { name: WeaponType.Rectifier, tags: [] },
];
