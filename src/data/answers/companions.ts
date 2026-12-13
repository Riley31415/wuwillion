import type { Answer } from "../answer.js";
import { Misc, Rarity, Resonator } from "../tags.js";

// a being the kit names that acts on its own (encore.moe's kit text): a form of the Resonator (Aemeath's Mech,
// Hsin's Moon Fox), a field, projectile or object is not one; Hecate is an echo in overlords.ts, tagged there
const companion = (name: string, rarity: Rarity, owner: Resonator, aliases?: string[]): Answer => ({
  name, tags: [[Misc.Companion, rarity], [owner, rarity]], ...(aliases ? { aliases } : {}),
});

export const COMPANIONS: Answer[] = [
  companion("You'tan", Rarity.Common, Resonator.Baizhi),
  companion("Cloudy", Rarity.Common, Resonator.Encore),
  companion("Cosmos", Rarity.Common, Resonator.Encore),
  companion("Zapstring", Rarity.Common, Resonator.Yinlin),
  companion("Pero", Rarity.Uncommon, Resonator.Roccia),
  companion("Ensemble Sylph", Rarity.Rare, Resonator.Ciaccona, ["Ensemble Sylphs", "Sylph"]),
  companion("Dreamweaver", Rarity.Epic, Resonator.Cantarella, ["Dreamweavers"]),
  companion("Ivory Herald", Rarity.Epic, Resonator.Zhezhi),
  companion("Inklit Spirit", Rarity.Legendary, Resonator.Zhezhi, ["Inklit Spirits"]),
  companion("Chimei Wangliang", Rarity.Legendary, Resonator.Jingran),
  companion("Xuanfang Mechanism", Rarity.Legendary, Resonator.Hsin,
    ["Xuanfang Mechanisms", "Colossal Xuanfang Mechanism"]),
  companion("Dreambind", Rarity.Legendary, Resonator.Lily),
  companion("Hover Cannon", Rarity.Legendary, Resonator.Mornye, ["Hover Cannons"]),
  companion("Phantom", Rarity.Legendary, Resonator.Calcharo, ["Phantoms"]),
  companion("Dim Star Butterfly", Rarity.Legendary, Resonator.Shorekeeper, ["Dim Star Butterflies"]),
  // a 4★ few play, but her Liberation throws a giant one and it has its own plushie
  companion("Squeakie", Rarity.Wuwillion, Resonator.Lumi),
];
