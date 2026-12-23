import { Group } from "../group.js";
import { things } from "../model.js";

// what kind of item a thing is, each its parent
export const ItemType = things(Group.ItemType, {
  // what nature gives: a plant or fungus, a mineral or fossil, a creature caught whole, or a part of one
  Flower: ["Flower"],
  Ore: ["Ore"],
  Critter: ["Critter"],
  Animal: ["Animal"],
  // what it is for, as the game's bag sorts it: a Resonator's ascension takes boss drops and local plants, their Forte
  // (and a weapon) the enemy, forgery and weekly boss drops
  AscensionMaterial: ["Ascension Material"],
  SkillMaterial: ["Weapon and Skill Material"],
  ResonatorEXP: ["Resonator EXP Material"],
  WeaponEXP: ["Weapon EXP Material"],
  EchoDevelopment: ["Echo Development"],
  // what Synthesis brews potions from, by the game's kind, its recipes or the item's own text (a few Cooking
  // Ingredients and ores too)
  MedicinalMaterial: ["Medicinal Material"],
  // made for another recipe to take: Synthesis's fluids, Cooking's sauces
  ProcessedItem: ["Processed Item"],
  // what Cooking's recipes take, raw or processed
  Ingredient: ["Ingredient"],
});
