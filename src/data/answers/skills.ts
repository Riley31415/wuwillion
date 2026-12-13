import type { Answer } from "../answer.js";
import { Kind, Rarity, Resonator, SkillTrait, SkillType } from "../tags.js";

export const SKILLS: Answer[] = [
  // the Resonance Skill tab's title for each resonator of LIBERATIONS (encore.moe's EN character data), its named
  // sub-skills as aliases; the One in a Wuwillion is the starter Rover's, used from the tutorial on, named by none
  {
    name: "Wingblade",
    tags: [
      [Kind.Skill, Rarity.Common],
      [SkillType.ResonanceSkill, Rarity.Common],
      [Resonator.RoverHavoc, Rarity.Common],
      [SkillTrait.BigHit, Rarity.Rare],
    ],
  },
  {
    name: "Thunderclap",
    tags: [
      [Kind.Skill, Rarity.Common],
      [SkillType.ResonanceSkill, Rarity.Common],
      [Resonator.RoverElectro, Rarity.Common],
    ],
  },
  {
    name: "Flaming Woolies",
    tags: [
      [Kind.Skill, Rarity.Common],
      [SkillType.ResonanceSkill, Rarity.Common],
      [Resonator.Encore, Rarity.Common],
      [SkillTrait.BigHit, Rarity.Uncommon],
    ],
    aliases: ["Energetic Welcome"],
  },
  {
    name: "Chaos Theory",
    tags: [
      [Kind.Skill, Rarity.Common],
      [SkillType.ResonanceSkill, Rarity.Common],
      [Resonator.Shorekeeper, Rarity.Common],
    ],
  },
  {
    name: "Windqueller",
    tags: [[Kind.Skill, Rarity.Common], [SkillType.ResonanceSkill, Rarity.Common], [Resonator.Jiyan, Rarity.Common]],
  },
  {
    name: "Tripartite Flames",
    tags: [[Kind.Skill, Rarity.Common], [SkillType.ResonanceSkill, Rarity.Common], [Resonator.Changli, Rarity.Common]],
    aliases: ["True Sight: Capture", "True Sight: Conquest", "True Sight: Charge"],
  },
  {
    name: "Art of Violence",
    tags: [[Kind.Skill, Rarity.Common], [SkillType.ResonanceSkill, Rarity.Common], [Resonator.Carlotta, Rarity.Common]],
    aliases: ["Dispersion", "Chromatic Splendor"],
  },

  {
    name: "Illusion Breaker",
    tags: [
      [Kind.Skill, Rarity.Uncommon],
      [SkillType.ResonanceSkill, Rarity.Common],
      [Resonator.RoverAero, Rarity.Uncommon],
    ],
    aliases: ["Awakening Gale", "Skyfall Severance"],
  },
  {
    name: "Trailing Lights of Eons",
    tags: [
      [Kind.Skill, Rarity.Uncommon],
      [SkillType.ResonanceSkill, Rarity.Common],
      [Resonator.Jinhsi, Rarity.Uncommon],
    ],
    aliases: ["Overflowing Radiance"],
  },
  {
    name: "Valse of Bloom and Blight",
    tags: [
      [Kind.Skill, Rarity.Uncommon],
      [SkillType.ResonanceSkill, Rarity.Common],
      [Resonator.Camellya, Rarity.Uncommon],
    ],
    aliases: ["Crimson Blossom", "Floral Ravage"],
  },
  {
    name: "Magnetic Roar",
    tags: [
      [Kind.Skill, Rarity.Uncommon],
      [SkillType.ResonanceSkill, Rarity.Common],
      [Resonator.Yinlin, Rarity.Uncommon],
    ],
    aliases: ["Lightning Execution", "Electromagnetic Blast"],
  },
  {
    name: "Botany Experiment",
    tags: [
      [Kind.Skill, Rarity.Uncommon],
      [SkillType.ResonanceSkill, Rarity.Uncommon],
      [Resonator.Verina, Rarity.Uncommon],
    ],
  },
  {
    name: "Whispers in a Fleeting Dream",
    tags: [
      [Kind.Skill, Rarity.Uncommon],
      [SkillType.ResonanceSkill, Rarity.Common],
      [Resonator.Phrolova, Rarity.Uncommon],
    ],
  },
  {
    name: "Sword to Bear Their Names",
    tags: [
      [Kind.Skill, Rarity.Uncommon],
      [SkillType.ResonanceSkill, Rarity.Common],
      [Resonator.Cartethyia, Rarity.Uncommon],
    ],
  },
  {
    name: "Restless Watch",
    tags: [
      [Kind.Skill, Rarity.Uncommon],
      [SkillType.ResonanceSkill, Rarity.Common],
      [Resonator.Zani, Rarity.Uncommon],
    ],
    aliases: ["Standard Defense Protocol", "Crisis Response Protocol", "Pinpoint Strike", "Targeted Action",
      "Forcible Riposte"],
  },
  {
    name: "Warrior's Blade",
    tags: [
      [Kind.Skill, Rarity.Uncommon],
      [SkillType.ResonanceSkill, Rarity.Common],
      [Resonator.Augusta, Rarity.Uncommon],
      [SkillTrait.BigHit, Rarity.Rare],
    ],
  },
  {
    name: "Foresight Fugue",
    tags: [
      [Kind.Skill, Rarity.Uncommon],
      [SkillType.ResonanceSkill, Rarity.Common],
      [Resonator.Iuno, Rarity.Uncommon],
    ],
    aliases: ["Pulse of Origins", "Closing Refrain", "Unfinished Refrain", "Arc Beyond the Edge"],
  },
  {
    name: "Fractured Composition",
    tags: [
      [Kind.Skill, Rarity.Uncommon],
      [SkillType.ResonanceSkill, Rarity.Common],
      [Resonator.Chisa, Rarity.Uncommon],
    ],
    aliases: ["Eye of Unraveling", "Serrated Loop"],
  },
  {
    name: "Ancient Arts",
    tags: [
      [Kind.Skill, Rarity.Uncommon],
      [SkillType.ResonanceSkill, Rarity.Rare],
      [Resonator.Lingyang, Rarity.Uncommon],
    ],
    aliases: ["Furious Punches"],
  },
  {
    name: "Protocol Breach",
    tags: [
      [Kind.Skill, Rarity.Uncommon],
      [SkillType.ResonanceSkill, Rarity.Rare],
      [Resonator.Lucy, Rarity.Uncommon],
    ],
    aliases: ["Payload", "Pulse Interference", "Deadlock"],
  },
  {
    name: "Extermination Order",
    tags: [
      [Kind.Skill, Rarity.Uncommon],
      [SkillType.ResonanceSkill, Rarity.Common],
      [Resonator.Calcharo, Rarity.Uncommon],
    ],
  },

  {
    name: "Manifestation",
    tags: [[Kind.Skill, Rarity.Rare], [SkillType.ResonanceSkill, Rarity.Rare], [Resonator.Zhezhi, Rarity.Rare]],
  },
  {
    name: "To Where Light Shines",
    tags: [[Kind.Skill, Rarity.Rare], [SkillType.ResonanceSkill, Rarity.Rare], [Resonator.Phoebe, Rarity.Rare]],
    aliases: ["Ring of Mirrors", "Chamuel's Star"],
  },
  {
    name: "Deduction",
    tags: [[Kind.Skill, Rarity.Rare], [SkillType.ResonanceSkill, Rarity.Rare], [Resonator.XiangliYao, Rarity.Rare]],
  },
  {
    name: "Acrobatic Trick",
    tags: [[Kind.Skill, Rarity.Rare], [SkillType.ResonanceSkill, Rarity.Rare], [Resonator.Roccia, Rarity.Rare]],
  },
  {
    name: "Harmonic Allegro",
    tags: [[Kind.Skill, Rarity.Rare], [SkillType.ResonanceSkill, Rarity.Rare], [Resonator.Ciaccona, Rarity.Rare]],
  },
  {
    name: "Dance with Shadows",
    tags: [[Kind.Skill, Rarity.Rare], [SkillType.ResonanceSkill, Rarity.Rare], [Resonator.Cantarella, Rarity.Rare]],
    aliases: ["Graceful Step", "Flickering Reverie"],
  },
  {
    name: "Eternal Frost",
    tags: [[Kind.Skill, Rarity.Rare], [SkillType.ResonanceSkill, Rarity.Rare], [Resonator.Sanhua, Rarity.Rare]],
  },
  {
    name: "Passionate Variation",
    tags: [[Kind.Skill, Rarity.Rare], [SkillType.ResonanceSkill, Rarity.Rare], [Resonator.Mortefi, Rarity.Rare]],
  },
  {
    name: "Shared Voyage",
    tags: [[Kind.Skill, Rarity.Rare], [SkillType.ResonanceSkill, Rarity.Rare], [Resonator.Aemeath, Rarity.Rare]],
    aliases: ["Sync Strike: Armament Merge", "Sync Strike: Call of Dawn"],
  },
  {
    name: "Tactical Tweaks",
    tags: [[Kind.Skill, Rarity.Rare], [SkillType.ResonanceSkill, Rarity.Rare], [Resonator.Rebecca, Rarity.Rare]],
    aliases: ["It's Big Boomin' Time!", "Come 'n' Get Me!"],
  },
  {
    name: "Anchors Aweigh!",
    tags: [[Kind.Skill, Rarity.Rare], [SkillType.ResonanceSkill, Rarity.Rare], [Resonator.Brant, Rarity.Rare]],
  },

  {
    name: "Shewolf's Hunt",
    tags: [[Kind.Skill, Rarity.Epic], [SkillType.ResonanceSkill, Rarity.Epic], [Resonator.Lupa, Rarity.Epic]],
    aliases: ["Feral Fang"],
  },
  {
    name: "Edge Transcended",
    tags: [[Kind.Skill, Rarity.Epic], [SkillType.ResonanceSkill, Rarity.Epic], [Resonator.Galbrena, Rarity.Epic]],
    aliases: ["Encroach", "Ascent of Malice"],
  },
  {
    name: "Crimson Fragment",
    tags: [[Kind.Skill, Rarity.Epic], [SkillType.ResonanceSkill, Rarity.Epic], [Resonator.Danjin, Rarity.Epic]],
    aliases: ["Carmine Gleam", "Crimson Erosion", "Sanguine Pulse"],
  },
  {
    name: "Resolution",
    tags: [[Kind.Skill, Rarity.Epic], [SkillType.ResonanceSkill, Rarity.Epic], [Resonator.Mornye, Rarity.Epic]],
    aliases: ["Expectation Error", "Optimal Solution", "Distributed Array"],
  },
  {
    name: "Zephyr Domain",
    tags: [[Kind.Skill, Rarity.Epic], [SkillType.ResonanceSkill, Rarity.Epic], [Resonator.Yangyang, Rarity.Epic]],
  },
  {
    name: "Emergency Plan",
    tags: [[Kind.Skill, Rarity.Epic], [SkillType.ResonanceSkill, Rarity.Epic], [Resonator.Baizhi, Rarity.Epic]],
  },
  {
    name: "Lynae-Style Palettes",
    tags: [[Kind.Skill, Rarity.Epic], [SkillType.ResonanceSkill, Rarity.Epic], [Resonator.Lynae, Rarity.Epic]],
    aliases: ["Additive Color"],
  },
  {
    name: "Through the Groves",
    tags: [[Kind.Skill, Rarity.Epic], [SkillType.ResonanceSkill, Rarity.Epic], [Resonator.Qiuyuan, Rarity.Epic]],
    aliases: ["Undaunted Wayfarer"],
  },
  {
    name: "Royan Close Quarters Combat",
    tags: [[Kind.Skill, Rarity.Epic], [SkillType.ResonanceSkill, Rarity.Epic], [Resonator.Sigrika, Rarity.Epic]],
    aliases: ["BOOMY BOOM!", "BIG BOOMY BOOM!", "Soliskin to the Aid"],
  },
  {
    name: "Bubbles and Baits",
    tags: [[Kind.Skill, Rarity.Epic], [SkillType.ResonanceSkill, Rarity.Epic], [Resonator.Denia, Rarity.Epic]],
    aliases: ["Phantom Bubble", "Beckon", "Banish"],
  },
  {
    name: "Frostblight",
    tags: [[Kind.Skill, Rarity.Epic], [SkillType.ResonanceSkill, Rarity.Epic], [Resonator.Hiyuki, Rarity.Epic]],
    aliases: ["Frostblight: Jade Cleave", "Frostblight: Petalfall"],
  },
  {
    name: "Feather's Edge",
    tags: [
      [Kind.Skill, Rarity.Epic],
      [SkillType.ResonanceSkill, Rarity.Epic],
      [Resonator.YangyangXuanling, Rarity.Epic],
    ],
    aliases: ["Sword Stance Switch: Azure", "Sword Stance Switch: Feather"],
  },
  {
    name: "Whizzing Fight Spirit",
    tags: [[Kind.Skill, Rarity.Epic], [SkillType.ResonanceSkill, Rarity.Epic], [Resonator.Chixia, Rarity.Epic]],
  },

  {
    name: "Shift Trick",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillType.ResonanceSkill, Rarity.Legendary],
      [Resonator.Aalto, Rarity.Legendary],
    ],
    aliases: ["Mist Avatar"],
  },
  {
    name: "Fortified Defense",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillType.ResonanceSkill, Rarity.Legendary],
      [Resonator.Taoqi, Rarity.Legendary],
    ],
    aliases: ["Rocksteady Shield"],
  },
  {
    name: "Calming Air",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillType.ResonanceSkill, Rarity.Legendary],
      [Resonator.Jianxin, Rarity.Legendary],
    ],
    aliases: ["Chi Counter", "Chi Parry"],
  },
  {
    name: "Reunion of All the Fallen",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillType.ResonanceSkill, Rarity.Legendary],
      [Resonator.LuukHerssen, Rarity.Legendary],
    ],
    aliases: ["Golden Reflux", "Aureole of Execution"],
  },
  {
    name: "Furled Canopy: Rift Cleaver",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillType.ResonanceSkill, Rarity.Legendary],
      [Resonator.Suoming, Rarity.Legendary],
    ],
    aliases: ["Unfurled Canopy: Crimson Gleam"],
  },
  {
    name: "In Shadow Thunder Stirs",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillType.ResonanceSkill, Rarity.Legendary],
      [Resonator.Buling, Rarity.Legendary],
    ],
  },
  {
    name: "Severing Note",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillType.ResonanceSkill, Rarity.Legendary],
      [Resonator.Qingxiao, Rarity.Legendary],
    ],
    aliases: ["Severing Note: Judgement", "Severing Note: Ascendant"],
  },
  {
    name: "Malevolent Encounter",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillType.ResonanceSkill, Rarity.Legendary],
      [Resonator.Jingran, Rarity.Legendary],
    ],
    aliases: ["Encroaching Yin", "Scorching Yang", "Netherworld Traverse", "Afterlife's Guide"],
  },
  {
    name: "Vernal Screen",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillType.ResonanceSkill, Rarity.Legendary],
      [Resonator.Suisui, Rarity.Legendary],
    ],
    aliases: ["Zephyr Stance", "Drizzle Stance", "Awakening Spring"],
  },
  {
    name: "Scroll Divination",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillType.ResonanceSkill, Rarity.Legendary],
      [Resonator.Youhu, Rarity.Legendary],
    ],
    aliases: ["Lucky Draw", "Antique Appraisal"],
  },
  {
    name: "Searchlight Service",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillType.ResonanceSkill, Rarity.Legendary],
      [Resonator.Lumi, Rarity.Legendary],
    ],
    aliases: ["Pounce", "Rebound"],
  },
  {
    name: "Phantom Frame",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillType.ResonanceSkill, Rarity.Legendary],
      [Resonator.Lucilla, Rarity.Legendary],
    ],
    aliases: ["Compensate", "Spotlight"],
  },
  {
    name: "Dream Blend",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillType.ResonanceSkill, Rarity.Legendary],
      [Resonator.Lily, Rarity.Legendary],
    ],
    aliases: ["Nightmare Blend", "Reverie Blend"],
  },
  {
    name: "Heartward by Moon",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillType.ResonanceSkill, Rarity.Legendary],
      [Resonator.Hsin, Rarity.Legendary],
    ],
  },
  {
    name: "Leihuang Master",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillType.ResonanceSkill, Rarity.Legendary],
      [Resonator.Yuanwu, Rarity.Legendary],
    ],
    aliases: ["Thunder Wedge"],
  },

  {
    name: "Resonating Slashes",
    tags: [
      [Kind.Skill, Rarity.Wuwillion],
      [SkillType.ResonanceSkill, Rarity.Wuwillion],
      [Resonator.RoverSpectro, Rarity.Wuwillion],
    ],
  },
];
