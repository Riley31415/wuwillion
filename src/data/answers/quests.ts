import type { Answer } from "../answer.js";
import { Kind, MapRegion, MusicType, Quest, Rarity, Resonator, Version, Year } from "../tags.js";

export const QUESTS: Answer[] = [
  // main story acts and their segues, companion and daily quests, by their quest-log titles (wuwa.aza.gg's quest
  // list, senseos.gg's story order); Ch.1 Act 8's title differs between sources, so the others are aliases
  {
    name: "First Resonance",
    tags: [
      [Kind.Quest, Rarity.Common],
      [Quest.Ch1Act1, Rarity.Common],
      [MapRegion.Huanglong, Rarity.Common],
      [Version.V1_0, Rarity.Common],
    ],
  },
  {
    name: "Thaw of Eons",
    tags: [
      [Kind.Music, Rarity.Rare],
      [Kind.Quest, Rarity.Common],
      [Quest.Ch1Act7, Rarity.Common],
      [MapRegion.Huanglong, Rarity.Common],
      [Version.V1_1, Rarity.Common],
      [MusicType.Single, Rarity.Common],
      [Year.Y2024, Rarity.Common],
      [Kind.VersionTitle, Rarity.Common],
    ],
  },
  {
    name: "Grand Warstorm",
    tags: [
      [Kind.Quest, Rarity.Common],
      [Quest.Ch1Act6, Rarity.Common],
      [MapRegion.Huanglong, Rarity.Common],
      [Version.V1_0, Rarity.Common],
    ],
  },
  {
    name: "Through the Sea Thou Break",
    tags: [
      [Kind.Quest, Rarity.Common],
      [Quest.Ch2Prologue, Rarity.Common],
      [MapRegion.Rinascita, Rarity.Common],
      [Version.V2_0, Rarity.Common],
    ],
  },
  {
    name: "Wild Heart's Return",
    tags: [
      [Kind.Quest, Rarity.Common],
      [Quest.Companion, Rarity.Common],
      [Resonator.Lingyang, Rarity.Common],
      [Version.V1_0, Rarity.Common],
    ],
  },
  {
    name: "Solitary Path",
    tags: [
      [Kind.Quest, Rarity.Common],
      [Quest.Companion, Rarity.Common],
      [Resonator.Yinlin, Rarity.Common],
      [Version.V1_0, Rarity.Common],
    ],
  },

  {
    name: "Utterance of Marvels: I",
    tags: [
      [Kind.Quest, Rarity.Rare],
      [Quest.PrologueAct1, Rarity.Uncommon],
      [Version.V1_0, Rarity.Uncommon],
    ],
  },
  {
    name: "Echoing Marche",
    tags: [
      [Kind.Quest, Rarity.Rare],
      [Quest.Ch1Act2, Rarity.Uncommon],
      [MapRegion.Huanglong, Rarity.Uncommon],
      [Version.V1_0, Rarity.Uncommon],
    ],
  },
  {
    name: "Ominous Star",
    tags: [
      [Kind.Quest, Rarity.Rare],
      [Quest.Ch1Act3, Rarity.Uncommon],
      [MapRegion.Huanglong, Rarity.Uncommon],
      [Version.V1_0, Rarity.Uncommon],
    ],
  },
  {
    name: "Clashing Blades",
    tags: [
      [Kind.Quest, Rarity.Rare],
      [Quest.Ch1Act4, Rarity.Uncommon],
      [MapRegion.Huanglong, Rarity.Uncommon],
      [Version.V1_0, Rarity.Uncommon],
    ],
  },
  {
    name: "To the Shore's End",
    tags: [
      [Kind.Music, Rarity.Rare],
      [Kind.Quest, Rarity.Rare],
      [Quest.Ch1Act8, Rarity.Uncommon],
      [MapRegion.TheBlackShores, Rarity.Uncommon],
      [Version.V1_3, Rarity.Uncommon],
      [MusicType.Single, Rarity.Uncommon],
      [Year.Y2024, Rarity.Uncommon],
      [Kind.VersionTitle, Rarity.Rare],
    ],
  },
  {
    name: "Rewinding Raindrops",
    tags: [
      [Kind.Quest, Rarity.Rare],
      [Quest.Ch1Act5, Rarity.Uncommon],
      [MapRegion.Huanglong, Rarity.Uncommon],
      [Version.V1_0, Rarity.Uncommon],
    ],
  },
  {
    name: "The Maiden, The Defier, The Death Crier",
    tags: [
      [Kind.Quest, Rarity.Rare],
      [Quest.Ch2Act4, Rarity.Uncommon],
      [MapRegion.Rinascita, Rarity.Uncommon],
      [Version.V2_2, Rarity.Uncommon],
    ],
    aliases: ["The Maiden, the Defier"],
  },
  {
    name: "Dreamcatchers in the Secret Gardens",
    tags: [
      [Kind.Quest, Rarity.Rare],
      [Quest.Ch2Act7, Rarity.Uncommon],
      [MapRegion.Rinascita, Rarity.Uncommon],
      [Version.V2_5, Rarity.Uncommon],
    ],
    aliases: ["Dreamcatcher in the Secret Gardens"],
  },
  {
    name: "Rust, Sword and the Sun",
    tags: [
      [Kind.Quest, Rarity.Rare],
      [Quest.Ch2Segue, Rarity.Uncommon],
      [MapRegion.Rinascita, Rarity.Uncommon],
      [Version.V2_5, Rarity.Uncommon],
    ],
    aliases: ["Rust, Sword, and the Sun"],
  },
  {
    name: "What Burns Beneath Frostlands",
    tags: [
      [Kind.Quest, Rarity.Rare],
      [Quest.Ch3Act1, Rarity.Uncommon],
      [MapRegion.RoyaFrostlands, Rarity.Uncommon],
      [Version.V3_0, Rarity.Uncommon],
    ],
  },
  {
    name: "Immortal Blaze",
    tags: [
      [Kind.Quest, Rarity.Uncommon],
      [Quest.Companion, Rarity.Uncommon],
      [Resonator.Changli, Rarity.Uncommon],
      [Version.V1_1, Rarity.Uncommon],
    ],
  },
  {
    name: "A New Companion",
    tags: [
      [Kind.Quest, Rarity.Rare],
      [Quest.Ch1Interlude, Rarity.Uncommon],
      [Version.V1_1, Rarity.Uncommon],
    ],
  },

  {
    name: "Utterance of Marvels: II",
    tags: [
      [Kind.Quest, Rarity.Rare],
      [Quest.PrologueAct2, Rarity.Rare],
      [Version.V1_0, Rarity.Rare],
    ],
  },
  {
    name: "The Sacred Breeze So Often Breathes",
    tags: [
      [Kind.Quest, Rarity.Rare],
      [Quest.Ch2Act1, Rarity.Rare],
      [MapRegion.Rinascita, Rarity.Rare],
      [Version.V2_0, Rarity.Rare],
    ],
  },
  {
    name: "Veils Off in Sun or Shadow",
    tags: [
      [Kind.Quest, Rarity.Rare],
      [Quest.Ch2Act2, Rarity.Rare],
      [MapRegion.Rinascita, Rarity.Rare],
      [Version.V2_0, Rarity.Rare],
    ],
  },
  {
    name: "What Yesterday Wept, Today Doth Sing",
    tags: [
      [Kind.Quest, Rarity.Rare],
      [Quest.Ch2Act3, Rarity.Rare],
      [MapRegion.Rinascita, Rarity.Rare],
      [Version.V2_0, Rarity.Rare],
    ],
  },
  {
    name: "Shadow of Glory",
    tags: [
      [Kind.Quest, Rarity.Rare],
      [Quest.Ch2Act5, Rarity.Rare],
      [MapRegion.Rinascita, Rarity.Rare],
      [Version.V2_4, Rarity.Rare],
    ],
  },
  {
    name: "Flames of Heart",
    tags: [
      [Kind.Quest, Rarity.Rare],
      [Quest.Ch2Act6, Rarity.Rare],
      [MapRegion.Rinascita, Rarity.Rare],
      [Version.V2_4, Rarity.Rare],
    ],
  },
  {
    name: "By Sun's Burning Hand",
    tags: [
      [Kind.Quest, Rarity.Rare],
      [Quest.Ch2Act8, Rarity.Rare],
      [MapRegion.Rinascita, Rarity.Rare],
      [Version.V2_6, Rarity.Rare],
    ],
  },
  {
    name: "By Moon's Fated Light",
    tags: [
      [Kind.Quest, Rarity.Rare],
      [Quest.Ch2Act9, Rarity.Rare],
      [Version.V2_6, Rarity.Rare],
    ],
  },
  {
    name: "Dawn Breaks on Dark Tides",
    tags: [
      [Kind.Quest, Rarity.Rare],
      [Quest.Ch2Act11, Rarity.Rare],
      [Version.V2_7, Rarity.Rare],
      [Kind.VersionTitle, Rarity.Rare],
    ],
  },
  {
    name: "Stagnant Dawn on Wastelands",
    tags: [
      [Kind.Quest, Rarity.Rare],
      [Quest.Ch2Act12, Rarity.Rare],
      [MapRegion.ChronoriftMetropolis, Rarity.Rare],
      [Version.V2_8, Rarity.Rare],
    ],
  },
  {
    name: "When the Unknown Thrums",
    tags: [
      [Kind.Quest, Rarity.Rare],
      [Quest.Ch3Prologue, Rarity.Rare],
      [MapRegion.RoyaFrostlands, Rarity.Rare],
      [Version.V3_0, Rarity.Rare],
    ],
  },
  {
    name: "Ode to the Second Sunrise",
    tags: [
      [Kind.Quest, Rarity.Rare],
      [Quest.Ch3Act2, Rarity.Rare],
      [MapRegion.RoyaFrostlands, Rarity.Rare],
      [Version.V3_0, Rarity.Rare],
    ],
  },
  {
    name: "The Star That Voyages Far",
    tags: [
      [Kind.Quest, Rarity.Rare],
      [Quest.Ch3Act3, Rarity.Rare],
      [MapRegion.RoyaFrostlands, Rarity.Rare],
      [Version.V3_1, Rarity.Rare],
    ],
  },
  {
    name: "The Wind Before the Storm",
    tags: [
      [Kind.Quest, Rarity.Rare],
      [Quest.Ch4Act1, Rarity.Rare],
      [MapRegion.Huanglong, Rarity.Rare],
      [Version.V3_5, Rarity.Rare],
    ],
  },
  // announced for 4.0 (Noisy Pixel, Dec 11)
  {
    name: "Rustbone's Plaint",
    tags: [
      [Kind.Quest, Rarity.Rare],
      [Quest.Ch5Act1, Rarity.Rare],
      [MapRegion.TheNewFederation, Rarity.Rare],
      [Version.V4_0, Rarity.Rare],
    ],
  },
  {
    name: "Small Wooly, Big Adventures",
    tags: [
      [Kind.Quest, Rarity.Rare],
      [Quest.Companion, Rarity.Rare],
      [Resonator.Encore, Rarity.Rare],
      [Version.V1_3, Rarity.Rare],
    ],
    aliases: ["Small Woolly, Big Adventures"],
  },
  {
    name: "Riverside Games",
    tags: [
      [Kind.Quest, Rarity.Rare],
      [Quest.Companion, Rarity.Rare],
      [Resonator.Jiyan, Rarity.Rare],
      [Version.V1_0, Rarity.Rare],
    ],
  },
  {
    name: "True Colors",
    tags: [
      [Kind.Quest, Rarity.Rare],
      [Quest.Companion, Rarity.Rare],
      [Resonator.Zhezhi, Rarity.Rare],
      [Version.V2_0, Rarity.Rare],
    ],
    aliases: ["True Colours"],
  },
  {
    name: "Starry is the Night",
    tags: [
      [Kind.Quest, Rarity.Rare],
      [Quest.Companion, Rarity.Rare],
      [Resonator.Roccia, Rarity.Rare],
      [Version.V2_0, Rarity.Rare],
    ],
  },
  {
    name: "Stand-up Master",
    tags: [[Kind.Quest, Rarity.Rare], [Quest.Daily, Rarity.Rare], [MapRegion.Huanglong, Rarity.Rare]],
    aliases: ["Crosstalk"],
  },
  {
    name: "Mountain Hunter",
    tags: [[Kind.Quest, Rarity.Rare], [Quest.Daily, Rarity.Rare], [MapRegion.Huanglong, Rarity.Rare]],
  },
  {
    name: "Margherita's Daily Special",
    tags: [[Kind.Quest, Rarity.Rare], [Quest.Daily, Rarity.Rare], [MapRegion.Rinascita, Rarity.Rare]],
    aliases: ["Margheritas Daily Special"],
  },

  {
    name: "The Bygone Shall Always Return",
    tags: [
      [Kind.Quest, Rarity.Epic],
      [Quest.Ch2Act10, Rarity.Epic],
      [Version.V2_7, Rarity.Epic],
    ],
  },
  {
    name: "A Stranger in a Strange Land",
    tags: [
      [Kind.Quest, Rarity.Epic],
      [Quest.Ch2Afterstory, Rarity.Epic],
      [Version.V2_7, Rarity.Epic],
    ],
  },
  {
    name: "Flowing Starlight in the Iris",
    tags: [
      [Kind.Quest, Rarity.Epic],
      [Quest.Ch2Segue, Rarity.Epic],
      [Version.V2_8, Rarity.Epic],
    ],
  },
  {
    name: "From the Echoes of Destruction",
    tags: [
      [Kind.Quest, Rarity.Epic],
      [Quest.Ch1Act8, Rarity.Epic],
      [MapRegion.TheBlackShores, Rarity.Epic],
      [Version.V1_3, Rarity.Epic],
    ],
  },
  {
    name: "Gold Suspended in Shadows",
    tags: [
      [Kind.Quest, Rarity.Epic],
      [Quest.Ch3Act4, Rarity.Epic],
      [Version.V3_2, Rarity.Epic],
    ],
    aliases: ["Gold Suspended in the Shadows"],
  },
  {
    name: "Starlights from Yesterdays",
    tags: [
      [Kind.Quest, Rarity.Epic],
      [Quest.Ch3Act5, Rarity.Epic],
      [MapRegion.RoyaFrostlands, Rarity.Epic],
      [Version.V3_3, Rarity.Epic],
    ],
    aliases: ["Starlight from Yesterday"],
  },
  {
    name: "Xuanling Sings, Storm Quelled",
    tags: [
      [Kind.Quest, Rarity.Epic],
      [Quest.Ch4Act2, Rarity.Epic],
      [MapRegion.Huanglong, Rarity.Epic],
      [Version.V3_5, Rarity.Epic],
    ],
  },
  {
    name: "Song of the Heart Sword",
    tags: [
      [Kind.Quest, Rarity.Epic],
      [Quest.Ch4Act3, Rarity.Epic],
      [Version.V3_6, Rarity.Epic],
    ],
  },
  {
    name: "Simulacrum of the Heart",
    tags: [
      [Kind.Music, Rarity.Epic],
      [Kind.Quest, Rarity.Epic],
      [Quest.Ch4Act4, Rarity.Epic],
      [MapRegion.Huanglong, Rarity.Epic],
      [Version.V3_7, Rarity.Epic],
      [MusicType.Ost, Rarity.Epic],
      [Year.Y2026, Rarity.Epic],
    ],
  },
  {
    name: "A Bouquet for Tomorrow",
    tags: [
      [Kind.Quest, Rarity.Epic],
      [Quest.Ch4Act5, Rarity.Epic],
      [Version.V3_8, Rarity.Epic],
    ],
  },
  {
    name: "To Mt. Firmament",
    tags: [
      [Kind.Quest, Rarity.Epic],
      [Quest.Ch1Act7, Rarity.Epic],
      [Version.V1_1, Rarity.Epic],
    ],
    aliases: ["To Mount Firmament"],
  },
  {
    name: "The Commander of Time",
    tags: [
      [Kind.Quest, Rarity.Epic],
      [Quest.Ch1Act7, Rarity.Epic],
      [Version.V1_1, Rarity.Epic],
    ],
  },
  {
    name: "Replica of Past Days",
    tags: [
      [Kind.Quest, Rarity.Epic],
      [Quest.Companion, Rarity.Epic],
      [Resonator.Jiyan, Rarity.Epic],
      [Version.V1_0, Rarity.Epic],
    ],
  },
  {
    name: "Pastures Like Old Times",
    tags: [
      [Kind.Quest, Rarity.Epic],
      [Quest.Companion, Rarity.Epic],
      [Resonator.Jiyan, Rarity.Epic],
      [Version.V1_0, Rarity.Epic],
    ],
  },
  {
    name: "Forking Paths Among the Stars",
    tags: [
      [Kind.Quest, Rarity.Epic],
      [Quest.Companion, Rarity.Epic],
      [Resonator.Camellya, Rarity.Epic],
      [Version.V1_4, Rarity.Epic],
    ],
    aliases: ["Forking Path Among the Stars"],
  },
  {
    name: "If On a Rainy Night a Family",
    tags: [
      [Kind.Quest, Rarity.Epic],
      [Quest.Companion, Rarity.Epic],
      [Resonator.Carlotta, Rarity.Epic],
      [Version.V2_0, Rarity.Epic],
    ],
  },
  {
    name: "A Blaze in the Dark",
    tags: [
      [Kind.Quest, Rarity.Epic],
      [Quest.Companion, Rarity.Epic],
      [Resonator.Zani, Rarity.Epic],
      [Version.V2_2, Rarity.Epic],
    ],
  },
  {
    name: "A Fleeting Night's Dream",
    tags: [
      [Kind.Quest, Rarity.Epic],
      [Quest.Companion, Rarity.Epic],
      [Resonator.Cantarella, Rarity.Epic],
      [Version.V2_2, Rarity.Epic],
    ],
  },
  {
    name: "Sail Day, Captain!",
    tags: [
      [Kind.Quest, Rarity.Epic],
      [Quest.Companion, Rarity.Epic],
      [Resonator.Brant, Rarity.Epic],
      [Version.V2_1, Rarity.Epic],
    ],
  },
  {
    name: "Ace Salesman",
    tags: [[Kind.Quest, Rarity.Epic], [Quest.Daily, Rarity.Epic], [MapRegion.Huanglong, Rarity.Epic]],
  },
  {
    name: "Herb Expeditioner",
    tags: [[Kind.Quest, Rarity.Epic], [Quest.Daily, Rarity.Epic], [MapRegion.Huanglong, Rarity.Epic]],
  },
  {
    name: "In the Name of Chivalry",
    tags: [[Kind.Quest, Rarity.Epic], [Quest.Daily, Rarity.Epic], [MapRegion.Huanglong, Rarity.Epic]],
  },
  {
    name: "Science Gone Mad",
    tags: [[Kind.Quest, Rarity.Epic], [Quest.Daily, Rarity.Epic], [MapRegion.Huanglong, Rarity.Epic]],
  },

  {
    name: "All That Sunlight Touches",
    tags: [
      [Kind.Quest, Rarity.Legendary],
      [Quest.Ch3Afterstory, Rarity.Legendary],
      [Version.V3_1, Rarity.Legendary],
    ],
  },
  {
    name: "Rabbit Reflected in Shades",
    tags: [
      [Kind.Quest, Rarity.Legendary],
      [Quest.Ch3Afterstory, Rarity.Legendary],
      [Version.V3_2, Rarity.Legendary],
    ],
  },
  {
    name: "Wishes in the Bell",
    tags: [
      [Kind.Quest, Rarity.Legendary],
      [Quest.Ch3Segue, Rarity.Legendary],
      [Version.V3_3, Rarity.Legendary],
    ],
  },
  {
    name: "Wishes in the Bell: Epilogue",
    tags: [
      [Kind.Quest, Rarity.Legendary],
      [Quest.Ch3Segue, Rarity.Legendary],
      [Version.V3_3, Rarity.Legendary],
    ],
  },
  {
    name: "At Dream's Edge",
    tags: [
      [Kind.Music, Rarity.Epic],
      [Kind.Quest, Rarity.Legendary, "Ch.3 episodic side story"],
      [Version.V3_4, Rarity.Legendary],
      [MusicType.Ost, Rarity.Legendary],
      [Year.Y2026, Rarity.Legendary],
    ],
  },
  {
    name: "Hidden Between the Waves",
    tags: [[Kind.Quest, Rarity.Legendary], [Quest.Main, Rarity.Legendary], [Version.V1_x, Rarity.Legendary]],
  },
  {
    name: "Daybreak at Last",
    tags: [[Kind.Quest, Rarity.Legendary], [Quest.Companion, Rarity.Legendary], [Version.V1_x, Rarity.Legendary]],
  },
  { name: "Short Days, Shorter Nights", tags: [[Kind.Quest, Rarity.Legendary], [Quest.Daily, Rarity.Legendary]] },
  {
    name: "Beneath a Melting Night Sky",
    tags: [
      [Kind.Quest, Rarity.Legendary],
      [Quest.Ch3Segue, Rarity.Legendary],
      [Version.V3_3, Rarity.Legendary],
    ],
  },
  {
    name: "We Choose the Sky",
    tags: [
      [Kind.Quest, Rarity.Legendary],
      [Quest.Ch3Segue, Rarity.Legendary],
      [Version.V3_4, Rarity.Legendary],
    ],
  },
  {
    name: "The Chant of Unseen Ties",
    tags: [
      [Kind.Quest, Rarity.Legendary],
      [Quest.Ch4Segue, Rarity.Legendary],
      [Version.V3_5, Rarity.Legendary],
    ],
  },
  {
    name: "The Nethermancer's Requiem",
    tags: [
      [Kind.Quest, Rarity.Legendary],
      [Quest.Ch4Segue, Rarity.Legendary],
      [Version.V3_6, Rarity.Legendary],
    ],
  },
  {
    name: "Dreamweaver's Ascent",
    tags: [
      [Kind.Quest, Rarity.Legendary],
      [Quest.Ch1Act7, Rarity.Legendary],
      [Version.V1_1, Rarity.Legendary],
    ],
  },
  {
    name: "Road of Pilgrimage",
    tags: [
      [Kind.Quest, Rarity.Legendary],
      [Quest.Ch1Act7, Rarity.Legendary],
      [Version.V1_1, Rarity.Legendary],
    ],
  },
  {
    name: "When the Snow Clears",
    tags: [
      [Kind.Quest, Rarity.Legendary],
      [Quest.Ch1Act7, Rarity.Legendary],
      [Version.V1_1, Rarity.Legendary],
    ],
  },
  {
    name: "Truthseeker's Pass",
    tags: [
      [Kind.Quest, Rarity.Legendary],
      [Quest.Ch1Act7, Rarity.Legendary],
      [Version.V1_1, Rarity.Legendary],
    ],
  },
  {
    name: "First Encounter with Yi'hu",
    tags: [
      [Kind.Quest, Rarity.Legendary],
      [Quest.Daily, Rarity.Legendary],
      [MapRegion.Huanglong, Rarity.Legendary],
    ],
  },
  {
    name: "Tacit Partnership",
    tags: [[Kind.Quest, Rarity.Legendary], [Quest.Daily, Rarity.Legendary], [MapRegion.Huanglong, Rarity.Legendary]],
  },
  {
    name: "Later in the Story",
    tags: [
      [Kind.Quest, Rarity.Legendary],
      [Quest.Daily, Rarity.Legendary],
      [MapRegion.Huanglong, Rarity.Legendary],
    ],
  },
  {
    name: "Third-Rate Painter",
    tags: [[Kind.Quest, Rarity.Legendary], [Quest.Daily, Rarity.Legendary], [MapRegion.Huanglong, Rarity.Legendary]],
  },
  {
    name: "Mianloong Chamber",
    tags: [
      [Kind.Quest, Rarity.Legendary],
      [Quest.Ch1Act7, Rarity.Legendary],
      [MapRegion.Huanglong, Rarity.Legendary],
      [Version.V1_1, Rarity.Legendary],
    ],
  },

  // the Jinzhou daily everyone ran, whose meme of a title no one thinks of as a quest's
  {
    name: "Save the World? Save the Cat!",
    tags: [[Kind.Quest, Rarity.Wuwillion], [Quest.Daily, Rarity.Wuwillion], [MapRegion.Huanglong, Rarity.Wuwillion]],
    aliases: ["Save the Cat"],
  },
];
