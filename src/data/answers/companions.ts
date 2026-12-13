import type { Answer } from "../answer.js";
import { Rarity } from "../tiers.js";
import { Resonator } from "./resonators.js";

/** the beings a kit names that act on their own */
export enum Companion {
  Youtan = "You'tan",
  Cloudy = "Cloudy",
  Cosmos = "Cosmos",
  Zapstring = "Zapstring",
  Pero = "Pero",
  EnsembleSylph = "Ensemble Sylph",
  Dreamweaver = "Dreamweaver",
  IvoryHerald = "Ivory Herald",
  InklitSpirit = "Inklit Spirit",
  ChimeiWangliang = "Chimei Wangliang",
  XuanfangMechanism = "Xuanfang Mechanism",
  Dreambind = "Dreambind",
  HoverCannon = "Hover Cannon",
  Phantom = "Phantom",
  DimStarButterfly = "Dim Star Butterfly",
  Squeakie = "Squeakie",
  Hecate = "Hecate",
}

// a being the kit names that acts on its own (encore.moe's kit text): a form of the Resonator (Aemeath's Mech,
// Hsin's Moon Fox), a field, projectile or object is not one; Hecate is an echo too (overlords.ts)
const companion = (name: Companion, base: Rarity, owner: Resonator, aliases?: string[]): Answer => ({
  name, base, tags: [[owner]], ...(aliases ? { aliases } : {}),
});

export const COMPANIONS: Answer[] = [
  companion(Companion.Youtan, Rarity.Common, Resonator.Baizhi),
  companion(Companion.Cloudy, Rarity.Common, Resonator.Encore),
  companion(Companion.Cosmos, Rarity.Common, Resonator.Encore),
  companion(Companion.Zapstring, Rarity.Common, Resonator.Yinlin),
  companion(Companion.Pero, Rarity.Uncommon, Resonator.Roccia),
  companion(Companion.EnsembleSylph, Rarity.Rare, Resonator.Ciaccona, ["Ensemble Sylphs", "Sylph"]),
  companion(Companion.Dreamweaver, Rarity.Legendary, Resonator.Cantarella, ["Dreamweavers"]),
  companion(Companion.IvoryHerald, Rarity.Legendary, Resonator.Zhezhi),
  companion(Companion.InklitSpirit, Rarity.Legendary, Resonator.Zhezhi, ["Inklit Spirits"]),
  companion(Companion.ChimeiWangliang, Rarity.Legendary, Resonator.Jingran),
  companion(Companion.XuanfangMechanism, Rarity.Legendary, Resonator.Hsin,
    ["Xuanfang Mechanisms", "Colossal Xuanfang Mechanism"]),
  companion(Companion.Dreambind, Rarity.Legendary, Resonator.Lily),
  companion(Companion.HoverCannon, Rarity.Legendary, Resonator.Mornye, ["Hover Cannons"]),
  companion(Companion.Phantom, Rarity.Legendary, Resonator.Calcharo, ["Phantoms"]),
  companion(Companion.DimStarButterfly, Rarity.Legendary, Resonator.Shorekeeper, ["Dim Star Butterflies"]),
  // a 4★ few play, but her Liberation throws a giant one and it has its own plushie
  companion(Companion.Squeakie, Rarity.Wuwillion, Resonator.Lumi),
  // an echo too (overlords.ts)
  companion(Companion.Hecate, Rarity.Common, Resonator.Phrolova),
];
