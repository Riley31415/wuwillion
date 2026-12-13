import type { Answer } from "../answer.js";
import { Rarity } from "../tiers.js";
import { Resonator } from "./resonators.js";
import { Version } from "./version-numbers.js";

/** the Resonators' outfits */
export enum Skin {
  SplashingSummer = "Splashing Summer",
  LaurelNymph = "Laurel Nymph",
  PeachBlossom = "Peach Blossom",
  PerpetualSpark = "Perpetual Spark",
  DowntownRepose = "Downtown Repose",
  PeachParfait = "Peach Parfait",
  LuneNoire = "Lune Noire",
  Peppermint = "Peppermint",
  PlushDream = "Plush Dream",
  ExorcisticAdjuration = "Exorcistic Adjuration",
}

// live outfits (encore.moe's character Skins), each a tier rarer than its resonator in the skin question: naming
// the skin is the harder answer; the ones sold in the shop are purchasable (buffbuff's skin list)
export const SKINS: Answer[] = [
  {
    name: Skin.SplashingSummer,
    base: Rarity.Common,
    tags: [[Resonator.Carlotta, Rarity.Uncommon]],
  },
  { name: Skin.LaurelNymph, base: Rarity.Common, tags: [[Resonator.Changli, Rarity.Uncommon]] },
  { name: Skin.PeachBlossom, base: Rarity.Common, tags: [[Resonator.Jinhsi, Rarity.Uncommon]] },
  { name: Skin.PerpetualSpark, base: Rarity.Common, tags: [[Resonator.Rover, Rarity.Uncommon]] },

  { name: Skin.DowntownRepose, base: Rarity.Rare, tags: [[Resonator.Zani]] },
  { name: Skin.PeachParfait, base: Rarity.Rare, tags: [[Resonator.Chisa]] },
  { name: Skin.LuneNoire, base: Rarity.Rare, tags: [[Resonator.Hiyuki], [Version.V3_8]] },

  { name: Skin.Peppermint, base: Rarity.Legendary, tags: [[Resonator.Lynae]] },
  { name: Skin.PlushDream, base: Rarity.Legendary, tags: [[Resonator.Mornye]] },

  { name: Skin.ExorcisticAdjuration, base: Rarity.Wuwillion, tags: [[Resonator.Sanhua]] },
];
