import { Group } from "../group.js";
import { things } from "../model.js";
import { Currency } from "./currency.js";
import { Version } from "./version.js";

// what kind of item a thing is, each its parent: a flower (any plant), an ore (a mineral or fossil) or a critter is
// picked up or caught in the open world, as an animal part is; how one is made is a kind too
export const ItemType = things(Group.ItemType, {
  // what the store sells for money names it, a bundle or a paid cosmetic: it is no in-game currency
  RealMoney: ["Real Money", [], "Dollars", "USD", "Cash", "Euro", "Yen", "Yuan"],
  EnemyDrop: ["Enemy Drop"],
  BossDrop: ["Boss Drop"],
  WeeklyBossDrop: ["Weekly Boss Material"],
  Flower: ["Flower"],
  Ore: ["Ore"],
  Critter: ["Critter"],
  Animal: ["Animal"],
  ForgeryDrop: ["Forgery Drop"],
  EchoDevelopment: ["Echo Development"],
  // what Cooking's recipes take, raw or processed: food.ts's, and the materials Synthesis takes too
  Ingredient: ["Ingredient"],
  // made at a Synthesis station
  Synthesizable: ["Synthesizable"],
  // forged at a Forge, the 4★ weapons from a mold and the Guardian ones from ore alone
  Forgeable: ["Forgeable"],
  // each Resonator's own, sold for Afterglow Coral
  Waveband: ["Waveband", [[Currency.AfterglowCoral, undefined,
    "360 Afterglow Coral for a featured 5★'s, 270 for a standard 5★'s"], Currency.IllusiveCoral, Version.V1_0],
    "Sequence Node", "Sequence",
    "Resonance Chain", "Chains", "At Dream's Edge - Waveband", "Verina's Waveband", "Encore's Waveband",
    "Calcharo's Waveband", "Lingyang's Waveband", "Jianxin's Waveband", "Yangyang's Waveband", "Baizhi's Waveband",
    "Jiyan's Waveband", "Yinlin's Waveband", "Chixia's Waveband", "Aalto's Waveband", "Jinhsi's Waveband",
    "Changli's Waveband", "Taoqi's Waveband", "Mortefi's Waveband", "Xiangli Yao's Waveband", "Zhezhi's Waveband",
    "Danjin's Waveband", "Yuanwu's Waveband", "The Shorekeeper's Waveband", "Sanhua's Waveband", "Camellya's Waveband",
    "Carlotta's Waveband", "Roccia's Waveband", "Phoebe's Waveband", "Brant's Waveband", "Cantarella's Waveband",
    "Zani's Waveband", "Ciaccona's Waveband", "Cartethyia's Waveband", "Lupa's Waveband", "Lumi's Waveband",
    "Phrolova's Waveband", "Lucy's Waveband", "Rebecca's Waveband", "Anna's Waveband", "Lucielle's Waveband"],
});
