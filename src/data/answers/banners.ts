import type { Answer } from "../answer.js";
import { Kind, Rarity, Resonator, Version } from "../tags.js";

// every Convene's title through 3.8 (the fandom wiki's Convene/List): featured, Reverbs, standard and new players',
// the weapon ones as one; a rerun keeps its title, so a banner lists each version it ran in
export const BANNERS: Answer[] = [
  {
    name: "Prevail the Lasting Night",
    tags: [
      [Kind.Banner, Rarity.Legendary],
      [Version.V1_0, Rarity.Legendary],
      [Version.V1_3, Rarity.Legendary],
      [Version.V2_3, Rarity.Legendary],
      [Resonator.Jiyan, Rarity.Legendary],
    ],
  },
  {
    name: "When Thunder Pours",
    tags: [
      [Kind.Banner, Rarity.Legendary],
      [Version.V1_0, Rarity.Legendary],
      [Version.V1_4, Rarity.Legendary],
      [Version.V2_3, Rarity.Legendary],
      [Resonator.Yinlin, Rarity.Legendary],
    ],
  },
  {
    name: "Thawborn Renewal",
    tags: [
      [Kind.Banner, Rarity.Legendary],
      [Version.V1_1, Rarity.Legendary],
      [Version.V2_0, Rarity.Legendary],
      [Version.V2_3, Rarity.Legendary],
      [Resonator.Jinhsi, Rarity.Legendary],
    ],
  },
  {
    name: "Vermillion's Ploy",
    tags: [
      [Kind.Banner, Rarity.Legendary],
      [Version.V1_1, Rarity.Legendary],
      [Version.V2_1, Rarity.Legendary],
      [Version.V2_3, Rarity.Legendary],
      [Resonator.Changli, Rarity.Legendary],
    ],
  },
  {
    name: "Celestial Revelation",
    tags: [
      [Kind.Banner, Rarity.Legendary],
      [Version.V1_2, Rarity.Legendary],
      [Version.V1_4, Rarity.Legendary],
      [Version.V2_3, Rarity.Legendary],
      [Resonator.XiangliYao, Rarity.Legendary],
    ],
  },
  {
    name: "Chromatic Prose",
    tags: [
      [Kind.Banner, Rarity.Legendary],
      [Version.V1_2, Rarity.Legendary],
      [Version.V2_0, Rarity.Legendary],
      [Version.V2_3, Rarity.Legendary],
      [Resonator.Zhezhi, Rarity.Legendary],
    ],
  },
  {
    name: "Till the Sea Turns Clear",
    tags: [
      [Kind.Banner, Rarity.Legendary],
      [Version.V1_3, Rarity.Legendary],
      [Version.V2_2, Rarity.Legendary],
      [Version.V2_6, Rarity.Legendary],
      [Resonator.Shorekeeper, Rarity.Legendary],
    ],
  },
  {
    name: "End of Lost Trail",
    tags: [
      [Kind.Banner, Rarity.Legendary],
      [Version.V1_4, Rarity.Legendary],
      [Version.V2_2, Rarity.Legendary],
      [Resonator.Camellya, Rarity.Legendary],
    ],
  },
  {
    name: "Stage in the Box",
    tags: [
      [Kind.Banner, Rarity.Legendary],
      [Version.V2_0, Rarity.Legendary],
      [Version.V2_3, Rarity.Legendary],
      [Version.V2_5, Rarity.Legendary],
      [Resonator.Roccia, Rarity.Legendary],
    ],
  },
  {
    name: "When Silence Tolls",
    tags: [
      [Kind.Banner, Rarity.Legendary],
      [Version.V2_0, Rarity.Legendary],
      [Version.V2_3, Rarity.Legendary],
      [Version.V2_6, Rarity.Legendary],
      [Resonator.Carlotta, Rarity.Legendary],
    ],
  },
  {
    name: "Blaze Across the Deep",
    tags: [
      [Kind.Banner, Rarity.Legendary],
      [Version.V2_1, Rarity.Legendary],
      [Version.V2_3, Rarity.Legendary],
      [Version.V2_5, Rarity.Legendary],
      [Resonator.Brant, Rarity.Legendary],
    ],
  },
  {
    name: "With Hushed Whispers",
    tags: [
      [Kind.Banner, Rarity.Legendary],
      [Version.V2_1, Rarity.Legendary],
      [Version.V2_3, Rarity.Legendary],
      [Version.V2_8, Rarity.Legendary],
      [Version.V3_2, Rarity.Legendary],
      [Resonator.Phoebe, Rarity.Legendary],
    ],
  },
  {
    name: "Neptune's Lullaby",
    tags: [
      [Kind.Banner, Rarity.Legendary],
      [Version.V2_2, Rarity.Legendary],
      [Version.V2_5, Rarity.Legendary],
      [Version.V2_8, Rarity.Legendary],
      [Resonator.Cantarella, Rarity.Legendary],
    ],
  },
  {
    name: "Through Verses and Rhythms",
    tags: [
      [Kind.Banner, Rarity.Legendary],
      [Version.V2_3, Rarity.Legendary],
      [Version.V2_6, Rarity.Legendary],
      [Version.V3_0, Rarity.Legendary],
      [Resonator.Ciaccona, Rarity.Legendary],
    ],
  },
  {
    name: "Between Light and Shadow",
    tags: [
      [Kind.Banner, Rarity.Legendary],
      [Version.V2_3, Rarity.Legendary],
      [Version.V2_7, Rarity.Legendary],
      [Version.V3_2, Rarity.Legendary],
      [Resonator.Zani, Rarity.Legendary],
    ],
  },
  {
    name: "Roar of Triumph",
    tags: [
      [Kind.Banner, Rarity.Legendary],
      [Version.V2_4, Rarity.Legendary],
      [Version.V2_7, Rarity.Legendary],
      [Version.V3_1, Rarity.Legendary],
      [Resonator.Lupa, Rarity.Legendary],
    ],
  },
  {
    name: "Dance in the Storm's Wake",
    tags: [
      [Kind.Banner, Rarity.Legendary],
      [Version.V2_4, Rarity.Legendary],
      [Version.V3_0, Rarity.Legendary],
      [Version.V3_4, Rarity.Legendary],
      [Resonator.Cartethyia, Rarity.Legendary],
    ],
  },
  {
    name: "Requiem Without End",
    tags: [
      [Kind.Banner, Rarity.Legendary],
      [Version.V2_5, Rarity.Legendary],
      [Version.V2_8, Rarity.Legendary],
      [Version.V3_3, Rarity.Legendary],
      [Resonator.Phrolova, Rarity.Legendary],
    ],
  },
  {
    name: "Eternal Radiance on the Crown",
    tags: [
      [Kind.Banner, Rarity.Legendary],
      [Version.V2_6, Rarity.Legendary],
      [Version.V3_0, Rarity.Legendary],
      [Resonator.Augusta, Rarity.Legendary],
    ],
  },
  {
    name: "Across Time's Waxes and Wanes",
    tags: [
      [Kind.Banner, Rarity.Legendary],
      [Version.V2_6, Rarity.Legendary],
      [Version.V3_0, Rarity.Legendary],
      [Version.V3_3, Rarity.Legendary],
      [Version.V3_7, Rarity.Legendary],
      [Resonator.Iuno, Rarity.Legendary],
    ],
  },
  {
    name: "From Ashes",
    tags: [
      [Kind.Banner, Rarity.Legendary],
      [Version.V2_7, Rarity.Legendary],
      [Version.V3_1, Rarity.Legendary],
      [Resonator.Galbrena, Rarity.Legendary],
    ],
  },
  {
    name: "Wanderer Knows No Far and Near",
    tags: [
      [Kind.Banner, Rarity.Uncommon],
      [Version.V2_7, Rarity.Uncommon],
      [Version.V3_2, Rarity.Uncommon],
      [Version.V3_8, Rarity.Uncommon],
      [Resonator.Qiuyuan, Rarity.Uncommon],
    ],
  },
  {
    name: "Horizon of Dawnbreak",
    tags: [
      [Kind.Banner, Rarity.Legendary],
      [Version.V2_8, Rarity.Legendary],
      [Version.V3_1, Rarity.Legendary],
      [Version.V3_3, Rarity.Legendary],
      [Version.V3_7, Rarity.Legendary],
      [Resonator.Chisa, Rarity.Legendary],
    ],
  },
  {
    name: "Undefined Spectrum",
    tags: [
      [Kind.Banner, Rarity.Legendary],
      [Version.V3_0, Rarity.Legendary],
      [Version.V3_2, Rarity.Legendary],
      [Version.V3_5, Rarity.Legendary],
      [Version.V3_7, Rarity.Legendary],
      [Resonator.Lynae, Rarity.Legendary],
    ],
  },
  {
    name: "Distant May the Starlights Be",
    tags: [
      [Kind.Banner, Rarity.Legendary],
      [Version.V3_0, Rarity.Legendary],
      [Version.V3_3, Rarity.Legendary],
      [Version.V3_6, Rarity.Legendary],
      [Resonator.Mornye, Rarity.Legendary],
    ],
  },
  {
    name: "Take Flight in Spring",
    tags: [
      [Kind.Banner, Rarity.Legendary],
      [Version.V3_1, Rarity.Legendary],
      [Version.V3_5, Rarity.Legendary],
      [Resonator.Aemeath, Rarity.Legendary],
    ],
  },
  {
    name: "When Winter Thaws",
    tags: [
      [Kind.Banner, Rarity.Legendary],
      [Version.V3_1, Rarity.Legendary],
      [Version.V3_5, Rarity.Legendary],
      [Resonator.LuukHerssen, Rarity.Legendary],
    ],
  },
  {
    name: "When the Runes Glitter",
    tags: [
      [Kind.Banner, Rarity.Uncommon],
      [Version.V3_2, Rarity.Uncommon],
      [Version.V3_8, Rarity.Uncommon],
      [Resonator.Sigrika, Rarity.Uncommon],
    ],
  },
  {
    name: "False Promise for Tomorrow",
    tags: [
      [Kind.Banner, Rarity.Legendary],
      [Version.V3_3, Rarity.Legendary],
      [Version.V3_6, Rarity.Legendary],
      [Resonator.Denia, Rarity.Legendary],
    ],
  },
  {
    name: "Thousand Futures Mirrored in Snow",
    tags: [
      [Kind.Banner, Rarity.Uncommon],
      [Version.V3_3, Rarity.Uncommon],
      [Version.V3_6, Rarity.Uncommon],
      [Version.V3_8, Rarity.Uncommon],
      [Resonator.Hiyuki, Rarity.Uncommon],
    ],
  },
  {
    name: "Dreaming Upon the Moon",
    tags: [[Kind.Banner, Rarity.Legendary], [Version.V3_4, Rarity.Legendary], [Resonator.Lucy, Rarity.Legendary]],
  },
  {
    name: "Rekindled Embers of Rage",
    tags: [[Kind.Banner, Rarity.Legendary], [Version.V3_4, Rarity.Legendary], [Resonator.Rebecca, Rarity.Legendary]],
  },
  {
    name: "Tomorrow in the Frame",
    tags: [
      [Kind.Banner, Rarity.Legendary],
      [Version.V3_4, Rarity.Legendary],
      [Version.V3_7, Rarity.Legendary],
      [Resonator.Lucilla, Rarity.Legendary],
    ],
  },
  {
    name: "Blessings From Dewy Winds",
    tags: [
      [Kind.Banner, Rarity.Uncommon],
      [Version.V3_5, Rarity.Uncommon],
      [Version.V3_8, Rarity.Uncommon],
      [Resonator.Suisui, Rarity.Uncommon],
    ],
  },
  {
    name: "Voices on Azure Feathers",
    tags: [
      [Kind.Banner, Rarity.Uncommon],
      [Version.V3_5, Rarity.Uncommon],
      [Version.V3_8, Rarity.Uncommon],
      [Resonator.YangyangXuanling, Rarity.Uncommon],
    ],
  },
  {
    name: "Where Santu Beckons",
    tags: [[Kind.Banner, Rarity.Legendary], [Version.V3_6, Rarity.Legendary], [Resonator.Jingran, Rarity.Legendary]],
  },
  {
    name: "Wind of Transcendence",
    tags: [[Kind.Banner, Rarity.Legendary], [Version.V3_6, Rarity.Legendary], [Resonator.Qingxiao, Rarity.Legendary]],
  },
  {
    name: "As Full as Tonight, Forever",
    tags: [[Kind.Banner, Rarity.Legendary], [Version.V3_7, Rarity.Legendary], [Resonator.Hsin, Rarity.Legendary]],
  },
  {
    name: "Nine Deaths, One Unbent Heart",
    tags: [[Kind.Banner, Rarity.Legendary], [Version.V3_7, Rarity.Legendary], [Resonator.Suoming, Rarity.Legendary]],
  },
  {
    name: "Bloom of Yesterday's Dreamsoil",
    tags: [[Kind.Banner, Rarity.Uncommon], [Version.V3_8, Rarity.Uncommon], [Resonator.Lily, Rarity.Uncommon]],
  },
  // every featured weapon's Convene, one answer: its title less the weapon
  {
    name: "Absolute Pulsation",
    tags: [[Kind.Banner, Rarity.Uncommon, "featured weapons"], [Version.V1_0, Rarity.Uncommon]],
  },
  {
    name: "Starpath Reverbs",
    tags: [
      [Kind.Banner, Rarity.Common],
      [Version.V3_5, Rarity.Common],
      [Resonator.Jiyan, Rarity.Common],
      [Resonator.Yinlin, Rarity.Common],
      [Resonator.Jinhsi, Rarity.Common],
      [Resonator.Changli, Rarity.Common],
      [Resonator.Zhezhi, Rarity.Common],
      [Resonator.XiangliYao, Rarity.Common],
    ],
  },
  {
    name: "Tideforge Reverbs",
    tags: [
      [
        Kind.Banner, Rarity.Common,
        "Verdant Summit, Stringmaster, Ages of Harvest, Blazing Brilliance, Rime-Draped Sprouts, Verity's Handle",
      ],
      [Version.V3_5, Rarity.Common],
    ],
  },
  {
    name: "Starpath Reverbs II",
    tags: [
      [Kind.Banner, Rarity.Common],
      [Version.V3_8, Rarity.Common],
      [Resonator.Camellya, Rarity.Common],
      [Resonator.Roccia, Rarity.Common],
      [Resonator.Phoebe, Rarity.Common],
      [Resonator.Brant, Rarity.Common],
    ],
    aliases: ["Reverb"],
  },
  {
    name: "Tideforge Reverbs II",
    tags: [
      [
        Kind.Banner, Rarity.Common,
        "Red Spring, Tragicomedy, Luminous Hymn, Unflickering Valor",
      ],
      [Version.V3_8, Rarity.Common],
    ],
  },
  // listed by name only on the wiki's Convene page, with no dates
  {
    name: "New Voyage Companions",
    tags: [[Kind.Banner, Rarity.Rare]],
  },
  {
    name: "New Voyage Arms",
    tags: [[Kind.Banner, Rarity.Rare]],
  },
  {
    name: "Tidal Chorus",
    tags: [[Kind.Banner, Rarity.Rare, "standard resonator banner"], [Version.V1_0, Rarity.Rare]],
    aliases: ["Standard Resonator Convene", "Standard Convene"],
  },
  {
    name: "Winter Brume: Broadblade",
    tags: [[Kind.Banner, Rarity.Epic, "standard weapon banner, Lustrous Razor"], [Version.V1_0, Rarity.Epic]],
  },
  {
    name: "Winter Brume: Gauntlets",
    tags: [[Kind.Banner, Rarity.Epic, "standard weapon banner, Abyss Surges"], [Version.V1_0, Rarity.Epic]],
  },
  {
    name: "Winter Brume: Pistols",
    tags: [[Kind.Banner, Rarity.Epic, "standard weapon banner, Static Mist"], [Version.V1_0, Rarity.Epic]],
  },
  {
    name: "Winter Brume: Rectifier",
    tags: [[Kind.Banner, Rarity.Epic, "standard weapon banner, Cosmic Ripples"], [Version.V1_0, Rarity.Epic]],
  },
  {
    name: "Winter Brume: Sword",
    tags: [[Kind.Banner, Rarity.Epic, "standard weapon banner, Emerald of Genesis"], [Version.V1_0, Rarity.Epic]],
  },
  {
    name: "Synth Armament: Broadblade",
    tags: [[Kind.Banner, Rarity.Epic, "standard weapon banner, Radiance Cleaver"], [Version.V3_0, Rarity.Epic]],
  },
  {
    name: "Synth Armament: Gauntlets",
    tags: [[Kind.Banner, Rarity.Epic, "standard weapon banner, Pulsation Bracer"], [Version.V3_0, Rarity.Epic]],
  },
  {
    name: "Synth Armament: Pistols",
    tags: [[Kind.Banner, Rarity.Epic, "standard weapon banner, Phasic Homogenizer"], [Version.V3_0, Rarity.Epic]],
  },
  {
    name: "Synth Armament: Rectifier",
    tags: [[Kind.Banner, Rarity.Epic, "standard weapon banner, Boson Astrolabe"], [Version.V3_0, Rarity.Epic]],
  },
  {
    name: "Synth Armament: Sword",
    tags: [[Kind.Banner, Rarity.Epic, "standard weapon banner, Laser Shearer"], [Version.V3_0, Rarity.Epic]],
  },
  {
    name: "Beginner's Choice Convene",
    tags: [[Kind.Banner, Rarity.Common, "new players"], [Version.V1_0, Rarity.Common]],
    aliases: ["Beginner's Choice"],
  },
  {
    name: "Cleansing Reflections",
    tags: [
      [Kind.Banner, Rarity.Legendary, "newbie"],
      [Version.V1_0, Rarity.Legendary],
      [Resonator.Jianxin, Rarity.Legendary],
    ],
  },
  {
    name: "Frosty Gusto",
    tags: [
      [Kind.Banner, Rarity.Legendary, "newbie"],
      [Version.V1_0, Rarity.Legendary],
      [Resonator.Lingyang, Rarity.Legendary],
    ],
  },
  {
    name: "Nature Calling",
    tags: [
      [Kind.Banner, Rarity.Legendary, "newbie"],
      [Version.V1_0, Rarity.Legendary],
      [Resonator.Verina, Rarity.Legendary],
    ],
  },
  {
    name: "Phantom Hunters",
    tags: [
      [Kind.Banner, Rarity.Legendary, "newbie"],
      [Version.V1_0, Rarity.Legendary],
      [Resonator.Calcharo, Rarity.Legendary],
    ],
  },
  {
    name: "Utterance of Marvels",
    tags: [[Kind.Banner, Rarity.Rare, "50 pity, 20% discount"], [Version.V1_0, Rarity.Rare]],
  },
  {
    name: "Wooly-counting Game",
    tags: [
      [Kind.Banner, Rarity.Wuwillion, "newbie"],
      [Version.V1_0, Rarity.Wuwillion],
      [Resonator.Encore, Rarity.Wuwillion],
    ],
  },
];
