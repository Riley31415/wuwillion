import type { Answer } from "../answer.js";
import { Misc, Rarity, Resonator, SkillTrait, SkillType } from "../tags.js";

export const ATTACKS: Answer[] = [
  // the Normal Attack tab's title for each (nanoka 4.0.3, all in the 3.8 text), and its named Basic and Mid-air
  // Attacks as their own answers; the One in a Wuwillion is the starter Rover's again
  {
    name: "Wooly Attack",
    tags: [[Misc.Skill, Rarity.Common], [SkillType.BasicAttack, Rarity.Common], [Resonator.Encore, Rarity.Common]],
    aliases: ["Wooly Strike"],
  },
  {
    name: "POW POW",
    tags: [[Misc.Skill, Rarity.Common], [SkillType.BasicAttack, Rarity.Common], [Resonator.Chixia, Rarity.Common]],
  },
  {
    name: "Tuneslayer",
    tags: [[Misc.Skill, Rarity.Common], [SkillType.BasicAttack, Rarity.Common], [Resonator.RoverHavoc, Rarity.Common]],
  },
  {
    name: "Wind Cutter",
    tags: [[Misc.Skill, Rarity.Common], [SkillType.BasicAttack, Rarity.Common], [Resonator.RoverAero, Rarity.Common]],
  },
  {
    name: "Lone Lance",
    tags: [[Misc.Skill, Rarity.Common], [SkillType.BasicAttack, Rarity.Common], [Resonator.Jiyan, Rarity.Common]],
  },
  {
    name: "Slash of Breaking Dawn",
    tags: [[Misc.Skill, Rarity.Common], [SkillType.BasicAttack, Rarity.Common], [Resonator.Jinhsi, Rarity.Common]],
  },

  {
    name: "Origin Calculus",
    tags: [
      [Misc.Skill, Rarity.Uncommon],
      [SkillType.BasicAttack, Rarity.Common],
      [Resonator.Shorekeeper, Rarity.Uncommon],
    ],
  },
  {
    name: "Burgeoning",
    tags: [
      [Misc.Skill, Rarity.Uncommon],
      [SkillType.BasicAttack, Rarity.Common],
      [Resonator.Camellya, Rarity.Uncommon],
      [SkillTrait.BigHit, Rarity.Legendary, "with buff Sweet Dream"],
    ],
  },
  {
    name: "Blazing Enlightment",
    tags: [
      [Misc.Skill, Rarity.Uncommon],
      [SkillType.BasicAttack, Rarity.Common],
      [Resonator.Changli, Rarity.Uncommon],
    ],
  },
  {
    name: "Deterrence",
    tags: [
      [Misc.Skill, Rarity.Uncommon],
      [SkillType.BasicAttack, Rarity.Rare],
      [Resonator.RoverElectro, Rarity.Uncommon],
    ],
  },
  {
    name: "Silent Execution",
    tags: [
      [Misc.Skill, Rarity.Uncommon],
      [SkillType.BasicAttack, Rarity.Common],
      [Resonator.Carlotta, Rarity.Uncommon],
    ],
  },
  {
    name: "Zapstring's Dance",
    tags: [
      [Misc.Skill, Rarity.Uncommon],
      [SkillType.BasicAttack, Rarity.Common],
      [Resonator.Yinlin, Rarity.Uncommon],
    ],
  },
  {
    name: "Cultivation",
    tags: [
      [Misc.Skill, Rarity.Uncommon],
      [SkillType.BasicAttack, Rarity.Common],
      [Resonator.Verina, Rarity.Uncommon],
    ],
  },
  {
    name: "Movement of Life and Death",
    tags: [
      [Misc.Skill, Rarity.Uncommon],
      [SkillType.BasicAttack, Rarity.Common],
      [Resonator.Phrolova, Rarity.Uncommon],
    ],
  },
  {
    name: "Captain's Rhapsody",
    tags: [[Misc.Skill, Rarity.Uncommon], [SkillType.BasicAttack, Rarity.Rare], [Resonator.Brant, Rarity.Uncommon]],
  },
  {
    name: "Majestic Fists",
    tags: [
      [Misc.Skill, Rarity.Uncommon],
      [SkillType.BasicAttack, Rarity.Uncommon],
      [Resonator.Lingyang, Rarity.Uncommon],
    ],
  },

  {
    name: "Sword to Carve My Forms",
    tags: [[Misc.Skill, Rarity.Rare], [SkillType.BasicAttack, Rarity.Rare], [Resonator.Cartethyia, Rarity.Rare]],
  },
  {
    name: "Routine Negotiation",
    tags: [[Misc.Skill, Rarity.Rare], [SkillType.BasicAttack, Rarity.Rare], [Resonator.Zani, Rarity.Rare]],
  },
  {
    name: "Hunter's Path",
    tags: [[Misc.Skill, Rarity.Rare], [SkillType.BasicAttack, Rarity.Rare], [Resonator.Augusta, Rarity.Rare]],
  },
  {
    name: "Moon Steps",
    tags: [[Misc.Skill, Rarity.Rare], [SkillType.BasicAttack, Rarity.Rare], [Resonator.Iuno, Rarity.Rare]],
  },
  {
    name: "Reign of Silence",
    tags: [[Misc.Skill, Rarity.Rare], [SkillType.BasicAttack, Rarity.Rare], [Resonator.Chisa, Rarity.Rare]],
  },
  {
    name: "Locked Thread",
    tags: [[Misc.Skill, Rarity.Rare], [SkillType.BasicAttack, Rarity.Rare], [Resonator.Lucy, Rarity.Rare]],
  },
  {
    name: "Dimming Brush",
    tags: [[Misc.Skill, Rarity.Rare], [SkillType.BasicAttack, Rarity.Rare], [Resonator.Zhezhi, Rarity.Rare]],
  },
  {
    name: "O Come Divine Light",
    tags: [[Misc.Skill, Rarity.Rare], [SkillType.BasicAttack, Rarity.Rare], [Resonator.Phoebe, Rarity.Rare]],
  },
  {
    name: "Probe",
    tags: [[Misc.Skill, Rarity.Rare], [SkillType.BasicAttack, Rarity.Rare], [Resonator.XiangliYao, Rarity.Rare]],
  },
  {
    name: "Pero, Easy",
    tags: [[Misc.Skill, Rarity.Rare], [SkillType.BasicAttack, Rarity.Rare], [Resonator.Roccia, Rarity.Rare]],
  },
  {
    name: "Illusion Collapse",
    tags: [[Misc.Skill, Rarity.Rare], [SkillType.BasicAttack, Rarity.Rare], [Resonator.Cantarella, Rarity.Rare]],
  },
  {
    name: "Frigid Light",
    tags: [[Misc.Skill, Rarity.Rare], [SkillType.BasicAttack, Rarity.Rare], [Resonator.Sanhua, Rarity.Rare]],
  },
  {
    name: "Gnawing Fangs",
    tags: [[Misc.Skill, Rarity.Rare], [SkillType.BasicAttack, Rarity.Rare], [Resonator.Calcharo, Rarity.Rare]],
  },
  {
    name: "Feather as Blade",
    tags: [[Misc.Skill, Rarity.Rare], [SkillType.BasicAttack, Rarity.Rare], [Resonator.Yangyang, Rarity.Rare]],
  },
  {
    name: "Execution",
    tags: [[Misc.Skill, Rarity.Rare], [SkillType.BasicAttack, Rarity.Rare], [Resonator.Danjin, Rarity.Rare]],
  },

  {
    name: "Quadruple Time Steps",
    tags: [[Misc.Skill, Rarity.Epic], [SkillType.BasicAttack, Rarity.Epic], [Resonator.Ciaccona, Rarity.Epic]],
  },
  {
    name: "Impromptu Show",
    tags: [[Misc.Skill, Rarity.Epic], [SkillType.BasicAttack, Rarity.Epic], [Resonator.Mortefi, Rarity.Epic]],
  },
  {
    name: "Infinity Calibration",
    tags: [[Misc.Skill, Rarity.Epic], [SkillType.BasicAttack, Rarity.Epic], [Resonator.Aemeath, Rarity.Epic]],
  },
  {
    name: "Mix-'n'-Match",
    tags: [[Misc.Skill, Rarity.Epic], [SkillType.BasicAttack, Rarity.Epic], [Resonator.Rebecca, Rarity.Epic]],
  },
  {
    name: "Flaming Star",
    tags: [[Misc.Skill, Rarity.Epic], [SkillType.BasicAttack, Rarity.Epic], [Resonator.Lupa, Rarity.Epic]],
  },
  {
    name: "Slayer's Trigger",
    tags: [[Misc.Skill, Rarity.Epic], [SkillType.BasicAttack, Rarity.Epic], [Resonator.Galbrena, Rarity.Epic]],
  },
  {
    name: "Ground State Calibration",
    tags: [[Misc.Skill, Rarity.Epic], [SkillType.BasicAttack, Rarity.Epic], [Resonator.Mornye, Rarity.Epic]],
  },
  {
    name: "Destined Promise",
    tags: [[Misc.Skill, Rarity.Epic], [SkillType.BasicAttack, Rarity.Epic], [Resonator.Baizhi, Rarity.Epic]],
  },
  {
    name: "Chroma Drift",
    tags: [[Misc.Skill, Rarity.Epic], [SkillType.BasicAttack, Rarity.Epic], [Resonator.Lynae, Rarity.Epic]],
  },
  {
    name: "Inkwash",
    tags: [[Misc.Skill, Rarity.Epic], [SkillType.BasicAttack, Rarity.Epic], [Resonator.Qiuyuan, Rarity.Epic]],
  },
  {
    name: "One, Two, Three",
    tags: [[Misc.Skill, Rarity.Epic], [SkillType.BasicAttack, Rarity.Epic], [Resonator.Sigrika, Rarity.Epic]],
  },
  {
    name: "Dreamweaver's Banquet",
    tags: [[Misc.Skill, Rarity.Epic], [SkillType.BasicAttack, Rarity.Epic], [Resonator.Denia, Rarity.Epic]],
  },
  {
    name: "Flaming Sakura Blade Art",
    tags: [[Misc.Skill, Rarity.Epic], [SkillType.BasicAttack, Rarity.Epic], [Resonator.Hiyuki, Rarity.Epic]],
  },
  {
    name: "Succor and Smite",
    tags: [[Misc.Skill, Rarity.Epic], [SkillType.BasicAttack, Rarity.Epic], [Resonator.YangyangXuanling, Rarity.Epic]],
  },
  {
    name: "Death Snip",
    tags: [[Misc.Skill, Rarity.Epic], [SkillType.BasicAttack, Rarity.Epic], [Resonator.Chisa, Rarity.Epic]],
  },
  {
    name: "Necessary Measures",
    tags: [[Misc.Skill, Rarity.Epic], [SkillType.BasicAttack, Rarity.Epic], [Resonator.Carlotta, Rarity.Epic]],
  },
  {
    name: "Feral Roars",
    tags: [[Misc.Skill, Rarity.Epic], [SkillType.BasicAttack, Rarity.Epic], [Resonator.Lingyang, Rarity.Epic]],
  },
  {
    name: "Banner of Triumph",
    tags: [
      [Misc.Skill, Rarity.Epic],
      [SkillType.BasicAttack, Rarity.Epic],
      [Resonator.Jiyan, Rarity.Epic],
      [SkillTrait.MidAir, Rarity.Epic],
    ],
  },
  {
    name: "Ashfall Barrage",
    tags: [
      [Misc.Skill, Rarity.Epic],
      [SkillType.BasicAttack, Rarity.Epic],
      [Resonator.Galbrena, Rarity.Epic],
      [SkillTrait.MidAir, Rarity.Epic],
    ],
  },
  {
    name: "Breakthrough",
    tags: [[Misc.Skill, Rarity.Epic], [SkillType.BasicAttack, Rarity.Epic], [Resonator.Zani, Rarity.Epic]],
  },
  {
    name: "Riposte Strike",
    tags: [[Misc.Skill, Rarity.Epic], [SkillType.BasicAttack, Rarity.Epic], [Resonator.RoverElectro, Rarity.Epic]],
    aliases: ["Riposte Strike: Crumble"],
  },
  {
    name: "Thread Shredding",
    tags: [[Misc.Skill, Rarity.Epic], [SkillType.BasicAttack, Rarity.Epic], [Resonator.Lucy, Rarity.Epic]],
  },
  {
    name: "Spark Collision",
    tags: [[Misc.Skill, Rarity.Epic], [SkillType.BasicAttack, Rarity.Epic], [Resonator.Lynae, Rarity.Epic]],
  },

  {
    name: "Half Truths",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillType.BasicAttack, Rarity.Legendary],
      [Resonator.Aalto, Rarity.Legendary],
    ],
  },
  {
    name: "Concealed Edge",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillType.BasicAttack, Rarity.Legendary],
      [Resonator.Taoqi, Rarity.Legendary],
    ],
  },
  {
    name: "Fengyiquan",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillType.BasicAttack, Rarity.Legendary],
      [Resonator.Jianxin, Rarity.Legendary],
    ],
  },
  {
    name: "Such is Light",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillType.BasicAttack, Rarity.Legendary],
      [Resonator.LuukHerssen, Rarity.Legendary],
    ],
  },
  {
    name: "Furled Canopy",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillType.BasicAttack, Rarity.Legendary],
      [Resonator.Suoming, Rarity.Legendary],
    ],
  },
  {
    name: "Hexagram Calls, Lightning Falls",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillType.BasicAttack, Rarity.Legendary],
      [Resonator.Buling, Rarity.Legendary],
    ],
  },
  {
    name: "Strings to Steel",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillType.BasicAttack, Rarity.Legendary],
      [Resonator.Qingxiao, Rarity.Legendary],
    ],
  },
  {
    name: "Edge of Life and Death",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillType.BasicAttack, Rarity.Legendary],
      [Resonator.Jingran, Rarity.Legendary],
    ],
  },
  {
    name: "Unraveled Spring",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillType.BasicAttack, Rarity.Legendary],
      [Resonator.Suisui, Rarity.Legendary],
    ],
  },
  {
    name: "Frosty Punches",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillType.BasicAttack, Rarity.Legendary],
      [Resonator.Youhu, Rarity.Legendary],
    ],
  },
  {
    name: "Navigation Support",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillType.BasicAttack, Rarity.Legendary],
      [Resonator.Lumi, Rarity.Legendary],
    ],
  },
  {
    name: "Snapshot",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillType.BasicAttack, Rarity.Legendary],
      [Resonator.Lucilla, Rarity.Legendary],
    ],
  },
  {
    name: "Mend and Cleanse",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillType.BasicAttack, Rarity.Legendary],
      [Resonator.Lily, Rarity.Legendary],
    ],
  },
  {
    name: "Manifold Bloom",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillType.BasicAttack, Rarity.Legendary],
      [Resonator.Hsin, Rarity.Legendary],
    ],
  },
  {
    name: "Leihuangquan",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillType.BasicAttack, Rarity.Legendary],
      [Resonator.Yuanwu, Rarity.Legendary],
    ],
  },
  {
    name: "Customary Greetings",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillType.BasicAttack, Rarity.Legendary],
      [Resonator.Carlotta, Rarity.Legendary],
      [SkillTrait.MidAir, Rarity.Legendary],
    ],
  },
  {
    name: "Firestrike",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillType.BasicAttack, Rarity.Legendary],
      [Resonator.Lupa, Rarity.Legendary],
      [SkillTrait.MidAir, Rarity.Legendary],
    ],
  },
  {
    name: "Starfall",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillType.BasicAttack, Rarity.Legendary],
      [Resonator.Lupa, Rarity.Legendary],
    ],
  },
  {
    name: "Rending Lunge",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillType.BasicAttack, Rarity.Legendary],
      [Resonator.Chisa, Rarity.Legendary],
    ],
  },
  {
    name: "Thread Withdrawn",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillType.BasicAttack, Rarity.Legendary],
      [Resonator.Chisa, Rarity.Legendary],
    ],
  },
  {
    name: "Elucidated",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillType.BasicAttack, Rarity.Legendary],
      [Resonator.Sigrika, Rarity.Legendary],
    ],
  },
  {
    name: "Drink Soul",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillType.BasicAttack, Rarity.Legendary],
      [Resonator.Jingran, Rarity.Legendary],
    ],
  },
  {
    name: "Devil's Bane",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillType.BasicAttack, Rarity.Legendary],
      [Resonator.Jingran, Rarity.Legendary],
    ],
  },
  {
    name: "Unfurled Canopy",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillType.BasicAttack, Rarity.Legendary],
      [Resonator.Suoming, Rarity.Legendary],
    ],
    aliases: ["Whirling Thunder"],
  },
  {
    name: "Pillars Aligned",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillType.BasicAttack, Rarity.Legendary],
      [Resonator.Hsin, Rarity.Legendary],
    ],
  },
  {
    name: "Reign at Ease",
    tags: [
      [Misc.Skill, Rarity.Legendary],
      [SkillType.BasicAttack, Rarity.Legendary],
      [Resonator.Hsin, Rarity.Legendary],
      [SkillTrait.MidAir, Rarity.Legendary],
    ],
  },

  {
    name: "Vibration Manifestation",
    tags: [
      [Misc.Skill, Rarity.Wuwillion],
      [SkillType.BasicAttack, Rarity.Wuwillion],
      [Resonator.RoverSpectro, Rarity.Wuwillion],
    ],
  },
];
