import type { Answer } from "../answer.js";
import { Kind, Rarity, Resonator, SkillTrait, SkillType } from "../tags.js";

export const LIBERATIONS: Answer[] = [
  // released resonators only (no beta): names off nanoka 4.0.3, aliases off phrololab's kits
  {
    name: "Deadening Abyss",
    tags: [
      [Kind.Skill, Rarity.Common],
      [SkillType.Liberation, Rarity.Common],
      [Resonator.RoverHavoc, Rarity.Common],
      [SkillTrait.BigHit, Rarity.Common],
    ],
  },
  {
    name: "Echoing Orchestra",
    tags: [
      [Kind.Skill, Rarity.Common],
      [SkillType.Liberation, Rarity.Common],
      [Resonator.RoverSpectro, Rarity.Common],
      [SkillTrait.BigHit, Rarity.Common],
    ],
  },
  {
    name: "Omega Storm",
    tags: [
      [Kind.Skill, Rarity.Common],
      [SkillType.Liberation, Rarity.Common],
      [Resonator.RoverAero, Rarity.Common],
      [SkillTrait.BigHit, Rarity.Rare],
    ],
  },
  {
    name: "Ultimate Tactics",
    tags: [
      [Kind.Skill, Rarity.Common],
      [SkillType.Liberation, Rarity.Common],
      [Resonator.RoverElectro, Rarity.Common],
      [SkillTrait.BigHit, Rarity.Common],
    ],
  },
  {
    name: "Cosmos Rave",
    tags: [[Kind.Skill, Rarity.Common], [SkillType.Liberation, Rarity.Common], [Resonator.Encore, Rarity.Common]],
  },
  {
    name: "Purge of Light",
    tags: [
      [Kind.Skill, Rarity.Common],
      [SkillType.Liberation, Rarity.Common],
      [Resonator.Jinhsi, Rarity.Common],
      [SkillTrait.BigHit, Rarity.Common],
    ],
  },
  {
    name: "End Loop",
    tags: [[Kind.Skill, Rarity.Common], [SkillType.Liberation, Rarity.Common], [Resonator.Shorekeeper, Rarity.Common]],
  },
  {
    name: "Fervor Efflorescent",
    tags: [
      [Kind.Skill, Rarity.Common],
      [SkillType.Liberation, Rarity.Common],
      [Resonator.Camellya, Rarity.Common],
      [SkillTrait.BigHit, Rarity.Common],
    ],
  },
  {
    name: "Emerald Storm - Prelude",
    tags: [[Kind.Skill, Rarity.Common], [SkillType.Liberation, Rarity.Common], [Resonator.Jiyan, Rarity.Common]],
    aliases: ["Emerald Storm"],
  },
  {
    name: "Radiance of Fealty",
    tags: [
      [Kind.Skill, Rarity.Common],
      [SkillType.Liberation, Rarity.Common],
      [Resonator.Changli, Rarity.Common],
      [SkillTrait.BigHit, Rarity.Common],
    ],
  },

  {
    name: "Era of New Wave",
    tags: [
      [Kind.Skill, Rarity.Uncommon],
      [SkillType.Liberation, Rarity.Common],
      [Resonator.Carlotta, Rarity.Uncommon],
      [SkillTrait.BigHit, Rarity.Epic, "with buff +80% DMG Multiplier"],
    ],
  },
  {
    name: "Death Knell",
    tags: [[Kind.Skill, Rarity.Rare], [SkillType.Liberation, Rarity.Rare], [Resonator.Carlotta, Rarity.Rare]],
  },
  {
    name: "Thundering Wrath",
    tags: [
      [Kind.Skill, Rarity.Uncommon],
      [SkillType.Liberation, Rarity.Common],
      [Resonator.Yinlin, Rarity.Uncommon],
      [SkillTrait.BigHit, Rarity.Common],
    ],
  },
  {
    name: "Arboreal Flourish",
    tags: [[Kind.Skill, Rarity.Uncommon], [SkillType.Liberation, Rarity.Common], [Resonator.Verina, Rarity.Uncommon]],
  },
  {
    name: "Waltz of Forsaken Depths",
    tags: [
      [Kind.Skill, Rarity.Uncommon],
      [SkillType.Liberation, Rarity.Common],
      [Resonator.Phrolova, Rarity.Uncommon],
    ],
  },
  {
    name: "Curtain Call",
    tags: [[Kind.Skill, Rarity.Epic], [SkillType.Liberation, Rarity.Epic], [Resonator.Phrolova, Rarity.Epic]],
  },
  {
    name: "A Knight's Heartfelt Prayers",
    tags: [
      [Kind.Skill, Rarity.Uncommon],
      [SkillType.Liberation, Rarity.Common],
      [Resonator.Cartethyia, Rarity.Uncommon],
    ],
  },
  {
    name: "Blade of Howling Squall",
    tags: [
      [Kind.Skill, Rarity.Uncommon],
      [SkillType.Liberation, Rarity.Common],
      [Resonator.Cartethyia, Rarity.Uncommon],
    ],
  },
  {
    name: "Between Dawn and Dusk",
    tags: [[Kind.Skill, Rarity.Uncommon], [SkillType.Liberation, Rarity.Common], [Resonator.Zani, Rarity.Uncommon]],
  },
  {
    name: "Rekindle",
    tags: [[Kind.Skill, Rarity.Rare], [SkillType.Liberation, Rarity.Rare], [Resonator.Zani, Rarity.Rare]],
  },
  {
    name: "Sunward Conquest",
    tags: [
      [Kind.Skill, Rarity.Uncommon],
      [SkillType.Liberation, Rarity.Common],
      [Resonator.Augusta, Rarity.Uncommon],
    ],
  },
  {
    name: "Beneath Lunar Tides",
    tags: [
      [Kind.Skill, Rarity.Uncommon],
      [SkillType.Liberation, Rarity.Common],
      [Resonator.Iuno, Rarity.Uncommon],
      [SkillTrait.BigHit, Rarity.Common],
    ],
  },
  {
    name: "Moment of Nihility",
    tags: [
      [Kind.Skill, Rarity.Uncommon],
      [SkillType.Liberation, Rarity.Common],
      [Resonator.Chisa, Rarity.Uncommon],
      [SkillTrait.BigHit, Rarity.Common],
    ],
  },
  {
    name: "Strive: Lion's Vigor",
    tags: [
      [Kind.Skill, Rarity.Uncommon],
      [SkillType.Liberation, Rarity.Uncommon],
      [Resonator.Lingyang, Rarity.Uncommon],
    ],
  },
  {
    name: "Netrunner",
    tags: [[Kind.Skill, Rarity.Uncommon], [SkillType.Liberation, Rarity.Rare], [Resonator.Lucy, Rarity.Uncommon]],
  },

  {
    name: "Living Canvas",
    tags: [[Kind.Skill, Rarity.Rare], [SkillType.Liberation, Rarity.Rare], [Resonator.Zhezhi, Rarity.Rare]],
  },
  {
    name: "Dawn of Enlightenment",
    tags: [[Kind.Skill, Rarity.Rare], [SkillType.Liberation, Rarity.Rare], [Resonator.Phoebe, Rarity.Rare]],
  },
  {
    name: "Cogitation Model",
    tags: [
      [Kind.Skill, Rarity.Rare],
      [SkillType.Liberation, Rarity.Rare],
      [Resonator.XiangliYao, Rarity.Rare],
      [SkillTrait.BigHit, Rarity.Common],
    ],
  },
  {
    name: "Commedia Improvviso!",
    tags: [
      [Kind.Skill, Rarity.Rare],
      [SkillType.Liberation, Rarity.Rare],
      [Resonator.Roccia, Rarity.Rare],
      [SkillTrait.BigHit, Rarity.Rare],
    ],
    aliases: ["Commedia Improvviso"],
  },
  {
    name: "Singer's Triple Cadenza",
    tags: [[Kind.Skill, Rarity.Rare], [SkillType.Liberation, Rarity.Rare], [Resonator.Ciaccona, Rarity.Rare]],
  },
  {
    name: "Beneath the Sea",
    tags: [[Kind.Skill, Rarity.Rare], [SkillType.Liberation, Rarity.Rare], [Resonator.Cantarella, Rarity.Rare]],
  },
  {
    name: "Glacial Gaze",
    tags: [
      [Kind.Skill, Rarity.Rare],
      [SkillType.Liberation, Rarity.Rare],
      [Resonator.Sanhua, Rarity.Rare],
      [SkillTrait.BigHit, Rarity.Common],
    ],
  },
  {
    name: "Phantom Etching",
    tags: [
      [Kind.Skill, Rarity.Rare],
      [SkillType.Liberation, Rarity.Rare],
      [Resonator.Calcharo, Rarity.Rare],
      [SkillTrait.BigHit, Rarity.Rare],
    ],
  },
  {
    name: "Violent Finale",
    tags: [[Kind.Skill, Rarity.Rare], [SkillType.Liberation, Rarity.Rare], [Resonator.Mortefi, Rarity.Rare]],
  },
  {
    name: "Towards the Daybreak",
    tags: [[Kind.Skill, Rarity.Rare], [SkillType.Liberation, Rarity.Rare], [Resonator.Aemeath, Rarity.Rare]],
    aliases: ["Heavenfall Edict"],
  },
  {
    name: "Party 'til Dawn!",
    tags: [[Kind.Skill, Rarity.Rare], [SkillType.Liberation, Rarity.Rare], [Resonator.Rebecca, Rarity.Rare]],
  },

  {
    name: "Fire-Kissed Glory",
    tags: [
      [Kind.Skill, Rarity.Epic],
      [SkillType.Liberation, Rarity.Epic],
      [Resonator.Lupa, Rarity.Epic],
      [SkillTrait.BigHit, Rarity.Rare],
    ],
  },
  {
    name: "To the Horizon",
    tags: [
      [Kind.Skill, Rarity.Epic],
      [SkillType.Liberation, Rarity.Epic],
      [Resonator.Brant, Rarity.Epic],
      [SkillTrait.BigHit, Rarity.Rare],
    ],
  },
  {
    name: "Hellfire Absolution",
    tags: [
      [Kind.Skill, Rarity.Epic],
      [SkillType.Liberation, Rarity.Epic],
      [Resonator.Galbrena, Rarity.Epic],
      [SkillTrait.BigHit, Rarity.Rare],
    ],
  },
  {
    name: "Crimson Bloom",
    tags: [
      [Kind.Skill, Rarity.Epic],
      [SkillType.Liberation, Rarity.Epic],
      [Resonator.Danjin, Rarity.Epic],
      [SkillTrait.BigHit, Rarity.Rare],
    ],
  },
  {
    name: "Critical Protocol",
    tags: [
      [Kind.Skill, Rarity.Epic],
      [SkillType.Liberation, Rarity.Epic],
      [Resonator.Mornye, Rarity.Epic],
      [SkillTrait.BigHit, Rarity.Rare],
    ],
  },
  {
    name: "Wind Spirals",
    tags: [[Kind.Skill, Rarity.Epic], [SkillType.Liberation, Rarity.Epic], [Resonator.Yangyang, Rarity.Epic]],
  },
  {
    name: "Momentary Union",
    tags: [[Kind.Skill, Rarity.Epic], [SkillType.Liberation, Rarity.Epic], [Resonator.Baizhi, Rarity.Epic]],
  },
  {
    name: "Prismatic Overblast",
    tags: [
      [Kind.Skill, Rarity.Epic],
      [SkillType.Liberation, Rarity.Epic],
      [Resonator.Lynae, Rarity.Epic],
      [SkillTrait.BigHit, Rarity.Rare],
    ],
  },
  {
    name: "Sundering Strike",
    tags: [
      [Kind.Skill, Rarity.Epic],
      [SkillType.Liberation, Rarity.Epic],
      [Resonator.Qiuyuan, Rarity.Epic],
      [SkillTrait.BigHit, Rarity.Rare],
    ],
  },
  {
    name: "Where Trust Leads Me!",
    tags: [
      [Kind.Skill, Rarity.Epic],
      [SkillType.Liberation, Rarity.Epic],
      [Resonator.Sigrika, Rarity.Epic],
      [SkillTrait.BigHit, Rarity.Rare],
    ],
    aliases: ["Where Trust Leads Me"],
  },
  {
    name: "Final Act",
    tags: [
      [Kind.Skill, Rarity.Epic],
      [SkillType.Liberation, Rarity.Epic],
      [Resonator.Denia, Rarity.Epic],
      [SkillTrait.BigHit, Rarity.Rare],
    ],
  },
  {
    name: "Foreclaiming",
    tags: [[Kind.Skill, Rarity.Epic], [SkillType.Liberation, Rarity.Epic], [Resonator.Hiyuki, Rarity.Epic]],
  },
  {
    name: "Foreclaiming: Inward Vision",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillType.Liberation, Rarity.Legendary],
      [Resonator.Hiyuki, Rarity.Legendary],
    ],
    aliases: ["Inward Vision"],
  },
  {
    name: "Hush of a Thousand Voices",
    tags: [
      [Kind.Skill, Rarity.Epic],
      [SkillType.Liberation, Rarity.Epic],
      [Resonator.YangyangXuanling, Rarity.Epic],
      [SkillTrait.BigHit, Rarity.Rare],
    ],
  },
  {
    name: "Blazing Flames",
    tags: [[Kind.Skill, Rarity.Epic], [SkillType.Liberation, Rarity.Epic], [Resonator.Chixia, Rarity.Epic]],
  },

  {
    name: "Flower in the Mist",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillType.Liberation, Rarity.Legendary],
      [Resonator.Aalto, Rarity.Legendary],
    ],
  },
  {
    name: "Unmovable",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillType.Liberation, Rarity.Legendary],
      [Resonator.Taoqi, Rarity.Legendary],
    ],
  },
  {
    name: "Purification Force Field",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillType.Liberation, Rarity.Legendary],
      [Resonator.Jianxin, Rarity.Legendary],
      [SkillTrait.BigHit, Rarity.Legendary],
    ],
  },
  {
    name: "Rewritten in Winter's Margins",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillType.Liberation, Rarity.Legendary],
      [Resonator.LuukHerssen, Rarity.Legendary],
      [SkillTrait.BigHit, Rarity.Rare],
    ],
  },
  {
    name: "Umbral Canopy: Miasma Lock",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillType.Liberation, Rarity.Legendary],
      [Resonator.Suoming, Rarity.Legendary],
      [SkillTrait.BigHit, Rarity.Rare],
    ],
    aliases: ["Miasma Lock"],
  },
  {
    name: "Flashing Thunder Spell",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillType.Liberation, Rarity.Legendary],
      [Resonator.Buling, Rarity.Legendary],
    ],
  },
  {
    name: "Flashing Thunder Spell: Harmony",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillType.Liberation, Rarity.Legendary],
      [SkillTrait.EnhancedLiberation, Rarity.Legendary],
      [Resonator.Buling, Rarity.Legendary],
    ],
    aliases: ["Flashing Thunder Spell - Harmony"],
  },
  {
    name: "Billows Beneath Heaven",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillType.Liberation, Rarity.Legendary],
      [Resonator.Qingxiao, Rarity.Legendary],
      [SkillTrait.BigHit, Rarity.Rare],
    ],
  },
  {
    name: "Burial of Thousand Souls",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillType.Liberation, Rarity.Legendary],
      [Resonator.Jingran, Rarity.Legendary],
      [SkillTrait.BigHit, Rarity.Rare],
    ],
  },
  {
    name: "Song of Thoroughfare",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillType.Liberation, Rarity.Legendary],
      [Resonator.Suisui, Rarity.Legendary],
    ],
  },
  {
    name: "Fortune's Favor",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillType.Liberation, Rarity.Legendary],
      [Resonator.Youhu, Rarity.Legendary],
    ],
  },
  {
    name: "Squeakie Express",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillType.Liberation, Rarity.Legendary],
      [Resonator.Lumi, Rarity.Legendary],
    ],
  },
  {
    name: "Clear As Day",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillType.Liberation, Rarity.Legendary],
      [Resonator.Lucilla, Rarity.Legendary],
    ],
  },
  {
    name: "Into the Dream Cradle",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillType.Liberation, Rarity.Legendary],
      [Resonator.Lily, Rarity.Legendary],
    ],
  },
  {
    name: "Nexus Alight",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillType.Liberation, Rarity.Legendary],
      [Resonator.Hsin, Rarity.Legendary],
    ],
    aliases: ["Formshift"],
  },

  {
    name: "Blazing Might",
    tags: [
      [Kind.Skill, Rarity.Wuwillion],
      [SkillType.Liberation, Rarity.Wuwillion],
      [Resonator.Yuanwu, Rarity.Wuwillion],
    ],
  },
];
