import type { Answer } from "../answer.js";
import { Kind, MechanicType, Rarity, Resonator, StatType } from "../tags.js";

export const OUTROS: Answer[] = [
  // what each Outro does (nanoka 4.0.3's Outro text): a buff with its value, another strength of it its own
  // answer; neither the resonator nor the Outro's own name counts
  {
    name: "All-DMG Amplification 15%",
    tags: [
      [Kind.OutroEffect, Rarity.Common],
      [Resonator.Verina, Rarity.Common],
      [Resonator.Baizhi, Rarity.Common],
      [Resonator.Shorekeeper, Rarity.Common],
      [Resonator.Buling, Rarity.Common],
      [Resonator.Augusta, Rarity.Common],
      [Resonator.Rebecca, Rarity.Common],
      [Resonator.Lynae, Rarity.Common],
      [Resonator.Denia, Rarity.Common],
    ],
    aliases: ["All-Attribute DMG Amplification 15%"],
  },
  {
    name: "All-DMG Amplification 25%",
    tags: [
      [Kind.OutroEffect, Rarity.Common],
      [Resonator.Mornye, Rarity.Common],
      [Resonator.Lily, Rarity.Common],
      [Resonator.Suisui, Rarity.Common],
      [Resonator.RoverElectro, Rarity.Common],
    ],
    aliases: ["All-Attribute DMG Amplification 25%"],
  },
  {
    name: "Basic Attack DMG Amplification 38%",
    tags: [[Kind.OutroEffect, Rarity.Common], [Resonator.Sanhua, Rarity.Common]],
    aliases: ["Basic Amp 38%"],
  },
  {
    name: "Heavy Attack DMG Amplification 38%",
    tags: [[Kind.OutroEffect, Rarity.Common], [Resonator.Mortefi, Rarity.Common]],
    aliases: ["Heavy Amp 38%"],
  },
  {
    name: "Healing",
    tags: [
      [Kind.OutroEffect, Rarity.Common],
      [Kind.DamageType, Rarity.Rare],
      [Kind.Mechanic, Rarity.Common],
      [Resonator.Verina, Rarity.Common],
      [Resonator.Baizhi, Rarity.Common],
      [Resonator.Buling, Rarity.Common],
      [Resonator.Suisui, Rarity.Common],
      [MechanicType.Kit, Rarity.Common],
    ],
    aliases: ["Heal", "Heal over Time"],
  },

  {
    name: "Resonance Liberation DMG Amplification 38%",
    tags: [[Kind.OutroEffect, Rarity.Rare], [Resonator.Jianxin, Rarity.Uncommon]],
    aliases: ["Liberation Amp 38%"],
  },
  {
    name: "Resonance Skill DMG Amplification 38%",
    tags: [[Kind.OutroEffect, Rarity.Rare], [Resonator.Taoqi, Rarity.Uncommon], [Resonator.Lumi, Rarity.Uncommon]],
    aliases: ["Skill Amp 38%"],
  },
  {
    name: "Basic Attack DMG Amplification 25%",
    tags: [
      [Kind.OutroEffect, Rarity.Common],
      [Resonator.Lupa, Rarity.Uncommon],
      [Resonator.Roccia, Rarity.Uncommon],
      [Resonator.Lucy, Rarity.Uncommon],
    ],
    aliases: ["Basic Amp 25%"],
  },
  {
    name: "Heavy Attack DMG Amplification 25%",
    tags: [[Kind.OutroEffect, Rarity.Common], [Resonator.Phrolova, Rarity.Uncommon]],
    aliases: ["Heavy Amp 25%"],
  },
  {
    name: "Resonance Liberation DMG Amplification 25%",
    tags: [
      [Kind.OutroEffect, Rarity.Common],
      [Resonator.Changli, Rarity.Uncommon],
      [Resonator.Yinlin, Rarity.Uncommon],
      [Resonator.Lynae, Rarity.Uncommon],
    ],
    aliases: ["Liberation Amp 25%"],
  },
  {
    name: "Resonance Skill DMG Amplification 25%",
    tags: [
      [Kind.OutroEffect, Rarity.Common],
      [Resonator.Zhezhi, Rarity.Uncommon],
      [Resonator.Brant, Rarity.Uncommon],
      [Resonator.Cantarella, Rarity.Uncommon],
      [Resonator.Suoming, Rarity.Uncommon],
    ],
    aliases: ["Skill Amp 25%"],
  },
  {
    name: "Fusion DMG Amplification 20%",
    tags: [
      [Kind.OutroEffect, Rarity.Common],
      [Resonator.Changli, Rarity.Uncommon],
      [Resonator.Brant, Rarity.Uncommon],
      [Resonator.Lupa, Rarity.Uncommon],
    ],
    aliases: ["Fusion Amp 20%"],
  },
  {
    name: "Havoc DMG Amplification 20%",
    tags: [
      [Kind.OutroEffect, Rarity.Common],
      [Resonator.Roccia, Rarity.Uncommon],
      [Resonator.Cantarella, Rarity.Uncommon],
      [Resonator.Phrolova, Rarity.Uncommon],
      [Resonator.YangyangXuanling, Rarity.Uncommon],
    ],
    aliases: ["Havoc Amp 20%"],
  },
  {
    name: "Electro DMG Amplification 20%",
    tags: [
      [Kind.OutroEffect, Rarity.Common],
      [Resonator.Yinlin, Rarity.Uncommon],
      [Resonator.Suoming, Rarity.Uncommon],
      [Resonator.Hsin, Rarity.Uncommon],
    ],
    aliases: ["Electro Amp 20%"],
  },
  {
    name: "Glacio DMG Amplification 20%",
    tags: [
      [Kind.OutroEffect, Rarity.Common],
      [Resonator.Zhezhi, Rarity.Uncommon],
      [Resonator.Hiyuki, Rarity.Uncommon],
    ],
    aliases: ["Glacio Amp 20%"],
  },
  {
    name: "Coordinated Attack",
    tags: [
      [Kind.OutroEffect, Rarity.Uncommon],
      [Kind.DamageType, Rarity.Uncommon],
      [Kind.Mechanic, Rarity.Common],
      [Resonator.Jiyan, Rarity.Uncommon],
      [Resonator.XiangliYao, Rarity.Uncommon],
      [MechanicType.Kit, Rarity.Uncommon],
    ],
    aliases: ["Coord Attack"],
  },

  {
    name: "Deal Fusion DMG",
    tags: [
      [Kind.OutroEffect, Rarity.Rare],
      [Resonator.Encore, Rarity.Rare],
      [Resonator.Chixia, Rarity.Rare],
      [Resonator.Galbrena, Rarity.Rare],
      [Resonator.Jingran, Rarity.Rare],
    ],
    aliases: ["Fusion DMG", "Fusion Damage"],
  },
  {
    name: "Deal Havoc DMG",
    tags: [
      [Kind.OutroEffect, Rarity.Rare],
      [Resonator.RoverHavoc, Rarity.Rare],
      [Resonator.Camellya, Rarity.Rare],
      [Resonator.YangyangXuanling, Rarity.Rare],
    ],
    aliases: ["Havoc DMG", "Havoc Damage"],
  },
  {
    name: "Deal Aero DMG",
    tags: [
      [Kind.OutroEffect, Rarity.Rare],
      [Resonator.Iuno, Rarity.Rare],
      [Resonator.Qiuyuan, Rarity.Rare],
      [Resonator.Sigrika, Rarity.Rare],
      [Resonator.Qingxiao, Rarity.Rare],
    ],
    aliases: ["Aero DMG", "Aero Damage"],
  },
  {
    name: "Deal Electro DMG",
    tags: [
      [Kind.OutroEffect, Rarity.Rare],
      [Resonator.Calcharo, Rarity.Rare],
      [Resonator.Rebecca, Rarity.Rare],
      [Resonator.Hsin, Rarity.Rare],
    ],
    aliases: ["Electro DMG", "Electro Damage"],
  },
  {
    name: "Deal Glacio DMG",
    tags: [[Kind.OutroEffect, Rarity.Rare], [Resonator.Lingyang, Rarity.Rare], [Resonator.Carlotta, Rarity.Rare]],
    aliases: ["Glacio DMG", "Glacio Damage"],
  },
  {
    name: "Deal Spectro DMG",
    tags: [
      [Kind.OutroEffect, Rarity.Rare],
      [Resonator.Phoebe, Rarity.Rare],
      [Resonator.Zani, Rarity.Rare],
      [Resonator.Lynae, Rarity.Rare],
      [Resonator.LuukHerssen, Rarity.Rare],
    ],
    aliases: ["Spectro DMG", "Spectro Damage"],
  },
  {
    name: "Havoc DMG Amplification 23%",
    tags: [[Kind.OutroEffect, Rarity.Rare], [Resonator.Danjin, Rarity.Rare]],
    aliases: ["Havoc Amp 23%"],
  },
  {
    name: "Aero DMG Amplification 23%",
    tags: [[Kind.OutroEffect, Rarity.Rare], [Resonator.Aalto, Rarity.Rare]],
    aliases: ["Aero Amp 23%"],
  },
  {
    name: "Heavy Attack DMG Amplification 50%",
    tags: [[Kind.OutroEffect, Rarity.Rare], [Resonator.Iuno, Rarity.Rare]],
    aliases: ["Heavy Amp 50%"],
  },
  {
    name: "Echo Skill DMG Amplification 50%",
    tags: [[Kind.OutroEffect, Rarity.Rare], [Resonator.Qiuyuan, Rarity.Rare], [Resonator.Lucilla, Rarity.Rare]],
    aliases: ["Echo Skill Amp 50%", "Echo Amp 50%"],
  },
  {
    name: "Aero Erosion DMG Amplification 100%",
    tags: [[Kind.OutroEffect, Rarity.Rare], [Resonator.Ciaccona, Rarity.Rare]],
    aliases: ["Aero Erosion Amp 100%", "Erosion Amp 100%"],
  },
  {
    name: "All-DMG Amplification 20%",
    tags: [
      [Kind.OutroEffect, Rarity.Rare],
      [Resonator.Hsin, Rarity.Rare],
      [Resonator.Lucy, Rarity.Rare],
      [Resonator.Aemeath, Rarity.Rare],
    ],
    aliases: ["All-Attribute DMG Amplification 20%"],
  },

  {
    name: "Spectro DMG Amplification 20%",
    tags: [[Kind.OutroEffect, Rarity.Epic], [Resonator.Zani, Rarity.Epic]],
    aliases: ["Spectro Amp 20%"],
  },
  {
    name: "Aero DMG Amplification 17.5%",
    tags: [[Kind.OutroEffect, Rarity.Epic], [Resonator.Cartethyia, Rarity.Epic]],
    aliases: ["Aero Amp 17.5%"],
  },
  {
    name: "Coordinated Attack DMG Amplification 100%",
    tags: [[Kind.OutroEffect, Rarity.Epic], [Resonator.Youhu, Rarity.Epic]],
    aliases: ["Coordinated Attack Amp 100%", "Coord Attack Amp 100%"],
  },
  {
    name: "Spectro Frazzle DMG Amplification 100%",
    tags: [[Kind.OutroEffect, Rarity.Epic], [Resonator.Phoebe, Rarity.Epic]],
    aliases: ["Spectro Frazzle Amp 100%", "Frazzle Amp 100%"],
  },
  {
    name: "Fusion Burst DMG Amplification 60%",
    tags: [[Kind.OutroEffect, Rarity.Epic], [Resonator.Denia, Rarity.Epic]],
    aliases: ["Fusion Burst Amp 60%"],
  },
  {
    name: "Glacio Chafe DMG Amplification 60%",
    tags: [[Kind.OutroEffect, Rarity.Epic], [Resonator.Lucilla, Rarity.Epic]],
    aliases: ["Glacio Chafe Amp 60%"],
  },
  {
    name: "Heavy Attack DMG Amplification 35%",
    tags: [[Kind.OutroEffect, Rarity.Epic, "at full Overlimit"], [Resonator.Rebecca, Rarity.Epic]],
    aliases: ["Heavy Amp 35%"],
  },
  {
    name: "All-DMG Amplification 10%",
    tags: [[Kind.OutroEffect, Rarity.Epic, "to every teammate, 20% if they inflict her mode's status"],
      [Resonator.Aemeath, Rarity.Epic]],
    aliases: ["All-Attribute DMG Amplification 10%"],
  },
  {
    name: "All-DMG Amplification 40%",
    tags: [[Kind.OutroEffect, Rarity.Epic, "after Tune Strain - Shifting"], [Resonator.Denia, Rarity.Epic]],
    aliases: ["All-Attribute DMG Amplification 40%"],
  },
  {
    name: "Spectro RES Reduction 10%",
    tags: [[Kind.OutroEffect, Rarity.Epic], [Resonator.Phoebe, Rarity.Epic]],
    aliases: ["Spectro RES Shred 10%", "RES Shred 10%", "RES Reduction 10%"],
  },
  {
    name: "DMG Reduction 30%",
    tags: [[Kind.OutroEffect, Rarity.Epic], [Resonator.Lucy, Rarity.Epic]],
    aliases: ["Damage Reduction 30%"],
  },
  {
    name: "Max Negative Status Stacks +3",
    tags: [[Kind.OutroEffect, Rarity.Epic], [Resonator.RoverAero, Rarity.Epic], [Resonator.Chisa, Rarity.Epic]],
    aliases: ["Negative Status Stack Cap +3", "Max Aero Erosion Stacks +3"],
  },
  {
    name: "Stagnate",
    tags: [[Kind.OutroEffect, Rarity.Epic], [Resonator.Sigrika, Rarity.Epic], [Resonator.Lucy, Rarity.Epic]],
    aliases: ["Stagnation"],
  },
  {
    name: "Stasis Field",
    tags: [[Kind.OutroEffect, Rarity.Epic], [Resonator.RoverSpectro, Rarity.Epic]],
    aliases: ["Stasis", "Area of Stasis"],
  },
  {
    name: "Interruption Resistance",
    tags: [
      [Kind.OutroEffect, Rarity.Epic],
      [Kind.ResonatorStat, Rarity.Rare],
      [Resonator.Shorekeeper, Rarity.Epic],
      [Resonator.Suisui, Rarity.Epic],
      [StatType.Niche, Rarity.Epic],
    ],
    aliases: ["Anti-Interruption", "Interruption Recovery"],
  },

  {
    name: "Incandescence Gain",
    tags: [[Kind.OutroEffect, Rarity.Legendary], [Resonator.Jinhsi, Rarity.Legendary]],
    aliases: ["Incandescence"],
  },
  {
    name: "ATK Increase 50%",
    tags: [[Kind.OutroEffect, Rarity.Legendary], [Resonator.Suisui, Rarity.Legendary]],
    aliases: ["ATK Bonus 50%", "ATK Buff 50%"],
  },
  {
    name: "Inflict Glacio Chafe",
    tags: [[Kind.OutroEffect, Rarity.Legendary], [Resonator.Suisui, Rarity.Legendary]],
    aliases: ["Glacio Chafe"],
  },
  {
    name: "Restore 4 Resonance Energy per Second",
    tags: [[Kind.OutroEffect, Rarity.Legendary], [Resonator.Yangyang, Rarity.Legendary]],
    aliases: ["Energy Regen 4", "Resonance Energy 4", "Restore Energy 4"],
  },

  {
    name: "Vibration Strength Reduction",
    tags: [[Kind.OutroEffect, Rarity.Wuwillion], [Resonator.Yuanwu, Rarity.Wuwillion]],
    aliases: ["Reduce Vibration Strength", "Vibration Strength"],
  },
];

// the Outros' own names: wrong answers there, refused rather than matched
export const OUTRO_NAMES: string[] = [
  "Silversnow", "Rejuvinating Flow", "Frosty Marks", "Carve and Draw", "Timeless Classics", "Closing Remark",
  "Snowlight Blessing", "Montage", "Rippling Waters", "Leaping Flames", "Thermal Field", "Rage Transposition",
  "Strategy of Duality", "The Course is Set!", "Stand by Me, Warrior", "Ashen Pursuit", "Recursion",
  "Silent Protection", "Unfinished Lies", "Rising Fortune and Ebbing Evil", "Shadowy Raid", "Strategist",
  "Lightning Manipulation", "Temporal Bender", "Chain Rule", "Battlesong of the Unyielding", "Exorcism Spell",
  "Preem Choom", "Rumbling Thunders", "Herself a Thousand Lanterns", "Canopy Rumble", "Whispering Breeze",
  "Dissolving Mist", "Discipline", "Transcendence", "Storm's Echo", "Windcalling Tune", "Wind's Divine Blessing",
  "From Gloom to Gleam", "Strike Before Ready", "In This Very Moment", "Lingering Song", "Instant", "Blossom",
  "Escorting", "Binary Butterfly", "Attentive Heart", "Beacon For the Future", "Unraveling - Law Zero",
  "Let's Hit the Road!", "Bow to the Last Light", "Countermeasure Program", "Blooming Fragrance", "Iron Will",
  "Duality", "Twining", "Soundweaver", "Applause, Please!", "Gentle Tentacles", "Unfinished Piece", "As the Wind Wills",
];
