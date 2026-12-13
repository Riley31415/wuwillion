import type { Answer } from "../answer.js";
import { Misc, Rarity, Resonator, SkillTrait, SkillType } from "../tags.js";

export const SKILLS: Answer[] = [
  // the Resonance Skill tab's title for each resonator of LIBERATIONS (encore.moe's EN character data), its named
  // sub-skills as aliases; the One in a Wuwillion is the starter Rover's, used from the tutorial on, named by none
  {
    name: "Wingblade",
    tags: [
      [Misc.Skill, Rarity.Common],
      [SkillType.ResonanceSkill, Rarity.Common],
      [Resonator.RoverHavoc, Rarity.Common],
      [SkillTrait.BigHit, Rarity.Rare],
    ],
  },
  {
    name: "Thunderclap",
    tags: [
      [Misc.Skill, Rarity.Common],
      [SkillType.ResonanceSkill, Rarity.Common],
      [Resonator.RoverElectro, Rarity.Common],
    ],
  },
  {
    name: "Flaming Woolies",
    tags: [
      [Misc.Skill, Rarity.Common],
      [SkillType.ResonanceSkill, Rarity.Common],
      [Resonator.Encore, Rarity.Common],
      [SkillTrait.BigHit, Rarity.Uncommon],
    ],
    aliases: ["Energetic Welcome"],
  },
  {
    name: "Chaos Theory",
    tags: [
      [Misc.Skill, Rarity.Common],
      [SkillType.ResonanceSkill, Rarity.Common],
      [Resonator.Shorekeeper, Rarity.Common],
    ],
  },
  {
    name: "Windqueller",
    tags: [[Misc.Skill, Rarity.Common], [SkillType.ResonanceSkill, Rarity.Common], [Resonator.Jiyan, Rarity.Common]],
  },
  {
    name: "Tripartite Flames",
    tags: [[Misc.Skill, Rarity.Common], [SkillType.ResonanceSkill, Rarity.Common], [Resonator.Changli, Rarity.Common]],
    aliases: ["True Sight: Capture", "True Sight: Conquest", "True Sight: Charge"],
  },
  {
    name: "Art of Violence",
    tags: [[Misc.Skill, Rarity.Common], [SkillType.ResonanceSkill, Rarity.Common], [Resonator.Carlotta, Rarity.Common]],
    aliases: ["Dispersion", "Chromatic Splendor"],
  },

  {
    name: "Illusion Breaker",
    tags: [
      [Misc.Skill, Rarity.Uncommon],
      [SkillType.ResonanceSkill, Rarity.Common],
      [Resonator.RoverAero, Rarity.Uncommon],
    ],
    aliases: ["Awakening Gale", "Skyfall Severance"],
  },
  {
    name: "Trailing Lights of Eons",
    tags: [
      [Misc.Skill, Rarity.Uncommon],
      [SkillType.ResonanceSkill, Rarity.Common],
      [Resonator.Jinhsi, Rarity.Uncommon],
    ],
    aliases: ["Overflowing Radiance"],
  },
  {
    name: "Valse of Bloom and Blight",
    tags: [
      [Misc.Skill, Rarity.Uncommon],
      [SkillType.ResonanceSkill, Rarity.Common],
      [Resonator.Camellya, Rarity.Uncommon],
    ],
    aliases: ["Crimson Blossom", "Floral Ravage"],
  },
  {
    name: "Magnetic Roar",
    tags: [
      [Misc.Skill, Rarity.Uncommon],
      [SkillType.ResonanceSkill, Rarity.Common],
      [Resonator.Yinlin, Rarity.Uncommon],
    ],
    aliases: ["Lightning Execution", "Electromagnetic Blast"],
  },
  {
    name: "Botany Experiment",
    tags: [
      [Misc.Skill, Rarity.Uncommon],
      [SkillType.ResonanceSkill, Rarity.Uncommon],
      [Resonator.Verina, Rarity.Uncommon],
    ],
  },
  {
    name: "Whispers in a Fleeting Dream",
    tags: [
      [Misc.Skill, Rarity.Uncommon],
      [SkillType.ResonanceSkill, Rarity.Common],
      [Resonator.Phrolova, Rarity.Uncommon],
    ],
  },
  {
    name: "Sword to Bear Their Names",
    tags: [
      [Misc.Skill, Rarity.Uncommon],
      [SkillType.ResonanceSkill, Rarity.Common],
      [Resonator.Cartethyia, Rarity.Uncommon],
    ],
  },
  {
    name: "Restless Watch",
    tags: [
      [Misc.Skill, Rarity.Uncommon],
      [SkillType.ResonanceSkill, Rarity.Common],
      [Resonator.Zani, Rarity.Uncommon],
    ],
    aliases: ["Standard Defense Protocol", "Crisis Response Protocol", "Pinpoint Strike", "Targeted Action",
      "Forcible Riposte"],
  },
  {
    name: "Warrior's Blade",
    tags: [
      [Misc.Skill, Rarity.Uncommon],
      [SkillType.ResonanceSkill, Rarity.Common],
      [Resonator.Augusta, Rarity.Uncommon],
      [SkillTrait.BigHit, Rarity.Rare],
    ],
  },
  {
    name: "Foresight Fugue",
    tags: [
      [Misc.Skill, Rarity.Uncommon],
      [SkillType.ResonanceSkill, Rarity.Common],
      [Resonator.Iuno, Rarity.Uncommon],
    ],
    aliases: ["Pulse of Origins", "Closing Refrain", "Unfinished Refrain", "Arc Beyond the Edge"],
  },
  {
    name: "Fractured Composition",
    tags: [
      [Misc.Skill, Rarity.Uncommon],
      [SkillType.ResonanceSkill, Rarity.Common],
      [Resonator.Chisa, Rarity.Uncommon],
    ],
    aliases: ["Eye of Unraveling", "Serrated Loop"],
  },
  {
    name: "Ancient Arts",
    tags: [
      [Misc.Skill, Rarity.Uncommon],
      [SkillType.ResonanceSkill, Rarity.Rare],
      [Resonator.Lingyang, Rarity.Uncommon],
    ],
    aliases: ["Furious Punches"],
  },
  {
    name: "Protocol Breach",
    tags: [
      [Misc.Skill, Rarity.Uncommon],
      [SkillType.ResonanceSkill, Rarity.Rare],
      [Resonator.Lucy, Rarity.Uncommon],
    ],
    aliases: ["Payload", "Pulse Interference", "Deadlock"],
  },
  {
    name: "Extermination Order",
    tags: [
      [Misc.Skill, Rarity.Uncommon],
      [SkillType.ResonanceSkill, Rarity.Common],
      [Resonator.Calcharo, Rarity.Uncommon],
    ],
  },

  {
    name: "Manifestation",
    tags: [[Misc.Skill, Rarity.Rare], [SkillType.ResonanceSkill, Rarity.Rare], [Resonator.Zhezhi, Rarity.Rare]],
  },
  {
    name: "To Where Light Shines",
    tags: [[Misc.Skill, Rarity.Rare], [SkillType.ResonanceSkill, Rarity.Rare], [Resonator.Phoebe, Rarity.Rare]],
    aliases: ["Ring of Mirrors", "Chamuel's Star"],
  },
  {
    name: "Deduction",
    tags: [[Misc.Skill, Rarity.Rare], [SkillType.ResonanceSkill, Rarity.Rare], [Resonator.XiangliYao, Rarity.Rare]],
  },
  {
    name: "Acrobatic Trick",
    tags: [[Misc.Skill, Rarity.Rare], [SkillType.ResonanceSkill, Rarity.Rare], [Resonator.Roccia, Rarity.Rare]],
  },
  {
    name: "Harmonic Allegro",
    tags: [[Misc.Skill, Rarity.Rare], [SkillType.ResonanceSkill, Rarity.Rare], [Resonator.Ciaccona, Rarity.Rare]],
  },
  {
    name: "Dance with Shadows",
    tags: [[Misc.Skill, Rarity.Rare], [SkillType.ResonanceSkill, Rarity.Rare], [Resonator.Cantarella, Rarity.Rare]],
    aliases: ["Graceful Step", "Flickering Reverie"],
  },
  {
    name: "Eternal Frost",
    tags: [[Misc.Skill, Rarity.Rare], [SkillType.ResonanceSkill, Rarity.Rare], [Resonator.Sanhua, Rarity.Rare]],
  },
  {
    name: "Passionate Variation",
    tags: [[Misc.Skill, Rarity.Rare], [SkillType.ResonanceSkill, Rarity.Rare], [Resonator.Mortefi, Rarity.Rare]],
  },
  {
    name: "Shared Voyage",
    tags: [[Misc.Skill, Rarity.Rare], [SkillType.ResonanceSkill, Rarity.Rare], [Resonator.Aemeath, Rarity.Rare]],
    aliases: ["Sync Strike: Armament Merge", "Sync Strike: Call of Dawn"],
  },
  {
    name: "Tactical Tweaks",
    tags: [[Misc.Skill, Rarity.Rare], [SkillType.ResonanceSkill, Rarity.Rare], [Resonator.Rebecca, Rarity.Rare]],
    aliases: ["It's Big Boomin' Time!", "Come 'n' Get Me!"],
  },
  {
    name: "Anchors Aweigh!",
    tags: [[Misc.Skill, Rarity.Rare], [SkillType.ResonanceSkill, Rarity.Rare], [Resonator.Brant, Rarity.Rare]],
  },

  {
    name: "Shewolf's Hunt",
    tags: [[Misc.Skill, Rarity.Epic], [SkillType.ResonanceSkill, Rarity.Epic], [Resonator.Lupa, Rarity.Epic]],
    aliases: ["Feral Fang"],
  },
  {
    name: "Edge Transcended",
    tags: [[Misc.Skill, Rarity.Epic], [SkillType.ResonanceSkill, Rarity.Epic], [Resonator.Galbrena, Rarity.Epic]],
    aliases: ["Encroach", "Ascent of Malice"],
  },
  {
    name: "Crimson Fragment",
    tags: [[Misc.Skill, Rarity.Epic], [SkillType.ResonanceSkill, Rarity.Epic], [Resonator.Danjin, Rarity.Epic]],
    aliases: ["Carmine Gleam", "Crimson Erosion", "Sanguine Pulse"],
  },
  {
    name: "Resolution",
    tags: [[Misc.Skill, Rarity.Epic], [SkillType.ResonanceSkill, Rarity.Epic], [Resonator.Mornye, Rarity.Epic]],
    aliases: ["Expectation Error", "Optimal Solution", "Distributed Array"],
  },
  {
    name: "Zephyr Domain",
    tags: [[Misc.Skill, Rarity.Epic], [SkillType.ResonanceSkill, Rarity.Epic], [Resonator.Yangyang, Rarity.Epic]],
  },
  {
    name: "Emergency Plan",
    tags: [[Misc.Skill, Rarity.Epic], [SkillType.ResonanceSkill, Rarity.Epic], [Resonator.Baizhi, Rarity.Epic]],
  },
  {
    name: "Lynae-Style Palettes",
    tags: [[Misc.Skill, Rarity.Epic], [SkillType.ResonanceSkill, Rarity.Epic], [Resonator.Lynae, Rarity.Epic]],
    aliases: ["Additive Color"],
  },
  {
    name: "Through the Groves",
    tags: [[Misc.Skill, Rarity.Epic], [SkillType.ResonanceSkill, Rarity.Epic], [Resonator.Qiuyuan, Rarity.Epic]],
    aliases: ["Undaunted Wayfarer"],
  },
  {
    name: "Royan Close Quarters Combat",
    tags: [[Misc.Skill, Rarity.Epic], [SkillType.ResonanceSkill, Rarity.Epic], [Resonator.Sigrika, Rarity.Epic]],
    aliases: ["BOOMY BOOM!", "BIG BOOMY BOOM!", "Soliskin to the Aid"],
  },
  {
    name: "Bubbles and Baits",
    tags: [[Misc.Skill, Rarity.Epic], [SkillType.ResonanceSkill, Rarity.Epic], [Resonator.Denia, Rarity.Epic]],
    aliases: ["Phantom Bubble", "Beckon", "Banish"],
  },
  {
    name: "Frostblight",
    tags: [[Misc.Skill, Rarity.Epic], [SkillType.ResonanceSkill, Rarity.Epic], [Resonator.Hiyuki, Rarity.Epic]],
    aliases: ["Frostblight: Jade Cleave", "Frostblight: Petalfall"],
  },
  {
    name: "Feather's Edge",
    tags: [
      [Misc.Skill, Rarity.Epic],
      [SkillType.ResonanceSkill, Rarity.Epic],
      [Resonator.YangyangXuanling, Rarity.Epic],
    ],
    aliases: ["Sword Stance Switch: Azure", "Sword Stance Switch: Feather"],
  },
  {
    name: "Whizzing Fight Spirit",
    tags: [[Misc.Skill, Rarity.Epic], [SkillType.ResonanceSkill, Rarity.Epic], [Resonator.Chixia, Rarity.Epic]],
  },

  {
    name: "Shift Trick",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillType.ResonanceSkill, Rarity.Legendary],
      [Resonator.Aalto, Rarity.Legendary],
    ],
    aliases: ["Mist Avatar"],
  },
  {
    name: "Fortified Defense",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillType.ResonanceSkill, Rarity.Legendary],
      [Resonator.Taoqi, Rarity.Legendary],
    ],
    aliases: ["Rocksteady Shield"],
  },
  {
    name: "Calming Air",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillType.ResonanceSkill, Rarity.Legendary],
      [Resonator.Jianxin, Rarity.Legendary],
    ],
    aliases: ["Chi Counter", "Chi Parry"],
  },
  {
    name: "Reunion of All the Fallen",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillType.ResonanceSkill, Rarity.Legendary],
      [Resonator.LuukHerssen, Rarity.Legendary],
    ],
    aliases: ["Golden Reflux", "Aureole of Execution"],
  },
  {
    name: "Furled Canopy: Rift Cleaver",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillType.ResonanceSkill, Rarity.Legendary],
      [Resonator.Suoming, Rarity.Legendary],
    ],
    aliases: ["Unfurled Canopy: Crimson Gleam"],
  },
  {
    name: "In Shadow Thunder Stirs",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillType.ResonanceSkill, Rarity.Legendary],
      [Resonator.Buling, Rarity.Legendary],
    ],
  },
  {
    name: "Severing Note",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillType.ResonanceSkill, Rarity.Legendary],
      [Resonator.Qingxiao, Rarity.Legendary],
    ],
    aliases: ["Severing Note: Judgement", "Severing Note: Ascendant"],
  },
  {
    name: "Malevolent Encounter",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillType.ResonanceSkill, Rarity.Legendary],
      [Resonator.Jingran, Rarity.Legendary],
    ],
    aliases: ["Encroaching Yin", "Scorching Yang", "Netherworld Traverse", "Afterlife's Guide"],
  },
  {
    name: "Vernal Screen",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillType.ResonanceSkill, Rarity.Legendary],
      [Resonator.Suisui, Rarity.Legendary],
    ],
    aliases: ["Zephyr Stance", "Drizzle Stance", "Awakening Spring"],
  },
  {
    name: "Scroll Divination",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillType.ResonanceSkill, Rarity.Legendary],
      [Resonator.Youhu, Rarity.Legendary],
    ],
    aliases: ["Lucky Draw", "Antique Appraisal"],
  },
  {
    name: "Searchlight Service",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillType.ResonanceSkill, Rarity.Legendary],
      [Resonator.Lumi, Rarity.Legendary],
    ],
    aliases: ["Pounce", "Rebound"],
  },
  {
    name: "Phantom Frame",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillType.ResonanceSkill, Rarity.Legendary],
      [Resonator.Lucilla, Rarity.Legendary],
    ],
    aliases: ["Compensate", "Spotlight"],
  },
  {
    name: "Dream Blend",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillType.ResonanceSkill, Rarity.Legendary],
      [Resonator.Lily, Rarity.Legendary],
    ],
    aliases: ["Nightmare Blend", "Reverie Blend"],
  },
  {
    name: "Heartward by Moon",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillType.ResonanceSkill, Rarity.Legendary],
      [Resonator.Hsin, Rarity.Legendary],
    ],
  },
  {
    name: "Leihuang Master",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillType.ResonanceSkill, Rarity.Legendary],
      [Resonator.Yuanwu, Rarity.Legendary],
    ],
    aliases: ["Thunder Wedge"],
  },

  {
    name: "Resonating Slashes",
    tags: [
      [Misc.Skill, Rarity.Wuwillion],
      [SkillType.ResonanceSkill, Rarity.Wuwillion],
      [Resonator.RoverSpectro, Rarity.Wuwillion],
    ],
  },
];
