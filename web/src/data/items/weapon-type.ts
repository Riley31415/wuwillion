import { Group } from "../group.js";
import { things } from "../model.js";

// a weapon's stars in the game, each owning its weapons; every weapon has its stars
// each weapon type, owning its weapons, their projections, the Resonators who use it and the materials that upgrade it
export const WeaponType = things(Group.WeaponType, {
  Broadblade: ["Broadblade"],
  Sword: ["Sword"],
  Pistols: ["Pistols"],
  Gauntlets: ["Gauntlets"],
  Rectifier: ["Rectifier"],
  OneStarWeapon: ["1★ weapon", [], "1 Star Weapon", "1-star weapon"],
  TwoStarWeapon: ["2★ weapon", [], "2 Star Weapon", "2-star weapon"],
  ThreeStarWeapon: ["3★ weapon", [], "3 Star Weapon", "3-star weapon"],
  FourStarWeapon: ["4★ weapon", [], "4 Star Weapon", "4-star weapon"],
  FiveStarWeapon: ["5★ weapon", [], "5 Star Weapon", "5-star weapon"],
  // a limited banner's 5★ weapon, made for its Resonator
  SignatureFiveStarWeapon: ["Signature 5★ weapon"],
  // in the standard weapon Convene's 5★ pool
  StandardFiveStarWeapon: ["Standard 5★ weapon"],
});
