import type { Answer } from "../answer.js";

/** what a weapon is: its own rarity in the game, and where it comes from; every weapon has its stars */
export enum WeaponTag {
  OneStar = "1★",
  TwoStar = "2★",
  ThreeStar = "3★",
  FourStar = "4★",
  FiveStar = "5★",
  Signature = "Signature",
  Standard = "Standard",
  /** a Pioneer Podcast weapon chest pick: 1.0's Golden Eternal series and 2.6's Hunter's Growl */
  BattlePass = "Battle Pass",
}

export const WEAPON_TAGS: Answer[] = [
  { name: WeaponTag.OneStar, tags: [] },
  { name: WeaponTag.TwoStar, tags: [] },
  { name: WeaponTag.ThreeStar, tags: [] },
  { name: WeaponTag.FourStar, tags: [] },
  { name: WeaponTag.FiveStar, tags: [] },
  { name: WeaponTag.Signature, tags: [] },
  { name: WeaponTag.Standard, tags: [] },
  { name: WeaponTag.BattlePass, tags: [] },
];
