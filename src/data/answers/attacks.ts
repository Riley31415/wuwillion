import type { Answer } from "../answer.js";
import { Kind, Rarity, Resonator, SkillTrait, SkillType } from "../tags.js";

export const ATTACKS: Answer[] = [
  // the Normal Attack tab's title for each (nanoka 4.0.3, all in the 3.8 text), and its named Basic and Mid-air
  // Attacks as their own answers; the One in a Wuwillion is the starter Rover's again
  {
    name: "Wooly Attack",
    tags: [[Kind.Skill, Rarity.Common], [SkillType.BasicAttack, Rarity.Common], [Resonator.Encore, Rarity.Common]],
    aliases: ["Wooly Strike"],
  },
  {
    name: "POW POW",
    tags: [[Kind.Skill, Rarity.Common], [SkillType.BasicAttack, Rarity.Common], [Resonator.Chixia, Rarity.Common]],
  },
  {
    name: "Tuneslayer",
    tags: [[Kind.Skill, Rarity.Common], [SkillType.BasicAttack, Rarity.Common], [Resonator.RoverHavoc, Rarity.Common]],
  },
  {
    name: "Wind Cutter",
    tags: [[Kind.Skill, Rarity.Common], [SkillType.BasicAttack, Rarity.Common], [Resonator.RoverAero, Rarity.Common]],
  },
  {
    name: "Lone Lance",
    tags: [[Kind.Skill, Rarity.Common], [SkillType.BasicAttack, Rarity.Common], [Resonator.Jiyan, Rarity.Common]],
  },
  {
    name: "Slash of Breaking Dawn",
    tags: [[Kind.Skill, Rarity.Common], [SkillType.BasicAttack, Rarity.Common], [Resonator.Jinhsi, Rarity.Common]],
  },

  {
    name: "Origin Calculus",
    tags: [
      [Kind.Skill, Rarity.Uncommon],
      [SkillType.BasicAttack, Rarity.Common],
      [Resonator.Shorekeeper, Rarity.Uncommon],
    ],
  },
  {
    name: "Burgeoning",
    tags: [
      [Kind.Skill, Rarity.Uncommon],
      [SkillType.BasicAttack, Rarity.Common],
      [Resonator.Camellya, Rarity.Uncommon],
      [SkillTrait.BigHit, Rarity.Legendary, "with buff Sweet Dream"],
    ],
  },
  {
    name: "Blazing Enlightment",
    tags: [
      [Kind.Skill, Rarity.Uncommon],
      [SkillType.BasicAttack, Rarity.Common],
      [Resonator.Changli, Rarity.Uncommon],
    ],
  },
  {
    name: "Deterrence",
    tags: [
      [Kind.Skill, Rarity.Uncommon],
      [SkillType.BasicAttack, Rarity.Rare],
      [Resonator.RoverElectro, Rarity.Uncommon],
    ],
  },
  {
    name: "Silent Execution",
    tags: [
      [Kind.Skill, Rarity.Uncommon],
      [SkillType.BasicAttack, Rarity.Common],
      [Resonator.Carlotta, Rarity.Uncommon],
    ],
  },
  {
    name: "Zapstring's Dance",
    tags: [
      [Kind.Skill, Rarity.Uncommon],
      [SkillType.BasicAttack, Rarity.Common],
      [Resonator.Yinlin, Rarity.Uncommon],
    ],
  },
  {
    name: "Cultivation",
    tags: [
      [Kind.Skill, Rarity.Uncommon],
      [SkillType.BasicAttack, Rarity.Common],
      [Resonator.Verina, Rarity.Uncommon],
    ],
  },
  {
    name: "Movement of Life and Death",
    tags: [
      [Kind.Skill, Rarity.Uncommon],
      [SkillType.BasicAttack, Rarity.Common],
      [Resonator.Phrolova, Rarity.Uncommon],
    ],
  },
  {
    name: "Captain's Rhapsody",
    tags: [[Kind.Skill, Rarity.Uncommon], [SkillType.BasicAttack, Rarity.Rare], [Resonator.Brant, Rarity.Uncommon]],
  },
  {
    name: "Majestic Fists",
    tags: [
      [Kind.Skill, Rarity.Uncommon],
      [SkillType.BasicAttack, Rarity.Uncommon],
      [Resonator.Lingyang, Rarity.Uncommon],
    ],
  },

  {
    name: "Sword to Carve My Forms",
    tags: [[Kind.Skill, Rarity.Rare], [SkillType.BasicAttack, Rarity.Rare], [Resonator.Cartethyia, Rarity.Rare]],
  },
  {
    name: "Routine Negotiation",
    tags: [[Kind.Skill, Rarity.Rare], [SkillType.BasicAttack, Rarity.Rare], [Resonator.Zani, Rarity.Rare]],
  },
  {
    name: "Hunter's Path",
    tags: [[Kind.Skill, Rarity.Rare], [SkillType.BasicAttack, Rarity.Rare], [Resonator.Augusta, Rarity.Rare]],
  },
  {
    name: "Moon Steps",
    tags: [[Kind.Skill, Rarity.Rare], [SkillType.BasicAttack, Rarity.Rare], [Resonator.Iuno, Rarity.Rare]],
  },
  {
    name: "Reign of Silence",
    tags: [[Kind.Skill, Rarity.Rare], [SkillType.BasicAttack, Rarity.Rare], [Resonator.Chisa, Rarity.Rare]],
  },
  {
    name: "Locked Thread",
    tags: [[Kind.Skill, Rarity.Rare], [SkillType.BasicAttack, Rarity.Rare], [Resonator.Lucy, Rarity.Rare]],
  },
  {
    name: "Dimming Brush",
    tags: [[Kind.Skill, Rarity.Rare], [SkillType.BasicAttack, Rarity.Rare], [Resonator.Zhezhi, Rarity.Rare]],
  },
  {
    name: "O Come Divine Light",
    tags: [[Kind.Skill, Rarity.Rare], [SkillType.BasicAttack, Rarity.Rare], [Resonator.Phoebe, Rarity.Rare]],
  },
  {
    name: "Probe",
    tags: [[Kind.Skill, Rarity.Rare], [SkillType.BasicAttack, Rarity.Rare], [Resonator.XiangliYao, Rarity.Rare]],
  },
  {
    name: "Pero, Easy",
    tags: [[Kind.Skill, Rarity.Rare], [SkillType.BasicAttack, Rarity.Rare], [Resonator.Roccia, Rarity.Rare]],
  },
  {
    name: "Illusion Collapse",
    tags: [[Kind.Skill, Rarity.Rare], [SkillType.BasicAttack, Rarity.Rare], [Resonator.Cantarella, Rarity.Rare]],
  },
  {
    name: "Frigid Light",
    tags: [[Kind.Skill, Rarity.Rare], [SkillType.BasicAttack, Rarity.Rare], [Resonator.Sanhua, Rarity.Rare]],
  },
  {
    name: "Gnawing Fangs",
    tags: [[Kind.Skill, Rarity.Rare], [SkillType.BasicAttack, Rarity.Rare], [Resonator.Calcharo, Rarity.Rare]],
  },
  {
    name: "Feather as Blade",
    tags: [[Kind.Skill, Rarity.Rare], [SkillType.BasicAttack, Rarity.Rare], [Resonator.Yangyang, Rarity.Rare]],
  },
  {
    name: "Execution",
    tags: [[Kind.Skill, Rarity.Rare], [SkillType.BasicAttack, Rarity.Rare], [Resonator.Danjin, Rarity.Rare]],
  },

  {
    name: "Quadruple Time Steps",
    tags: [[Kind.Skill, Rarity.Epic], [SkillType.BasicAttack, Rarity.Epic], [Resonator.Ciaccona, Rarity.Epic]],
  },
  {
    name: "Impromptu Show",
    tags: [[Kind.Skill, Rarity.Epic], [SkillType.BasicAttack, Rarity.Epic], [Resonator.Mortefi, Rarity.Epic]],
  },
  {
    name: "Infinity Calibration",
    tags: [[Kind.Skill, Rarity.Epic], [SkillType.BasicAttack, Rarity.Epic], [Resonator.Aemeath, Rarity.Epic]],
  },
  {
    name: "Mix-'n'-Match",
    tags: [[Kind.Skill, Rarity.Epic], [SkillType.BasicAttack, Rarity.Epic], [Resonator.Rebecca, Rarity.Epic]],
  },
  {
    name: "Flaming Star",
    tags: [[Kind.Skill, Rarity.Epic], [SkillType.BasicAttack, Rarity.Epic], [Resonator.Lupa, Rarity.Epic]],
  },
  {
    name: "Slayer's Trigger",
    tags: [[Kind.Skill, Rarity.Epic], [SkillType.BasicAttack, Rarity.Epic], [Resonator.Galbrena, Rarity.Epic]],
  },
  {
    name: "Ground State Calibration",
    tags: [[Kind.Skill, Rarity.Epic], [SkillType.BasicAttack, Rarity.Epic], [Resonator.Mornye, Rarity.Epic]],
  },
  {
    name: "Destined Promise",
    tags: [[Kind.Skill, Rarity.Epic], [SkillType.BasicAttack, Rarity.Epic], [Resonator.Baizhi, Rarity.Epic]],
  },
  {
    name: "Chroma Drift",
    tags: [[Kind.Skill, Rarity.Epic], [SkillType.BasicAttack, Rarity.Epic], [Resonator.Lynae, Rarity.Epic]],
  },
  {
    name: "Inkwash",
    tags: [[Kind.Skill, Rarity.Epic], [SkillType.BasicAttack, Rarity.Epic], [Resonator.Qiuyuan, Rarity.Epic]],
  },
  {
    name: "One, Two, Three",
    tags: [[Kind.Skill, Rarity.Epic], [SkillType.BasicAttack, Rarity.Epic], [Resonator.Sigrika, Rarity.Epic]],
  },
  {
    name: "Dreamweaver's Banquet",
    tags: [[Kind.Skill, Rarity.Epic], [SkillType.BasicAttack, Rarity.Epic], [Resonator.Denia, Rarity.Epic]],
  },
  {
    name: "Flaming Sakura Blade Art",
    tags: [[Kind.Skill, Rarity.Epic], [SkillType.BasicAttack, Rarity.Epic], [Resonator.Hiyuki, Rarity.Epic]],
  },
  {
    name: "Succor and Smite",
    tags: [[Kind.Skill, Rarity.Epic], [SkillType.BasicAttack, Rarity.Epic], [Resonator.YangyangXuanling, Rarity.Epic]],
  },
  {
    name: "Death Snip",
    tags: [[Kind.Skill, Rarity.Epic], [SkillType.BasicAttack, Rarity.Epic], [Resonator.Chisa, Rarity.Epic]],
  },
  {
    name: "Necessary Measures",
    tags: [[Kind.Skill, Rarity.Epic], [SkillType.BasicAttack, Rarity.Epic], [Resonator.Carlotta, Rarity.Epic]],
  },
  {
    name: "Feral Roars",
    tags: [[Kind.Skill, Rarity.Epic], [SkillType.BasicAttack, Rarity.Epic], [Resonator.Lingyang, Rarity.Epic]],
  },
  {
    name: "Banner of Triumph",
    tags: [
      [Kind.Skill, Rarity.Epic],
      [SkillType.BasicAttack, Rarity.Epic],
      [Resonator.Jiyan, Rarity.Epic],
      [SkillTrait.MidAir, Rarity.Epic],
    ],
  },
  {
    name: "Ashfall Barrage",
    tags: [
      [Kind.Skill, Rarity.Epic],
      [SkillType.BasicAttack, Rarity.Epic],
      [Resonator.Galbrena, Rarity.Epic],
      [SkillTrait.MidAir, Rarity.Epic],
    ],
  },
  {
    name: "Breakthrough",
    tags: [[Kind.Skill, Rarity.Epic], [SkillType.BasicAttack, Rarity.Epic], [Resonator.Zani, Rarity.Epic]],
  },
  {
    name: "Riposte Strike",
    tags: [[Kind.Skill, Rarity.Epic], [SkillType.BasicAttack, Rarity.Epic], [Resonator.RoverElectro, Rarity.Epic]],
    aliases: ["Riposte Strike: Crumble"],
  },
  {
    name: "Thread Shredding",
    tags: [[Kind.Skill, Rarity.Epic], [SkillType.BasicAttack, Rarity.Epic], [Resonator.Lucy, Rarity.Epic]],
  },
  {
    name: "Spark Collision",
    tags: [[Kind.Skill, Rarity.Epic], [SkillType.BasicAttack, Rarity.Epic], [Resonator.Lynae, Rarity.Epic]],
  },

  {
    name: "Half Truths",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillType.BasicAttack, Rarity.Legendary],
      [Resonator.Aalto, Rarity.Legendary],
    ],
  },
  {
    name: "Concealed Edge",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillType.BasicAttack, Rarity.Legendary],
      [Resonator.Taoqi, Rarity.Legendary],
    ],
  },
  {
    name: "Fengyiquan",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillType.BasicAttack, Rarity.Legendary],
      [Resonator.Jianxin, Rarity.Legendary],
    ],
  },
  {
    name: "Such is Light",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillType.BasicAttack, Rarity.Legendary],
      [Resonator.LuukHerssen, Rarity.Legendary],
    ],
  },
  {
    name: "Furled Canopy",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillType.BasicAttack, Rarity.Legendary],
      [Resonator.Suoming, Rarity.Legendary],
    ],
  },
  {
    name: "Hexagram Calls, Lightning Falls",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillType.BasicAttack, Rarity.Legendary],
      [Resonator.Buling, Rarity.Legendary],
    ],
  },
  {
    name: "Strings to Steel",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillType.BasicAttack, Rarity.Legendary],
      [Resonator.Qingxiao, Rarity.Legendary],
    ],
  },
  {
    name: "Edge of Life and Death",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillType.BasicAttack, Rarity.Legendary],
      [Resonator.Jingran, Rarity.Legendary],
    ],
  },
  {
    name: "Unraveled Spring",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillType.BasicAttack, Rarity.Legendary],
      [Resonator.Suisui, Rarity.Legendary],
    ],
  },
  {
    name: "Frosty Punches",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillType.BasicAttack, Rarity.Legendary],
      [Resonator.Youhu, Rarity.Legendary],
    ],
  },
  {
    name: "Navigation Support",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillType.BasicAttack, Rarity.Legendary],
      [Resonator.Lumi, Rarity.Legendary],
    ],
  },
  {
    name: "Snapshot",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillType.BasicAttack, Rarity.Legendary],
      [Resonator.Lucilla, Rarity.Legendary],
    ],
  },
  {
    name: "Mend and Cleanse",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillType.BasicAttack, Rarity.Legendary],
      [Resonator.Lily, Rarity.Legendary],
    ],
  },
  {
    name: "Manifold Bloom",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillType.BasicAttack, Rarity.Legendary],
      [Resonator.Hsin, Rarity.Legendary],
    ],
  },
  {
    name: "Leihuangquan",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillType.BasicAttack, Rarity.Legendary],
      [Resonator.Yuanwu, Rarity.Legendary],
    ],
  },
  {
    name: "Customary Greetings",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillType.BasicAttack, Rarity.Legendary],
      [Resonator.Carlotta, Rarity.Legendary],
      [SkillTrait.MidAir, Rarity.Legendary],
    ],
  },
  {
    name: "Firestrike",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillType.BasicAttack, Rarity.Legendary],
      [Resonator.Lupa, Rarity.Legendary],
      [SkillTrait.MidAir, Rarity.Legendary],
    ],
  },
  {
    name: "Starfall",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillType.BasicAttack, Rarity.Legendary],
      [Resonator.Lupa, Rarity.Legendary],
    ],
  },
  {
    name: "Rending Lunge",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillType.BasicAttack, Rarity.Legendary],
      [Resonator.Chisa, Rarity.Legendary],
    ],
  },
  {
    name: "Thread Withdrawn",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillType.BasicAttack, Rarity.Legendary],
      [Resonator.Chisa, Rarity.Legendary],
    ],
  },
  {
    name: "Elucidated",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillType.BasicAttack, Rarity.Legendary],
      [Resonator.Sigrika, Rarity.Legendary],
    ],
  },
  {
    name: "Drink Soul",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillType.BasicAttack, Rarity.Legendary],
      [Resonator.Jingran, Rarity.Legendary],
    ],
  },
  {
    name: "Devil's Bane",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillType.BasicAttack, Rarity.Legendary],
      [Resonator.Jingran, Rarity.Legendary],
    ],
  },
  {
    name: "Unfurled Canopy",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillType.BasicAttack, Rarity.Legendary],
      [Resonator.Suoming, Rarity.Legendary],
    ],
    aliases: ["Whirling Thunder"],
  },
  {
    name: "Pillars Aligned",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillType.BasicAttack, Rarity.Legendary],
      [Resonator.Hsin, Rarity.Legendary],
    ],
  },
  {
    name: "Reign at Ease",
    tags: [
      [Kind.Skill, Rarity.Legendary],
      [SkillType.BasicAttack, Rarity.Legendary],
      [Resonator.Hsin, Rarity.Legendary],
      [SkillTrait.MidAir, Rarity.Legendary],
    ],
  },

  {
    name: "Vibration Manifestation",
    tags: [
      [Kind.Skill, Rarity.Wuwillion],
      [SkillType.BasicAttack, Rarity.Wuwillion],
      [Resonator.RoverSpectro, Rarity.Wuwillion],
    ],
  },
];
