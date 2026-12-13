import type { Answer } from "../answer.js";
import { Misc, Rarity } from "../tags.js";

export const SONATAS: Answer[] = [
  // every sonata set (encore.moe's echo list): the launch elements and supports first, the newest last
  { name: "Celestial Light", tags: [[Misc.Sonata, Rarity.Common]] },
  { name: "Molten Rift", tags: [[Misc.Sonata, Rarity.Common]] },
  { name: "Void Thunder", tags: [[Misc.Sonata, Rarity.Common]] },
  { name: "Sierra Gale", tags: [[Misc.Sonata, Rarity.Common]] },
  { name: "Havoc Eclipse", tags: [[Misc.Sonata, Rarity.Common]], aliases: ["Sun-sinking Eclipse"] },
  { name: "Freezing Frost", tags: [[Misc.Sonata, Rarity.Common]] },
  { name: "Moonlit Clouds", tags: [[Misc.Sonata, Rarity.Common]], aliases: ["Moonlit"] },
  { name: "Lingering Tunes", tags: [[Misc.Sonata, Rarity.Uncommon]] },
  { name: "Rejuvenating Glow", tags: [[Misc.Sonata, Rarity.Common]], aliases: ["Rejuv"] },

  { name: "Midnight Veil", tags: [[Misc.Sonata, Rarity.Common]] },
  { name: "Empyrean Anthem", tags: [[Misc.Sonata, Rarity.Common]] },
  { name: "Eternal Radiance", tags: [[Misc.Sonata, Rarity.Common]] },
  { name: "Frosty Resolve", tags: [[Misc.Sonata, Rarity.Common]] },
  { name: "Tidebreaking Courage", tags: [[Misc.Sonata, Rarity.Common]] },
  { name: "Gusts of Welkin", tags: [[Misc.Sonata, Rarity.Common]] },
  { name: "Windward Pilgrimage", tags: [[Misc.Sonata, Rarity.Common]] },
  { name: "Flaming Clawprint", tags: [[Misc.Sonata, Rarity.Common]] },

  { name: "Crown of Valor", tags: [[Misc.Sonata, Rarity.Rare]] },
  { name: "Law of Harmony", tags: [[Misc.Sonata, Rarity.Rare]] },
  { name: "Flamewing's Shadow", tags: [[Misc.Sonata, Rarity.Rare]] },
  { name: "Thread of Severed Fate", tags: [[Misc.Sonata, Rarity.Rare]] },
  { name: "Halo of Starry Radiance", tags: [[Misc.Sonata, Rarity.Rare]] },
  { name: "Pact of Neonlight Leap", tags: [[Misc.Sonata, Rarity.Rare]] },
  { name: "Rite of Gilded Revelation", tags: [[Misc.Sonata, Rarity.Rare]] },
  { name: "Trailblazing Star", tags: [[Misc.Sonata, Rarity.Rare]] },

  { name: "Chromatic Foam", tags: [[Misc.Sonata, Rarity.Epic]] },
  { name: "Sound of True Name", tags: [[Misc.Sonata, Rarity.Epic]] },
  { name: "Wishes of Quiet Snowfall", tags: [[Misc.Sonata, Rarity.Epic]] },
  { name: "Reel of Spliced Memories", tags: [[Misc.Sonata, Rarity.Epic]] },
  { name: "Song of Feathered Trace", tags: [[Misc.Sonata, Rarity.Epic]] },
  { name: "Heart of Evil's Purge", tags: [[Misc.Sonata, Rarity.Epic]] },
  { name: "Lamp of Nether Road", tags: [[Misc.Sonata, Rarity.Epic]] },

  { name: "Heart of Sworn Vigil", tags: [[Misc.Sonata, Rarity.Legendary]] },
  { name: "Flash of Electric Reflection", tags: [[Misc.Sonata, Rarity.Legendary]] },
  { name: "Flower of Tinged Yearning", tags: [[Misc.Sonata, Rarity.Legendary]] },
  { name: "Shadow of Shattered Dreams", tags: [[Misc.Sonata, Rarity.Legendary]] },
  // 4.0's two, as announced
  { name: "Thorns of Ambition", tags: [[Misc.Sonata, Rarity.Legendary]] },
  { name: "Vow for Tomorrow", tags: [[Misc.Sonata, Rarity.Legendary]] },

  // the 3-piece set every player saw on the Nightmare echoes and no one built
  { name: "Dream of the Lost", tags: [[Misc.Sonata, Rarity.Wuwillion]] },
];
