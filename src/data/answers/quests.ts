import type { Answer } from "../answer.js";
import { MapRegion, Misc, MusicType, Quest, Rarity, Resonator, Version, Year } from "../tags.js";

export const QUESTS: Answer[] = [
  // main story acts and their segues, companion and daily quests, by their quest-log titles (wuwa.aza.gg's quest
  // list, senseos.gg's story order); Ch.1 Act 8's title differs between sources, so the others are aliases
  {
    name: "First Resonance",
    tags: [
      [Misc.Quest, Rarity.Common],
      [Quest.Ch1Act1, Rarity.Common],
      [MapRegion.Huanglong, Rarity.Common],
      [Version.V1_0, Rarity.Common],
    ],
  },
  {
    name: "Thaw of Eons",
    tags: [
      [Misc.Music, Rarity.Rare],
      [Misc.Quest, Rarity.Common],
      [Quest.Ch1Act7, Rarity.Common],
      [MapRegion.Huanglong, Rarity.Common],
      [Version.V1_1, Rarity.Common],
      [MusicType.Single, Rarity.Common],
      [Year.Y2024, Rarity.Common],
      [Misc.VersionTitle, Rarity.Common],
    ],
  },
  {
    name: "Grand Warstorm",
    tags: [
      [Misc.Quest, Rarity.Common],
      [Quest.Ch1Act6, Rarity.Common],
      [MapRegion.Huanglong, Rarity.Common],
      [Version.V1_0, Rarity.Common],
    ],
  },
  {
    name: "Through the Sea Thou Break",
    tags: [
      [Misc.Quest, Rarity.Common],
      [Quest.Ch2Prologue, Rarity.Common],
      [MapRegion.Rinascita, Rarity.Common],
      [Version.V2_0, Rarity.Common],
    ],
  },
  {
    name: "Wild Heart's Return",
    tags: [
      [Misc.Quest, Rarity.Common],
      [Quest.Companion, Rarity.Common],
      [Resonator.Lingyang, Rarity.Common],
      [Version.V1_0, Rarity.Common],
    ],
  },
  {
    name: "Solitary Path",
    tags: [
      [Misc.Quest, Rarity.Common],
      [Quest.Companion, Rarity.Common],
      [Resonator.Yinlin, Rarity.Common],
      [Version.V1_0, Rarity.Common],
    ],
  },

  {
    name: "Utterance of Marvels: I",
    tags: [
      [Misc.Quest, Rarity.Rare],
      [Quest.PrologueAct1, Rarity.Uncommon],
      [Version.V1_0, Rarity.Uncommon],
    ],
  },
  {
    name: "Echoing Marche",
    tags: [
      [Misc.Quest, Rarity.Rare],
      [Quest.Ch1Act2, Rarity.Uncommon],
      [MapRegion.Huanglong, Rarity.Uncommon],
      [Version.V1_0, Rarity.Uncommon],
    ],
  },
  {
    name: "Ominous Star",
    tags: [
      [Misc.Quest, Rarity.Rare],
      [Quest.Ch1Act3, Rarity.Uncommon],
      [MapRegion.Huanglong, Rarity.Uncommon],
      [Version.V1_0, Rarity.Uncommon],
    ],
  },
  {
    name: "Clashing Blades",
    tags: [
      [Misc.Quest, Rarity.Rare],
      [Quest.Ch1Act4, Rarity.Uncommon],
      [MapRegion.Huanglong, Rarity.Uncommon],
      [Version.V1_0, Rarity.Uncommon],
    ],
  },
  {
    name: "To the Shore's End",
    tags: [
      [Misc.Music, Rarity.Rare],
      [Misc.Quest, Rarity.Rare],
      [Quest.Ch1Act8, Rarity.Uncommon],
      [MapRegion.TheBlackShores, Rarity.Uncommon],
      [Version.V1_3, Rarity.Uncommon],
      [MusicType.Single, Rarity.Uncommon],
      [Year.Y2024, Rarity.Uncommon],
      [Misc.VersionTitle, Rarity.Rare],
    ],
  },
  {
    name: "Rewinding Raindrops",
    tags: [
      [Misc.Quest, Rarity.Rare],
      [Quest.Ch1Act5, Rarity.Uncommon],
      [MapRegion.Huanglong, Rarity.Uncommon],
      [Version.V1_0, Rarity.Uncommon],
    ],
  },
  {
    name: "The Maiden, The Defier, The Death Crier",
    tags: [
      [Misc.Quest, Rarity.Rare],
      [Quest.Ch2Act4, Rarity.Uncommon],
      [MapRegion.Rinascita, Rarity.Uncommon],
      [Version.V2_2, Rarity.Uncommon],
    ],
    aliases: ["The Maiden, the Defier"],
  },
  {
    name: "Dreamcatchers in the Secret Gardens",
    tags: [
      [Misc.Quest, Rarity.Rare],
      [Quest.Ch2Act7, Rarity.Uncommon],
      [MapRegion.Rinascita, Rarity.Uncommon],
      [Version.V2_5, Rarity.Uncommon],
    ],
    aliases: ["Dreamcatcher in the Secret Gardens"],
  },
  {
    name: "Rust, Sword and the Sun",
    tags: [
      [Misc.Quest, Rarity.Rare],
      [Quest.Ch2Segue, Rarity.Uncommon],
      [MapRegion.Rinascita, Rarity.Uncommon],
      [Version.V2_5, Rarity.Uncommon],
    ],
    aliases: ["Rust, Sword, and the Sun"],
  },
  {
    name: "What Burns Beneath Frostlands",
    tags: [
      [Misc.Quest, Rarity.Rare],
      [Quest.Ch3Act1, Rarity.Uncommon],
      [MapRegion.LahaiRoi, Rarity.Uncommon],
      [Version.V3_0, Rarity.Uncommon],
    ],
  },
  {
    name: "Immortal Blaze",
    tags: [
      [Misc.Quest, Rarity.Uncommon],
      [Quest.Companion, Rarity.Uncommon],
      [Resonator.Changli, Rarity.Uncommon],
      [Version.V1_1, Rarity.Uncommon],
    ],
  },
  {
    name: "A New Companion",
    tags: [
      [Misc.Quest, Rarity.Rare],
      [Quest.Ch1Interlude, Rarity.Uncommon],
      [Version.V1_1, Rarity.Uncommon],
    ],
  },

  {
    name: "Utterance of Marvels: II",
    tags: [
      [Misc.Quest, Rarity.Rare],
      [Quest.PrologueAct2, Rarity.Rare],
      [Version.V1_0, Rarity.Rare],
    ],
  },
  {
    name: "The Sacred Breeze So Often Breathes",
    tags: [
      [Misc.Quest, Rarity.Rare],
      [Quest.Ch2Act1, Rarity.Rare],
      [MapRegion.Rinascita, Rarity.Rare],
      [Version.V2_0, Rarity.Rare],
    ],
  },
  {
    name: "Veils Off in Sun or Shadow",
    tags: [
      [Misc.Quest, Rarity.Rare],
      [Quest.Ch2Act2, Rarity.Rare],
      [MapRegion.Rinascita, Rarity.Rare],
      [Version.V2_0, Rarity.Rare],
    ],
  },
  {
    name: "What Yesterday Wept, Today Doth Sing",
    tags: [
      [Misc.Quest, Rarity.Rare],
      [Quest.Ch2Act3, Rarity.Rare],
      [MapRegion.Rinascita, Rarity.Rare],
      [Version.V2_0, Rarity.Rare],
    ],
  },
  {
    name: "Shadow of Glory",
    tags: [
      [Misc.Quest, Rarity.Rare],
      [Quest.Ch2Act5, Rarity.Rare],
      [MapRegion.Rinascita, Rarity.Rare],
      [Version.V2_4, Rarity.Rare],
    ],
  },
  {
    name: "Flames of Heart",
    tags: [
      [Misc.Quest, Rarity.Rare],
      [Quest.Ch2Act6, Rarity.Rare],
      [MapRegion.Rinascita, Rarity.Rare],
      [Version.V2_4, Rarity.Rare],
    ],
  },
  {
    name: "By Sun's Burning Hand",
    tags: [
      [Misc.Quest, Rarity.Rare],
      [Quest.Ch2Act8, Rarity.Rare],
      [MapRegion.Rinascita, Rarity.Rare],
      [Version.V2_6, Rarity.Rare],
    ],
  },
  {
    name: "By Moon's Fated Light",
    tags: [
      [Misc.Quest, Rarity.Rare],
      [Quest.Ch2Act9, Rarity.Rare],
      [Version.V2_6, Rarity.Rare],
    ],
  },
  {
    name: "Dawn Breaks on Dark Tides",
    tags: [
      [Misc.Quest, Rarity.Rare],
      [Quest.Ch2Act11, Rarity.Rare],
      [Version.V2_7, Rarity.Rare],
      [Misc.VersionTitle, Rarity.Rare],
    ],
  },
  {
    name: "Stagnant Dawn on Wastelands",
    tags: [
      [Misc.Quest, Rarity.Rare],
      [Quest.Ch2Act12, Rarity.Rare],
      [MapRegion.Ashinohara, Rarity.Rare],
      [Version.V2_8, Rarity.Rare],
    ],
  },
  {
    name: "When the Unknown Thrums",
    tags: [
      [Misc.Quest, Rarity.Rare],
      [Quest.Ch3Prologue, Rarity.Rare],
      [MapRegion.LahaiRoi, Rarity.Rare],
      [Version.V3_0, Rarity.Rare],
    ],
  },
  {
    name: "Ode to the Second Sunrise",
    tags: [
      [Misc.Quest, Rarity.Rare],
      [Quest.Ch3Act2, Rarity.Rare],
      [MapRegion.LahaiRoi, Rarity.Rare],
      [Version.V3_0, Rarity.Rare],
    ],
  },
  {
    name: "The Star That Voyages Far",
    tags: [
      [Misc.Quest, Rarity.Rare],
      [Quest.Ch3Act3, Rarity.Rare],
      [MapRegion.LahaiRoi, Rarity.Rare],
      [Version.V3_1, Rarity.Rare],
    ],
  },
  {
    name: "The Wind Before the Storm",
    tags: [
      [Misc.Quest, Rarity.Rare],
      [Quest.Ch4Act1, Rarity.Rare],
      [MapRegion.Huanglong, Rarity.Rare],
      [Version.V3_5, Rarity.Rare],
    ],
  },
  // announced for 4.0 (Noisy Pixel, Dec 11)
  {
    name: "Rustbone's Plaint",
    tags: [
      [Misc.Quest, Rarity.Rare],
      [Quest.Ch5Act1, Rarity.Rare],
      [MapRegion.TheNewFederation, Rarity.Rare],
      [Version.V4_0, Rarity.Rare],
    ],
  },
  {
    name: "Small Wooly, Big Adventures",
    tags: [
      [Misc.Quest, Rarity.Rare],
      [Quest.Companion, Rarity.Rare],
      [Resonator.Encore, Rarity.Rare],
      [Version.V1_3, Rarity.Rare],
    ],
    aliases: ["Small Woolly, Big Adventures"],
  },
  {
    name: "Riverside Games",
    tags: [
      [Misc.Quest, Rarity.Rare],
      [Quest.Companion, Rarity.Rare],
      [Resonator.Jiyan, Rarity.Rare],
      [Version.V1_0, Rarity.Rare],
    ],
  },
  {
    name: "True Colors",
    tags: [
      [Misc.Quest, Rarity.Rare],
      [Quest.Companion, Rarity.Rare],
      [Resonator.Zhezhi, Rarity.Rare],
      [Version.V2_0, Rarity.Rare],
    ],
    aliases: ["True Colours"],
  },
  {
    name: "Starry is the Night",
    tags: [
      [Misc.Quest, Rarity.Rare],
      [Quest.Companion, Rarity.Rare],
      [Resonator.Roccia, Rarity.Rare],
      [Version.V2_0, Rarity.Rare],
    ],
  },
  {
    name: "Stand-up Master",
    tags: [[Misc.Quest, Rarity.Rare], [Quest.Daily, Rarity.Rare], [MapRegion.Huanglong, Rarity.Rare]],
    aliases: ["Crosstalk"],
  },
  {
    name: "Mountain Hunter",
    tags: [[Misc.Quest, Rarity.Rare], [Quest.Daily, Rarity.Rare], [MapRegion.Huanglong, Rarity.Rare]],
  },
  {
    name: "Margherita's Daily Special",
    tags: [[Misc.Quest, Rarity.Rare], [Quest.Daily, Rarity.Rare], [MapRegion.Rinascita, Rarity.Rare]],
    aliases: ["Margheritas Daily Special"],
  },

  {
    name: "The Bygone Shall Always Return",
    tags: [
      [Misc.Quest, Rarity.Epic],
      [Quest.Ch2Act10, Rarity.Epic],
      [Version.V2_7, Rarity.Epic],
    ],
  },
  {
    name: "A Stranger in a Strange Land",
    tags: [
      [Misc.Quest, Rarity.Epic],
      [Quest.Ch2Afterstory, Rarity.Epic],
      [Version.V2_7, Rarity.Epic],
    ],
  },
  {
    name: "Flowing Starlight in the Iris",
    tags: [
      [Misc.Quest, Rarity.Epic],
      [Quest.Ch2Segue, Rarity.Epic],
      [Version.V2_8, Rarity.Epic],
    ],
  },
  {
    name: "From the Echoes of Destruction",
    tags: [
      [Misc.Quest, Rarity.Epic],
      [Quest.Ch1Act8, Rarity.Epic],
      [MapRegion.TheBlackShores, Rarity.Epic],
      [Version.V1_3, Rarity.Epic],
    ],
  },
  {
    name: "Gold Suspended in Shadows",
    tags: [
      [Misc.Quest, Rarity.Epic],
      [Quest.Ch3Act4, Rarity.Epic],
      [Version.V3_2, Rarity.Epic],
    ],
    aliases: ["Gold Suspended in the Shadows"],
  },
  {
    name: "Starlights from Yesterdays",
    tags: [
      [Misc.Quest, Rarity.Epic],
      [Quest.Ch3Act5, Rarity.Epic],
      [MapRegion.LahaiRoi, Rarity.Epic],
      [Version.V3_3, Rarity.Epic],
    ],
    aliases: ["Starlight from Yesterday"],
  },
  {
    name: "Xuanling Sings, Storm Quelled",
    tags: [
      [Misc.Quest, Rarity.Epic],
      [Quest.Ch4Act2, Rarity.Epic],
      [MapRegion.Huanglong, Rarity.Epic],
      [Version.V3_5, Rarity.Epic],
    ],
  },
  {
    name: "Song of the Heart Sword",
    tags: [
      [Misc.Quest, Rarity.Epic],
      [Quest.Ch4Act3, Rarity.Epic],
      [Version.V3_6, Rarity.Epic],
    ],
  },
  {
    name: "Simulacrum of the Heart",
    tags: [
      [Misc.Music, Rarity.Epic],
      [Misc.Quest, Rarity.Epic],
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
      [Misc.Quest, Rarity.Epic],
      [Quest.Ch4Act5, Rarity.Epic],
      [Version.V3_8, Rarity.Epic],
    ],
  },
  {
    name: "To Mt. Firmament",
    tags: [
      [Misc.Quest, Rarity.Epic],
      [Quest.Ch1Act7, Rarity.Epic],
      [Version.V1_1, Rarity.Epic],
    ],
    aliases: ["To Mount Firmament"],
  },
  {
    name: "The Commander of Time",
    tags: [
      [Misc.Quest, Rarity.Epic],
      [Quest.Ch1Act7, Rarity.Epic],
      [Version.V1_1, Rarity.Epic],
    ],
  },
  {
    name: "Replica of Past Days",
    tags: [
      [Misc.Quest, Rarity.Epic],
      [Quest.Companion, Rarity.Epic],
      [Resonator.Jiyan, Rarity.Epic],
      [Version.V1_0, Rarity.Epic],
    ],
  },
  {
    name: "Pastures Like Old Times",
    tags: [
      [Misc.Quest, Rarity.Epic],
      [Quest.Companion, Rarity.Epic],
      [Resonator.Jiyan, Rarity.Epic],
      [Version.V1_0, Rarity.Epic],
    ],
  },
  {
    name: "Forking Paths Among the Stars",
    tags: [
      [Misc.Quest, Rarity.Epic],
      [Quest.Companion, Rarity.Epic],
      [Resonator.Camellya, Rarity.Epic],
      [Version.V1_4, Rarity.Epic],
    ],
    aliases: ["Forking Path Among the Stars"],
  },
  {
    name: "If On a Rainy Night a Family",
    tags: [
      [Misc.Quest, Rarity.Epic],
      [Quest.Companion, Rarity.Epic],
      [Resonator.Carlotta, Rarity.Epic],
      [Version.V2_0, Rarity.Epic],
    ],
  },
  {
    name: "A Blaze in the Dark",
    tags: [
      [Misc.Quest, Rarity.Epic],
      [Quest.Companion, Rarity.Epic],
      [Resonator.Zani, Rarity.Epic],
      [Version.V2_2, Rarity.Epic],
    ],
  },
  {
    name: "A Fleeting Night's Dream",
    tags: [
      [Misc.Quest, Rarity.Epic],
      [Quest.Companion, Rarity.Epic],
      [Resonator.Cantarella, Rarity.Epic],
      [Version.V2_2, Rarity.Epic],
    ],
  },
  {
    name: "Sail Day, Captain!",
    tags: [
      [Misc.Quest, Rarity.Epic],
      [Quest.Companion, Rarity.Epic],
      [Resonator.Brant, Rarity.Epic],
      [Version.V2_1, Rarity.Epic],
    ],
  },
  {
    name: "Ace Salesman",
    tags: [[Misc.Quest, Rarity.Epic], [Quest.Daily, Rarity.Epic], [MapRegion.Huanglong, Rarity.Epic]],
  },
  {
    name: "Herb Expeditioner",
    tags: [[Misc.Quest, Rarity.Epic], [Quest.Daily, Rarity.Epic], [MapRegion.Huanglong, Rarity.Epic]],
  },
  {
    name: "In the Name of Chivalry",
    tags: [[Misc.Quest, Rarity.Epic], [Quest.Daily, Rarity.Epic], [MapRegion.Huanglong, Rarity.Epic]],
  },
  {
    name: "Science Gone Mad",
    tags: [[Misc.Quest, Rarity.Epic], [Quest.Daily, Rarity.Epic], [MapRegion.Huanglong, Rarity.Epic]],
  },

  {
    name: "All That Sunlight Touches",
    tags: [
      [Misc.Quest, Rarity.Legendary],
      [Quest.Ch3Afterstory, Rarity.Legendary],
      [Version.V3_1, Rarity.Legendary],
    ],
  },
  {
    name: "Rabbit Reflected in Shades",
    tags: [
      [Misc.Quest, Rarity.Legendary],
      [Quest.Ch3Afterstory, Rarity.Legendary],
      [Version.V3_2, Rarity.Legendary],
    ],
  },
  {
    name: "Wishes in the Bell",
    tags: [
      [Misc.Quest, Rarity.Legendary],
      [Quest.Ch3Segue, Rarity.Legendary],
      [Version.V3_3, Rarity.Legendary],
    ],
  },
  {
    name: "Wishes in the Bell: Epilogue",
    tags: [
      [Misc.Quest, Rarity.Legendary],
      [Quest.Ch3Segue, Rarity.Legendary],
      [Version.V3_3, Rarity.Legendary],
    ],
  },
  {
    name: "At Dream's Edge",
    tags: [
      [Misc.Music, Rarity.Epic],
      [Misc.Quest, Rarity.Legendary, "Ch.3 episodic side story"],
      [Version.V3_4, Rarity.Legendary],
      [MusicType.Ost, Rarity.Legendary],
      [Year.Y2026, Rarity.Legendary],
    ],
  },
  {
    name: "Hidden Between the Waves",
    tags: [[Misc.Quest, Rarity.Legendary], [Quest.Main, Rarity.Legendary], [Version.V1_x, Rarity.Legendary]],
  },
  {
    name: "Daybreak at Last",
    tags: [[Misc.Quest, Rarity.Legendary], [Quest.Companion, Rarity.Legendary], [Version.V1_x, Rarity.Legendary]],
  },
  { name: "Short Days, Shorter Nights", tags: [[Misc.Quest, Rarity.Legendary], [Quest.Daily, Rarity.Legendary]] },
  {
    name: "Beneath a Melting Night Sky",
    tags: [
      [Misc.Quest, Rarity.Legendary],
      [Quest.Ch3Segue, Rarity.Legendary],
      [Version.V3_3, Rarity.Legendary],
    ],
  },
  {
    name: "We Choose the Sky",
    tags: [
      [Misc.Quest, Rarity.Legendary],
      [Quest.Ch3Segue, Rarity.Legendary],
      [Version.V3_4, Rarity.Legendary],
    ],
  },
  {
    name: "The Chant of Unseen Ties",
    tags: [
      [Misc.Quest, Rarity.Legendary],
      [Quest.Ch4Segue, Rarity.Legendary],
      [Version.V3_5, Rarity.Legendary],
    ],
  },
  {
    name: "The Nethermancer's Requiem",
    tags: [
      [Misc.Quest, Rarity.Legendary],
      [Quest.Ch4Segue, Rarity.Legendary],
      [Version.V3_6, Rarity.Legendary],
    ],
  },
  {
    name: "Dreamweaver's Ascent",
    tags: [
      [Misc.Quest, Rarity.Legendary],
      [Quest.Ch1Act7, Rarity.Legendary],
      [Version.V1_1, Rarity.Legendary],
    ],
  },
  {
    name: "Road of Pilgrimage",
    tags: [
      [Misc.Quest, Rarity.Legendary],
      [Quest.Ch1Act7, Rarity.Legendary],
      [Version.V1_1, Rarity.Legendary],
    ],
  },
  {
    name: "When the Snow Clears",
    tags: [
      [Misc.Quest, Rarity.Legendary],
      [Quest.Ch1Act7, Rarity.Legendary],
      [Version.V1_1, Rarity.Legendary],
    ],
  },
  {
    name: "Truthseeker's Pass",
    tags: [
      [Misc.Quest, Rarity.Legendary],
      [Quest.Ch1Act7, Rarity.Legendary],
      [Version.V1_1, Rarity.Legendary],
    ],
  },
  {
    name: "First Encounter with Yi'hu",
    tags: [
      [Misc.Quest, Rarity.Legendary],
      [Quest.Daily, Rarity.Legendary],
      [MapRegion.Huanglong, Rarity.Legendary],
    ],
  },
  {
    name: "Tacit Partnership",
    tags: [[Misc.Quest, Rarity.Legendary], [Quest.Daily, Rarity.Legendary], [MapRegion.Huanglong, Rarity.Legendary]],
  },
  {
    name: "Later in the Story",
    tags: [
      [Misc.Quest, Rarity.Legendary],
      [Quest.Daily, Rarity.Legendary],
      [MapRegion.Huanglong, Rarity.Legendary],
    ],
  },
  {
    name: "Third-Rate Painter",
    tags: [[Misc.Quest, Rarity.Legendary], [Quest.Daily, Rarity.Legendary], [MapRegion.Huanglong, Rarity.Legendary]],
  },
  {
    name: "Mianloong Chamber",
    tags: [
      [Misc.Quest, Rarity.Legendary],
      [Quest.Ch1Act7, Rarity.Legendary],
      [MapRegion.Huanglong, Rarity.Legendary],
      [Version.V1_1, Rarity.Legendary],
    ],
  },

  // the Jinzhou daily everyone ran, whose meme of a title no one thinks of as a quest's
  {
    name: "Save the World? Save the Cat!",
    tags: [[Misc.Quest, Rarity.Wuwillion], [Quest.Daily, Rarity.Wuwillion], [MapRegion.Huanglong, Rarity.Wuwillion]],
    aliases: ["Save the Cat"],
  },
];
