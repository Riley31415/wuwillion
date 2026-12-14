import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

// live outfits (encore.moe's character Skins), each a tier rarer than its resonator in the skin question: naming
// the skin is the harder answer; the ones sold in the shop are purchasable (buffbuff's skin list)
export const RESONATOR_SKINS: Entry[] = [
  {
    thing: Thing.SplashingSummer,
    base: Rarity.Common,
    aliases: ["Bathing Suit", "Swimsuit"],
  },
  { thing: Thing.LaurelNymph, base: Rarity.Common },
  { thing: Thing.PeachBlossom, base: Rarity.Common, members: [[Thing.ProjectionPeachBlossom]] },
  { thing: Thing.PerpetualSpark, base: Rarity.Common },

  { thing: Thing.DowntownRepose, base: Rarity.Rare },
  { thing: Thing.PeachParfait, base: Rarity.Rare },
  { thing: Thing.LuneNoire, base: Rarity.Rare },

  { thing: Thing.Peppermint, base: Rarity.Legendary },
  { thing: Thing.PlushDream, base: Rarity.Legendary },

  { thing: Thing.ExorcisticAdjuration, base: Rarity.Wuwillion },
];
