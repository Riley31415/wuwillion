import type { Answer } from "../answer.js";
import { Kind, Rarity } from "../tags.js";

export const SONATAS: Answer[] = [
  // every sonata set (encore.moe's echo list): the launch elements and supports first, the newest last
  { name: "Celestial Light", tags: [[Kind.Sonata, Rarity.Common]] },
  { name: "Molten Rift", tags: [[Kind.Sonata, Rarity.Common]] },
  { name: "Void Thunder", tags: [[Kind.Sonata, Rarity.Common]] },
  { name: "Sierra Gale", tags: [[Kind.Sonata, Rarity.Common]] },
  { name: "Havoc Eclipse", tags: [[Kind.Sonata, Rarity.Common]], aliases: ["Sun-sinking Eclipse"] },
  { name: "Freezing Frost", tags: [[Kind.Sonata, Rarity.Common]] },
  { name: "Moonlit Clouds", tags: [[Kind.Sonata, Rarity.Common]], aliases: ["Moonlit"] },
  { name: "Lingering Tunes", tags: [[Kind.Sonata, Rarity.Uncommon]] },
  { name: "Rejuvenating Glow", tags: [[Kind.Sonata, Rarity.Common]], aliases: ["Rejuv"] },

  { name: "Midnight Veil", tags: [[Kind.Sonata, Rarity.Common]] },
  { name: "Empyrean Anthem", tags: [[Kind.Sonata, Rarity.Common]] },
  { name: "Eternal Radiance", tags: [[Kind.Sonata, Rarity.Common]] },
  { name: "Frosty Resolve", tags: [[Kind.Sonata, Rarity.Common]] },
  { name: "Tidebreaking Courage", tags: [[Kind.Sonata, Rarity.Common]] },
  { name: "Gusts of Welkin", tags: [[Kind.Sonata, Rarity.Common]] },
  { name: "Windward Pilgrimage", tags: [[Kind.Sonata, Rarity.Common]] },
  { name: "Flaming Clawprint", tags: [[Kind.Sonata, Rarity.Common]] },

  { name: "Crown of Valor", tags: [[Kind.Sonata, Rarity.Rare]] },
  { name: "Law of Harmony", tags: [[Kind.Sonata, Rarity.Rare]] },
  { name: "Flamewing's Shadow", tags: [[Kind.Sonata, Rarity.Rare]] },
  { name: "Thread of Severed Fate", tags: [[Kind.Sonata, Rarity.Rare]] },
  { name: "Halo of Starry Radiance", tags: [[Kind.Sonata, Rarity.Rare]] },
  { name: "Pact of Neonlight Leap", tags: [[Kind.Sonata, Rarity.Rare]] },
  { name: "Rite of Gilded Revelation", tags: [[Kind.Sonata, Rarity.Rare]] },
  { name: "Trailblazing Star", tags: [[Kind.Sonata, Rarity.Rare]] },

  { name: "Chromatic Foam", tags: [[Kind.Sonata, Rarity.Epic]] },
  { name: "Sound of True Name", tags: [[Kind.Sonata, Rarity.Epic]] },
  { name: "Wishes of Quiet Snowfall", tags: [[Kind.Sonata, Rarity.Epic]] },
  { name: "Reel of Spliced Memories", tags: [[Kind.Sonata, Rarity.Epic]] },
  { name: "Song of Feathered Trace", tags: [[Kind.Sonata, Rarity.Epic]] },
  { name: "Heart of Evil's Purge", tags: [[Kind.Sonata, Rarity.Epic]] },
  { name: "Lamp of Nether Road", tags: [[Kind.Sonata, Rarity.Epic]] },

  { name: "Heart of Sworn Vigil", tags: [[Kind.Sonata, Rarity.Legendary]] },
  { name: "Flash of Electric Reflection", tags: [[Kind.Sonata, Rarity.Legendary]] },
  { name: "Flower of Tinged Yearning", tags: [[Kind.Sonata, Rarity.Legendary]] },
  { name: "Shadow of Shattered Dreams", tags: [[Kind.Sonata, Rarity.Legendary]] },
  // 4.0's two, as announced
  { name: "Thorns of Ambition", tags: [[Kind.Sonata, Rarity.Legendary]] },
  { name: "Vow for Tomorrow", tags: [[Kind.Sonata, Rarity.Legendary]] },

  // the 3-piece set every player saw on the Nightmare echoes and no one built
  { name: "Dream of the Lost", tags: [[Kind.Sonata, Rarity.Wuwillion]] },
];
