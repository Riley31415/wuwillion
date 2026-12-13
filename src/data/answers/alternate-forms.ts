import type { Answer } from "../answer.js";
import { Rarity } from "../tiers.js";
import { Model } from "./models.js";
import { Resonator } from "./resonators.js";

/** a form a Resonator's body or model visibly takes */
export enum AlternateForm {
  Fleurdelys = "Fleurdelys",
  AemeathMech = "Aemeath's Mech",
  MoonFox = "Moon Fox",
  StridingLion = "Striding Lion",
  BlossomMode = "Blossom Mode",
  Incarnation = "Incarnation",
  DemonHypostasis = "Demon Hypostasis",
  AntleredSigrika = "Antlered Sigrika",
}

// a form, even a small one (a mode, stance, weapon or summon is not), each a tier rarer than its Resonator; a
// being of its own is a companion (companions.ts)
export const ALTERNATE_FORMS: Answer[] = [
  {
    name: AlternateForm.Fleurdelys, base: Rarity.Uncommon, tags: [[Resonator.Cartethyia], [Model.FemaleZ, Rarity.Rare]],
  },
  {
    name: AlternateForm.AemeathMech, base: Rarity.Uncommon,
    tags: [[Resonator.Aemeath], [Model.FemaleZ2, Rarity.Uncommon]],
    aliases: ["Aemeath Mech", "Mech"],
  },
  { name: AlternateForm.MoonFox, base: Rarity.Uncommon, note: "a fox", tags: [[Resonator.Hsin]] },
  { name: AlternateForm.StridingLion, base: Rarity.Rare, note: "a lion's head", tags: [[Resonator.Lingyang]] },
  { name: AlternateForm.BlossomMode, base: Rarity.Rare, note: "vines and flowers", tags: [[Resonator.Camellya]] },
  { name: AlternateForm.Incarnation, base: Rarity.Legendary, note: "dragon horns", tags: [[Resonator.Jinhsi]] },
  { name: AlternateForm.DemonHypostasis, base: Rarity.Legendary, note: "wings", tags: [[Resonator.Galbrena]] },
  {
    name: AlternateForm.AntleredSigrika, base: Rarity.Wuwillion, note: "antlers and a mask",
    tags: [[Resonator.Sigrika]],
    aliases: ["Antlers", "Antlers and Mask"],
  },
];
