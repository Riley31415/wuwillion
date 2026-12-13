import type { Answer } from "../answer.js";
import { Misc, Rarity, Resonator, SkillTrait, SkillType } from "../tags.js";

export const LIBERATIONS: Answer[] = [
  // released resonators only (no beta): names off nanoka 4.0.3, aliases off phrololab's kits
  {
    name: "Deadening Abyss",
    tags: [
      [Misc.Skill, Rarity.Common],
      [SkillType.Liberation, Rarity.Common],
      [Resonator.RoverHavoc, Rarity.Common],
      [SkillTrait.BigHit, Rarity.Common],
    ],
  },
  {
    name: "Echoing Orchestra",
    tags: [
      [Misc.Skill, Rarity.Common],
      [SkillType.Liberation, Rarity.Common],
      [Resonator.RoverSpectro, Rarity.Common],
      [SkillTrait.BigHit, Rarity.Common],
    ],
  },
  {
    name: "Omega Storm",
    tags: [
      [Misc.Skill, Rarity.Common],
      [SkillType.Liberation, Rarity.Common],
      [Resonator.RoverAero, Rarity.Common],
      [SkillTrait.BigHit, Rarity.Rare],
    ],
  },
  {
    name: "Ultimate Tactics",
    tags: [
      [Misc.Skill, Rarity.Common],
      [SkillType.Liberation, Rarity.Common],
      [Resonator.RoverElectro, Rarity.Common],
      [SkillTrait.BigHit, Rarity.Common],
    ],
  },
  {
    name: "Cosmos Rave",
    tags: [[Misc.Skill, Rarity.Common], [SkillType.Liberation, Rarity.Common], [Resonator.Encore, Rarity.Common]],
  },
  {
    name: "Purge of Light",
    tags: [
      [Misc.Skill, Rarity.Common],
      [SkillType.Liberation, Rarity.Common],
      [Resonator.Jinhsi, Rarity.Common],
      [SkillTrait.BigHit, Rarity.Common],
    ],
  },
  {
    name: "End Loop",
    tags: [[Misc.Skill, Rarity.Common], [SkillType.Liberation, Rarity.Common], [Resonator.Shorekeeper, Rarity.Common]],
  },
  {
    name: "Fervor Efflorescent",
    tags: [
      [Misc.Skill, Rarity.Common],
      [SkillType.Liberation, Rarity.Common],
      [Resonator.Camellya, Rarity.Common],
      [SkillTrait.BigHit, Rarity.Common],
    ],
  },
  {
    name: "Emerald Storm - Prelude",
    tags: [[Misc.Skill, Rarity.Common], [SkillType.Liberation, Rarity.Common], [Resonator.Jiyan, Rarity.Common]],
    aliases: ["Emerald Storm"],
  },
  {
    name: "Radiance of Fealty",
    tags: [
      [Misc.Skill, Rarity.Common],
      [SkillType.Liberation, Rarity.Common],
      [Resonator.Changli, Rarity.Common],
      [SkillTrait.BigHit, Rarity.Common],
    ],
  },

  {
    name: "Era of New Wave",
    tags: [
      [Misc.Skill, Rarity.Uncommon],
      [SkillType.Liberation, Rarity.Common],
      [Resonator.Carlotta, Rarity.Uncommon],
      [SkillTrait.BigHit, Rarity.Epic, "with buff +80% DMG Multiplier"],
    ],
  },
  {
    name: "Death Knell",
    tags: [[Misc.Skill, Rarity.Rare], [SkillType.Liberation, Rarity.Rare], [Resonator.Carlotta, Rarity.Rare]],
  },
  {
    name: "Thundering Wrath",
    tags: [
      [Misc.Skill, Rarity.Uncommon],
      [SkillType.Liberation, Rarity.Common],
      [Resonator.Yinlin, Rarity.Uncommon],
      [SkillTrait.BigHit, Rarity.Common],
    ],
  },
  {
    name: "Arboreal Flourish",
    tags: [[Misc.Skill, Rarity.Uncommon], [SkillType.Liberation, Rarity.Common], [Resonator.Verina, Rarity.Uncommon]],
  },
  {
    name: "Waltz of Forsaken Depths",
    tags: [
      [Misc.Skill, Rarity.Uncommon],
      [SkillType.Liberation, Rarity.Common],
      [Resonator.Phrolova, Rarity.Uncommon],
    ],
  },
  {
    name: "Curtain Call",
    tags: [[Misc.Skill, Rarity.Epic], [SkillType.Liberation, Rarity.Epic], [Resonator.Phrolova, Rarity.Epic]],
  },
  {
    name: "A Knight's Heartfelt Prayers",
    tags: [
      [Misc.Skill, Rarity.Uncommon],
      [SkillType.Liberation, Rarity.Common],
      [Resonator.Cartethyia, Rarity.Uncommon],
    ],
  },
  {
    name: "Blade of Howling Squall",
    tags: [
      [Misc.Skill, Rarity.Uncommon],
      [SkillType.Liberation, Rarity.Common],
      [Resonator.Cartethyia, Rarity.Uncommon],
    ],
  },
  {
    name: "Between Dawn and Dusk",
    tags: [[Misc.Skill, Rarity.Uncommon], [SkillType.Liberation, Rarity.Common], [Resonator.Zani, Rarity.Uncommon]],
  },
  {
    name: "Rekindle",
    tags: [[Misc.Skill, Rarity.Rare], [SkillType.Liberation, Rarity.Rare], [Resonator.Zani, Rarity.Rare]],
  },
  {
    name: "Sunward Conquest",
    tags: [
      [Misc.Skill, Rarity.Uncommon],
      [SkillType.Liberation, Rarity.Common],
      [Resonator.Augusta, Rarity.Uncommon],
    ],
  },
  {
    name: "Beneath Lunar Tides",
    tags: [
      [Misc.Skill, Rarity.Uncommon],
      [SkillType.Liberation, Rarity.Common],
      [Resonator.Iuno, Rarity.Uncommon],
      [SkillTrait.BigHit, Rarity.Common],
    ],
  },
  {
    name: "Moment of Nihility",
    tags: [
      [Misc.Skill, Rarity.Uncommon],
      [SkillType.Liberation, Rarity.Common],
      [Resonator.Chisa, Rarity.Uncommon],
      [SkillTrait.BigHit, Rarity.Common],
    ],
  },
  {
    name: "Strive: Lion's Vigor",
    tags: [
      [Misc.Skill, Rarity.Uncommon],
      [SkillType.Liberation, Rarity.Uncommon],
      [Resonator.Lingyang, Rarity.Uncommon],
    ],
  },
  {
    name: "Netrunner",
    tags: [[Misc.Skill, Rarity.Uncommon], [SkillType.Liberation, Rarity.Rare], [Resonator.Lucy, Rarity.Uncommon]],
  },

  {
    name: "Living Canvas",
    tags: [[Misc.Skill, Rarity.Rare], [SkillType.Liberation, Rarity.Rare], [Resonator.Zhezhi, Rarity.Rare]],
  },
  {
    name: "Dawn of Enlightenment",
    tags: [[Misc.Skill, Rarity.Rare], [SkillType.Liberation, Rarity.Rare], [Resonator.Phoebe, Rarity.Rare]],
  },
  {
    name: "Cogitation Model",
    tags: [
      [Misc.Skill, Rarity.Rare],
      [SkillType.Liberation, Rarity.Rare],
      [Resonator.XiangliYao, Rarity.Rare],
      [SkillTrait.BigHit, Rarity.Common],
    ],
  },
  {
    name: "Commedia Improvviso!",
    tags: [
      [Misc.Skill, Rarity.Rare],
      [SkillType.Liberation, Rarity.Rare],
      [Resonator.Roccia, Rarity.Rare],
      [SkillTrait.BigHit, Rarity.Rare],
    ],
    aliases: ["Commedia Improvviso"],
  },
  {
    name: "Singer's Triple Cadenza",
    tags: [[Misc.Skill, Rarity.Rare], [SkillType.Liberation, Rarity.Rare], [Resonator.Ciaccona, Rarity.Rare]],
  },
  {
    name: "Beneath the Sea",
    tags: [[Misc.Skill, Rarity.Rare], [SkillType.Liberation, Rarity.Rare], [Resonator.Cantarella, Rarity.Rare]],
  },
  {
    name: "Glacial Gaze",
    tags: [
      [Misc.Skill, Rarity.Rare],
      [SkillType.Liberation, Rarity.Rare],
      [Resonator.Sanhua, Rarity.Rare],
      [SkillTrait.BigHit, Rarity.Common],
    ],
  },
  {
    name: "Phantom Etching",
    tags: [
      [Misc.Skill, Rarity.Rare],
      [SkillType.Liberation, Rarity.Rare],
      [Resonator.Calcharo, Rarity.Rare],
      [SkillTrait.BigHit, Rarity.Rare],
    ],
  },
  {
    name: "Violent Finale",
    tags: [[Misc.Skill, Rarity.Rare], [SkillType.Liberation, Rarity.Rare], [Resonator.Mortefi, Rarity.Rare]],
  },
  {
    name: "Towards the Daybreak",
    tags: [[Misc.Skill, Rarity.Rare], [SkillType.Liberation, Rarity.Rare], [Resonator.Aemeath, Rarity.Rare]],
    aliases: ["Heavenfall Edict"],
  },
  {
    name: "Party 'til Dawn!",
    tags: [[Misc.Skill, Rarity.Rare], [SkillType.Liberation, Rarity.Rare], [Resonator.Rebecca, Rarity.Rare]],
  },

  {
    name: "Fire-Kissed Glory",
    tags: [
      [Misc.Skill, Rarity.Epic],
      [SkillType.Liberation, Rarity.Epic],
      [Resonator.Lupa, Rarity.Epic],
      [SkillTrait.BigHit, Rarity.Rare],
    ],
  },
  {
    name: "To the Horizon",
    tags: [
      [Misc.Skill, Rarity.Epic],
      [SkillType.Liberation, Rarity.Epic],
      [Resonator.Brant, Rarity.Epic],
      [SkillTrait.BigHit, Rarity.Rare],
    ],
  },
  {
    name: "Hellfire Absolution",
    tags: [
      [Misc.Skill, Rarity.Epic],
      [SkillType.Liberation, Rarity.Epic],
      [Resonator.Galbrena, Rarity.Epic],
      [SkillTrait.BigHit, Rarity.Rare],
    ],
  },
  {
    name: "Crimson Bloom",
    tags: [
      [Misc.Skill, Rarity.Epic],
      [SkillType.Liberation, Rarity.Epic],
      [Resonator.Danjin, Rarity.Epic],
      [SkillTrait.BigHit, Rarity.Rare],
    ],
  },
  {
    name: "Critical Protocol",
    tags: [
      [Misc.Skill, Rarity.Epic],
      [SkillType.Liberation, Rarity.Epic],
      [Resonator.Mornye, Rarity.Epic],
      [SkillTrait.BigHit, Rarity.Rare],
    ],
  },
  {
    name: "Wind Spirals",
    tags: [[Misc.Skill, Rarity.Epic], [SkillType.Liberation, Rarity.Epic], [Resonator.Yangyang, Rarity.Epic]],
  },
  {
    name: "Momentary Union",
    tags: [[Misc.Skill, Rarity.Epic], [SkillType.Liberation, Rarity.Epic], [Resonator.Baizhi, Rarity.Epic]],
  },
  {
    name: "Prismatic Overblast",
    tags: [
      [Misc.Skill, Rarity.Epic],
      [SkillType.Liberation, Rarity.Epic],
      [Resonator.Lynae, Rarity.Epic],
      [SkillTrait.BigHit, Rarity.Rare],
    ],
  },
  {
    name: "Sundering Strike",
    tags: [
      [Misc.Skill, Rarity.Epic],
      [SkillType.Liberation, Rarity.Epic],
      [Resonator.Qiuyuan, Rarity.Epic],
      [SkillTrait.BigHit, Rarity.Rare],
    ],
  },
  {
    name: "Where Trust Leads Me!",
    tags: [
      [Misc.Skill, Rarity.Epic],
      [SkillType.Liberation, Rarity.Epic],
      [Resonator.Sigrika, Rarity.Epic],
      [SkillTrait.BigHit, Rarity.Rare],
    ],
    aliases: ["Where Trust Leads Me"],
  },
  {
    name: "Final Act",
    tags: [
      [Misc.Skill, Rarity.Epic],
      [SkillType.Liberation, Rarity.Epic],
      [Resonator.Denia, Rarity.Epic],
      [SkillTrait.BigHit, Rarity.Rare],
    ],
  },
  {
    name: "Foreclaiming",
    tags: [[Misc.Skill, Rarity.Epic], [SkillType.Liberation, Rarity.Epic], [Resonator.Hiyuki, Rarity.Epic]],
  },
  {
    name: "Foreclaiming: Inward Vision",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillType.Liberation, Rarity.Legendary],
      [Resonator.Hiyuki, Rarity.Legendary],
    ],
    aliases: ["Inward Vision"],
  },
  {
    name: "Hush of a Thousand Voices",
    tags: [
      [Misc.Skill, Rarity.Epic],
      [SkillType.Liberation, Rarity.Epic],
      [Resonator.YangyangXuanling, Rarity.Epic],
      [SkillTrait.BigHit, Rarity.Rare],
    ],
  },
  {
    name: "Blazing Flames",
    tags: [[Misc.Skill, Rarity.Epic], [SkillType.Liberation, Rarity.Epic], [Resonator.Chixia, Rarity.Epic]],
  },

  {
    name: "Flower in the Mist",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillType.Liberation, Rarity.Legendary],
      [Resonator.Aalto, Rarity.Legendary],
    ],
  },
  {
    name: "Unmovable",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillType.Liberation, Rarity.Legendary],
      [Resonator.Taoqi, Rarity.Legendary],
    ],
  },
  {
    name: "Purification Force Field",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillType.Liberation, Rarity.Legendary],
      [Resonator.Jianxin, Rarity.Legendary],
      [SkillTrait.BigHit, Rarity.Legendary],
    ],
  },
  {
    name: "Rewritten in Winter's Margins",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillType.Liberation, Rarity.Legendary],
      [Resonator.LuukHerssen, Rarity.Legendary],
      [SkillTrait.BigHit, Rarity.Rare],
    ],
  },
  {
    name: "Umbral Canopy: Miasma Lock",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillType.Liberation, Rarity.Legendary],
      [Resonator.Suoming, Rarity.Legendary],
      [SkillTrait.BigHit, Rarity.Rare],
    ],
    aliases: ["Miasma Lock"],
  },
  {
    name: "Flashing Thunder Spell",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillType.Liberation, Rarity.Legendary],
      [Resonator.Buling, Rarity.Legendary],
    ],
  },
  {
    name: "Flashing Thunder Spell: Harmony",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillType.Liberation, Rarity.Legendary],
      [SkillTrait.EnhancedLiberation, Rarity.Legendary],
      [Resonator.Buling, Rarity.Legendary],
    ],
    aliases: ["Flashing Thunder Spell - Harmony"],
  },
  {
    name: "Billows Beneath Heaven",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillType.Liberation, Rarity.Legendary],
      [Resonator.Qingxiao, Rarity.Legendary],
      [SkillTrait.BigHit, Rarity.Rare],
    ],
  },
  {
    name: "Burial of Thousand Souls",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillType.Liberation, Rarity.Legendary],
      [Resonator.Jingran, Rarity.Legendary],
      [SkillTrait.BigHit, Rarity.Rare],
    ],
  },
  {
    name: "Song of Thoroughfare",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillType.Liberation, Rarity.Legendary],
      [Resonator.Suisui, Rarity.Legendary],
    ],
  },
  {
    name: "Fortune's Favor",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillType.Liberation, Rarity.Legendary],
      [Resonator.Youhu, Rarity.Legendary],
    ],
  },
  {
    name: "Squeakie Express",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillType.Liberation, Rarity.Legendary],
      [Resonator.Lumi, Rarity.Legendary],
    ],
  },
  {
    name: "Clear As Day",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillType.Liberation, Rarity.Legendary],
      [Resonator.Lucilla, Rarity.Legendary],
    ],
  },
  {
    name: "Into the Dream Cradle",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillType.Liberation, Rarity.Legendary],
      [Resonator.Lily, Rarity.Legendary],
    ],
  },
  {
    name: "Nexus Alight",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillType.Liberation, Rarity.Legendary],
      [Resonator.Hsin, Rarity.Legendary],
    ],
    aliases: ["Formshift"],
  },

  {
    name: "Blazing Might",
    tags: [
      [Misc.Skill, Rarity.Wuwillion],
      [SkillType.Liberation, Rarity.Wuwillion],
      [Resonator.Yuanwu, Rarity.Wuwillion],
    ],
  },
];
