import type { Answer } from "../answer.js";
import { Misc, Rarity, Version } from "../tags.js";

// each update's English title (gematsu's launch headlines, the 1.x trailers and press); Waking of a World (1.0, also
// its EP) is in music.ts, and Thaw of Eons, To the Shore's End and Dawn Breaks on Dark Tides in events.ts
const title = (name: string, rarity: Rarity, version: Version): Answer => ({
  name, tags: [[Misc.VersionTitle, rarity], [version, rarity]],
});

export const VERSIONS: Answer[] = [
  title("When the Night Knocks", Rarity.Common, Version.V1_4),
  title("We Who See the Stars", Rarity.Common, Version.V3_0),
  title("Lilies in a Dying Dream", Rarity.Common, Version.V3_8),
  title("All Silent Souls Can Sing", Rarity.Common, Version.V2_0),
  title("Fiery Arpeggio of Summer Reunion", Rarity.Rare, Version.V2_3),
  title("Lightly We Toss the Crown", Rarity.Rare, Version.V2_4),
  title("Unfading Melody of Life", Rarity.Rare, Version.V2_5),
  title("To the City Set in Amber", Rarity.Rare, Version.V2_8),
  title("For You Who Walk in Snow", Rarity.Rare, Version.V3_1),
  title("The Dream Not Dreamed", Rarity.Rare, Version.V3_4),
  title("Lamplight in Mirage, Sword's Resolve in Heart", Rarity.Rare, Version.V3_6),
  // announced Nov 18 2026 for Dec 22
  title("Embers of the Everbright", Rarity.Rare, Version.V4_0),
  title("Waves Sing, and the Cerulean Bird Calls", Rarity.Epic, Version.V2_1),
  title("By Sun's Scourge, By Moon's Revelation", Rarity.Epic, Version.V2_6),
  title("Resolution to Illuminate the Shadows", Rarity.Epic, Version.V3_2),
  title("Prism's Illusion, Heart's Illumination", Rarity.Epic, Version.V3_7),
  title("In the Turquoise Moonglow", Rarity.Legendary, Version.V1_2),
  title("Reverbs From the End of Galaxies", Rarity.Legendary, Version.V3_3),
  title("Blade of Past Resounds, Lingering Dream Hymns", Rarity.Legendary, Version.V3_5),
  // forgotten between the 2.0 launch and the summer patch, and its dropped articles read like a stilted translation
  title("Tangled Truth in Inverted Tower", Rarity.Wuwillion, Version.V2_2),
];
