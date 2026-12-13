import type { Answer } from "../answer.js";
import { Misc, Rarity, Resonator, StatType } from "../tags.js";

export const COMBAT: Answer[] = [
  // Names from wuwa_calc's engine enums (Type/Subtype/Attribute/Cast) and kit/status files (status.ts, tunebreak.ts,
  // zani.ts, hiyuki.ts, hsin.ts, rover_spectro.ts); release-gated to <= 3.8, Tune Concord (4.0 beta) left out.
  {
    name: "Basic Attack",
    tags: [[Misc.DamageType, Rarity.Common]],
    aliases: ["BA"],
  },
  {
    name: "Heavy Attack",
    tags: [[Misc.DamageType, Rarity.Common]],
    aliases: ["HA"],
  },
  {
    name: "Resonance Skill",
    tags: [[Misc.DamageType, Rarity.Common]],
    aliases: ["Skill"],
  },
  {
    name: "Resonance Liberation",
    tags: [[Misc.DamageType, Rarity.Common]],
    aliases: ["Liberation", "Ultimate", "Lib"],
  },
  {
    name: "Glacio DMG",
    tags: [[Misc.DamageType, Rarity.Common]],
    aliases: ["Glacio"],
  },
  {
    name: "Fusion DMG",
    tags: [[Misc.DamageType, Rarity.Common]],
    aliases: ["Fusion"],
  },
  {
    name: "Electro DMG",
    tags: [[Misc.DamageType, Rarity.Common]],
    aliases: ["Electro"],
  },
  {
    name: "Aero DMG",
    tags: [[Misc.DamageType, Rarity.Common]],
    aliases: ["Aero"],
  },
  {
    name: "Spectro DMG",
    tags: [[Misc.DamageType, Rarity.Common]],
    aliases: ["Spectro"],
  },
  {
    name: "Havoc DMG",
    tags: [[Misc.DamageType, Rarity.Common]],
    aliases: ["Havoc"],
  },

  {
    name: "Echo Skill",
    tags: [
      [Misc.DamageType, Rarity.Common],
      [Misc.Mechanic, Rarity.Common],
    ],
    aliases: ["Echo"],
  },
  {
    name: "Intro Skill",
    tags: [
      [Misc.DamageType, Rarity.Common],
      [Misc.Mechanic, Rarity.Common],
    ],
    aliases: ["Intro"],
  },
  {
    name: "Outro Skill",
    tags: [
      [Misc.DamageType, Rarity.Common],
      [Misc.Mechanic, Rarity.Common],
    ],
    aliases: ["Outro"],
  },

  {
    name: "Negative Status DMG",
    tags: [[Misc.DamageType, Rarity.Rare]],
    aliases: ["Negative Status"],
  },
  {
    name: "Spectro Frazzle",
    tags: [
      [Misc.DamageType, Rarity.Rare],
      [Misc.Mechanic, Rarity.Rare],
      [Misc.Debuff, Rarity.Common],
    ],
  },
  {
    name: "Aero Erosion",
    tags: [
      [Misc.DamageType, Rarity.Rare],
      [Misc.Mechanic, Rarity.Rare],
      [Misc.Debuff, Rarity.Common],
    ],
  },
  {
    name: "Tune Break",
    tags: [[Misc.DamageType, Rarity.Rare], [Misc.Mechanic, Rarity.Rare]],
  },
  {
    name: "Tune Rupture",
    tags: [[Misc.DamageType, Rarity.Rare], [Misc.Mechanic, Rarity.Rare]],
  },

  {
    name: "Havoc Bane",
    tags: [
      [Misc.DamageType, Rarity.Epic],
      [Misc.Mechanic, Rarity.Epic],
      [Misc.Debuff, Rarity.Common],
    ],
  },
  {
    name: "Fusion Burst",
    tags: [
      [Misc.DamageType, Rarity.Epic],
      [Misc.Mechanic, Rarity.Epic],
      [Misc.Debuff, Rarity.Common],
    ],
  },
  {
    name: "Electro Flare",
    tags: [
      [Misc.DamageType, Rarity.Epic],
      [Misc.Mechanic, Rarity.Epic],
      [Misc.Debuff, Rarity.Common],
    ],
  },
  {
    name: "Glacio Chafe",
    tags: [
      [Misc.DamageType, Rarity.Epic],
      [Misc.Mechanic, Rarity.Epic],
      [Misc.Debuff, Rarity.Common],
    ],
  },

  {
    name: "Tune Hack",
    tags: [
      [Misc.DamageType, Rarity.Legendary],
      [Misc.Mechanic, Rarity.Epic],
    ],
  },

  { name: "Physical DMG", tags: [[Misc.DamageType, Rarity.Wuwillion]] },

  // Overlaps DAMAGE_TYPES where a skill or status is also a mechanic (Intro/Outro, Healing, statuses, Tune).
  {
    name: "Forte Circuit",
    tags: [[Misc.Mechanic, Rarity.Common]],
    aliases: ["Forte"],
  },
  {
    name: "Concerto Energy",
    tags: [[Misc.Mechanic, Rarity.Common]],
    aliases: ["Concerto"],
  },
  {
    name: "Shield",
    tags: [[Misc.Mechanic, Rarity.Common]],
    aliases: ["Shield Stacking"],
  },

  { name: "Resonance Energy", tags: [[Misc.Mechanic, Rarity.Common]] },
  { name: "Negative Status", tags: [[Misc.Mechanic, Rarity.Rare]] },
  { name: "Dodge Counter", tags: [[Misc.Mechanic, Rarity.Common]] },
  {
    name: "Parry",
    tags: [[Misc.Mechanic, Rarity.Uncommon]],
    aliases: ["Counterattack"],
  },
  { name: "Perfect Dodge", tags: [[Misc.Mechanic, Rarity.Common]] },
  { name: "Swap", tags: [[Misc.Mechanic, Rarity.Common]] },

  { name: "Tune Strain", tags: [[Misc.Mechanic, Rarity.Rare]] },
  { name: "Off-Tune", tags: [[Misc.Mechanic, Rarity.Rare]] },
  { name: "Plunging Attack", tags: [[Misc.Mechanic, Rarity.Rare]] },
  { name: "Mid-air Attack", tags: [[Misc.Mechanic, Rarity.Rare]] },
  { name: "Jump Cancel", tags: [[Misc.Mechanic, Rarity.Rare]] },
  {
    name: "Dash Cancel",
    tags: [[Misc.Mechanic, Rarity.Rare]],
    aliases: ["Dodge Cancel"],
  },
  {
    name: "Vibration Strength",
    tags: [
      [Misc.Mechanic, Rarity.Rare],
      [Misc.EnemyStat, Rarity.Epic],
      [StatType.Panel, Rarity.Rare],
    ],
  },
  {
    name: "Unison",
    tags: [[Misc.Mechanic, Rarity.Rare]],
    aliases: ["Unison Response"],
  },

  { name: "Tune Shifting", tags: [[Misc.Mechanic, Rarity.Epic]] },

  { name: "Tune Interfered", tags: [[Misc.Mechanic, Rarity.Legendary]] },

  {
    name: "Quick Swap",
    tags: [[Misc.Mechanic, Rarity.Wuwillion]],
    aliases: ["Swap Cancel"],
  },

  // general debuffs and the named marks kits inflict (phrololab's kits, names as the 3.8 text has them); the One in a
  // Wuwillion is the ATK cut Electro Flare carries, which few remember it does
  {
    name: "DEF Reduction",
    tags: [[Misc.Debuff, Rarity.Common], [Misc.EnemyStat, Rarity.Rare], [StatType.TargetSide, Rarity.Common]],
    aliases: ["DEF Shred"],
  },

  { name: "Heliacal Ember", tags: [[Misc.Debuff, Rarity.Rare], [Resonator.Zani, Rarity.Uncommon]] },
  // its kit text says Stagnate: Brant and Xuanling only at Resonance Chain 1, Hsin with 50 Heart of Thunder
  {
    name: "Stagnation",
    tags: [
      [Misc.Debuff, Rarity.Uncommon],
      [Resonator.Phrolova, Rarity.Uncommon],
      [Resonator.Sigrika, Rarity.Uncommon],
      [Resonator.Lucy, Rarity.Uncommon],
      [Resonator.Hiyuki, Rarity.Uncommon],
      [Resonator.Mornye, Rarity.Uncommon],
      [Resonator.Rebecca, Rarity.Uncommon],
      [Resonator.RoverElectro, Rarity.Uncommon],
      [Resonator.Suoming, Rarity.Uncommon],
      [Resonator.Cartethyia, Rarity.Uncommon],
      [Resonator.Qiuyuan, Rarity.Uncommon],
      [Resonator.Phoebe, Rarity.Uncommon],
      [Resonator.Zani, Rarity.Uncommon],
      [Resonator.Chisa, Rarity.Uncommon],
      [Resonator.Hsin, Rarity.Uncommon],
      [Resonator.Brant, Rarity.Uncommon],
      [Resonator.YangyangXuanling, Rarity.Uncommon],
    ],
    aliases: ["Stagnate"],
  },

  { name: "DMG Taken Increase", tags: [[Misc.Debuff, Rarity.Rare]], aliases: ["Vulnerability"] },
  // the Glacio Chafe appliers
  {
    name: "Frozen",
    tags: [
      [Misc.Debuff, Rarity.Rare, "Glacio Chafe at full stacks"],
      [Resonator.Lucilla, Rarity.Rare],
      [Resonator.Suisui, Rarity.Rare],
      [Resonator.Hiyuki, Rarity.Rare],
    ],
    aliases: ["Freeze"],
  },
  { name: "Glacio RES Reduction", tags: [[Misc.Debuff, Rarity.Rare]] },
  { name: "Fusion RES Reduction", tags: [[Misc.Debuff, Rarity.Rare]] },
  { name: "Electro RES Reduction", tags: [[Misc.Debuff, Rarity.Rare]] },
  { name: "Aero RES Reduction", tags: [[Misc.Debuff, Rarity.Rare]] },
  { name: "Spectro RES Reduction", tags: [[Misc.Debuff, Rarity.Rare]] },
  { name: "Havoc RES Reduction", tags: [[Misc.Debuff, Rarity.Rare]] },
  { name: "Electro Rage", tags: [[Misc.Debuff, Rarity.Rare, "Electro Flare past its cap"]] },
  { name: "Shimmer", tags: [[Misc.Debuff, Rarity.Rare], [Resonator.RoverSpectro, Rarity.Rare]] },
  { name: "Sinner's Mark", tags: [[Misc.Debuff, Rarity.Rare], [Resonator.Yinlin, Rarity.Rare]] },
  { name: "Glacio Bite", tags: [[Misc.Debuff, Rarity.Rare], [Resonator.Hiyuki, Rarity.Rare]] },
  { name: "Tune Rupture - Shifting", tags: [[Misc.Debuff, Rarity.Rare]] },
  { name: "Tune Strain - Shifting", tags: [[Misc.Debuff, Rarity.Rare]] },

  { name: "Tune Rupture - Interfered", tags: [[Misc.Debuff, Rarity.Epic]] },
  { name: "Tune Strain - Interfered", tags: [[Misc.Debuff, Rarity.Epic]] },
  { name: "Hack - Shifting", tags: [[Misc.Debuff, Rarity.Epic]] },
  { name: "Hack - Interfered", tags: [[Misc.Debuff, Rarity.Epic]] },
  {
    name: "Slow",
    tags: [[Misc.Debuff, Rarity.Epic, "Glacio Chafe, Electro Flare"]],
    aliases: ["Movement Speed Reduction"],
  },
  { name: "Punishment Mark", tags: [[Misc.Debuff, Rarity.Epic], [Resonator.Yinlin, Rarity.Epic]] },
  { name: "Unseen Snare", tags: [[Misc.Debuff, Rarity.Epic], [Resonator.Chisa, Rarity.Epic]] },
  { name: "Frostbind", tags: [[Misc.Debuff, Rarity.Epic], [Resonator.Hiyuki, Rarity.Epic]] },
  { name: "Mindlock", tags: [[Misc.Debuff, Rarity.Epic], [Resonator.Qingxiao, Rarity.Epic]] },
  { name: "Deconstruction", tags: [[Misc.Debuff, Rarity.Epic], [Resonator.Carlotta, Rarity.Epic]] },
  { name: "Breach Protocol", tags: [[Misc.Debuff, Rarity.Epic], [Resonator.Lucy, Rarity.Epic]] },

  { name: "Observation Marker", tags: [[Misc.Debuff, Rarity.Legendary], [Resonator.Mornye, Rarity.Legendary]] },
  { name: "Interfered Marker", tags: [[Misc.Debuff, Rarity.Legendary], [Resonator.Mornye, Rarity.Legendary]] },
  { name: "Hazy Dream", tags: [[Misc.Debuff, Rarity.Legendary], [Resonator.Cantarella, Rarity.Legendary]] },
  { name: "Dispersion", tags: [[Misc.Debuff, Rarity.Legendary], [Resonator.Carlotta, Rarity.Legendary]] },
  { name: "Incinerating Will", tags: [[Misc.Debuff, Rarity.Legendary], [Resonator.Danjin, Rarity.Legendary]] },
  { name: "Fusion Trail", tags: [[Misc.Debuff, Rarity.Legendary], [Resonator.Aemeath, Rarity.Legendary]] },
  { name: "Rupturous Trail", tags: [[Misc.Debuff, Rarity.Legendary], [Resonator.Aemeath, Rarity.Legendary]] },
  { name: "Photosynthesis Mark", tags: [[Misc.Debuff, Rarity.Legendary], [Resonator.Verina, Rarity.Legendary]] },
  { name: "Cyberware Malfunction", tags: [[Misc.Debuff, Rarity.Legendary], [Resonator.Lucy, Rarity.Legendary]] },

  { name: "ATK Reduction", tags: [[Misc.Debuff, Rarity.Wuwillion, "Electro Flare"]] },

  // "Name a Wuthering Waves stat". Sources: encore.moe API v2 (echo/weapon/character JSON: panel and main-stat names),
  // wuwa_calc src/engine/def/stats.ts and kit/echo/weapon buff texts (in-game English wording), general game knowledge.
  // common
  {
    name: "Level",
    tags: [[Misc.ResonatorStat, Rarity.Common], [Misc.EnemyStat, Rarity.Common], [StatType.Panel, Rarity.Common]],
  },
  {
    name: "Attack",
    tags: [[Misc.ResonatorStat, Rarity.Common], [Misc.EnemyStat, Rarity.Common], [StatType.Panel, Rarity.Common]],
    aliases: ["ATK"],
  },
  {
    name: "Max HP",
    tags: [[Misc.ResonatorStat, Rarity.Common], [Misc.EnemyStat, Rarity.Common], [StatType.Panel, Rarity.Common]],
    aliases: ["HP", "hitpoints"],
  },
  {
    name: "Defense",
    tags: [[Misc.ResonatorStat, Rarity.Common], [Misc.EnemyStat, Rarity.Common], [StatType.Panel, Rarity.Common]],
    aliases: ["DEF"],
  },
  {
    name: "Crit. Rate",
    tags: [[Misc.ResonatorStat, Rarity.Common], [StatType.Panel, Rarity.Common]],
    aliases: ["CR", "Critical Rate"],
  },
  {
    name: "Crit. DMG",
    tags: [[Misc.ResonatorStat, Rarity.Common], [StatType.Panel, Rarity.Common]],
    aliases: ["CD", "Critical DMG", "Crit Damage", "Critical Damage"],
  },
  {
    name: "Energy Regen",
    tags: [[Misc.ResonatorStat, Rarity.Common], [StatType.Panel, Rarity.Common]],
    aliases: ["Energy Recharge", "ER", "Energy Regeneration"],
  },

  // uncommon
  { name: "Healing Bonus", tags: [[Misc.ResonatorStat, Rarity.Common], [StatType.Panel, Rarity.Uncommon]] },
  {
    name: "Glacio DMG Bonus",
    tags: [[Misc.ResonatorStat, Rarity.Common], [StatType.Panel, Rarity.Uncommon]],
    aliases: ["Glacio DMG"],
  },
  {
    name: "Fusion DMG Bonus",
    tags: [[Misc.ResonatorStat, Rarity.Common], [StatType.Panel, Rarity.Uncommon]],
    aliases: ["Fusion DMG"],
  },
  {
    name: "Electro DMG Bonus",
    tags: [[Misc.ResonatorStat, Rarity.Common], [StatType.Panel, Rarity.Uncommon]],
    aliases: ["Electro DMG"],
  },
  {
    name: "Aero DMG Bonus",
    tags: [[Misc.ResonatorStat, Rarity.Common], [StatType.Panel, Rarity.Uncommon]],
    aliases: ["Aero DMG"],
  },
  {
    name: "Spectro DMG Bonus",
    tags: [[Misc.ResonatorStat, Rarity.Common], [StatType.Panel, Rarity.Uncommon]],
    aliases: ["Spectro DMG"],
  },
  {
    name: "Havoc DMG Bonus",
    tags: [[Misc.ResonatorStat, Rarity.Common], [StatType.Panel, Rarity.Uncommon]],
    aliases: ["Havoc DMG"],
  },
  {
    name: "Basic Attack DMG Bonus",
    tags: [[Misc.ResonatorStat, Rarity.Common], [StatType.Panel, Rarity.Uncommon]],
    aliases: ["BA DMG Bonus", "BA DMG"],
  },
  {
    name: "Heavy Attack DMG Bonus",
    tags: [[Misc.ResonatorStat, Rarity.Common], [StatType.Panel, Rarity.Uncommon]],
    aliases: ["HA DMG Bonus", "HA DMG"],
  },
  {
    name: "Resonance Skill DMG Bonus",
    tags: [[Misc.ResonatorStat, Rarity.Common], [StatType.Panel, Rarity.Uncommon]],
    aliases: ["Skill DMG Bonus"],
  },
  {
    name: "Resonance Liberation DMG Bonus",
    tags: [[Misc.ResonatorStat, Rarity.Common], [StatType.Panel, Rarity.Uncommon]],
  },
  {
    name: "All-DMG Amplification",
    tags: [[Misc.ResonatorStat, Rarity.Rare], [StatType.BuffStat, Rarity.Uncommon]],
  },
  { name: "DEF Ignore", tags: [[Misc.ResonatorStat, Rarity.Uncommon], [StatType.BuffStat, Rarity.Uncommon]] },

  // rare
  { name: "Echo Skill DMG Bonus", tags: [[Misc.ResonatorStat, Rarity.Rare], [StatType.BuffStat, Rarity.Rare]] },
  { name: "All-Attribute DMG Bonus", tags: [[Misc.ResonatorStat, Rarity.Rare], [StatType.BuffStat, Rarity.Rare]] },
  {
    name: "Physical DMG Bonus",
    tags: [[Misc.ResonatorStat, Rarity.Rare], [StatType.Panel, Rarity.Rare]],
    aliases: ["Physical DMG"],
  },
  { name: "Tune Break Boost", tags: [[Misc.ResonatorStat, Rarity.Rare], [StatType.Panel, Rarity.Rare]] },
  { name: "Off-Tune Buildup Rate", tags: [[Misc.ResonatorStat, Rarity.Rare], [StatType.Panel, Rarity.Rare]] },
  { name: "RES Ignore", tags: [[Misc.ResonatorStat, Rarity.Rare], [StatType.BuffStat, Rarity.Rare]] },
  {
    name: "DMG Reduction",
    tags: [
      [Misc.ResonatorStat, Rarity.Rare],
      [Misc.EnemyStat, Rarity.Legendary],
      [StatType.BuffStat, Rarity.Rare],
      [StatType.TargetSide, Rarity.Rare],
    ],
  },
  { name: "Max Stamina", tags: [[Misc.ResonatorStat, Rarity.Rare], [StatType.Niche, Rarity.Rare]] },
  {
    name: "Basic Attack DMG Amplification",
    tags: [[Misc.ResonatorStat, Rarity.Rare], [StatType.BuffStat, Rarity.Rare]],
  },
  {
    name: "Heavy Attack DMG Amplification",
    tags: [[Misc.ResonatorStat, Rarity.Rare], [StatType.BuffStat, Rarity.Rare]],
  },
  {
    name: "Resonance Skill DMG Amplification",
    tags: [[Misc.ResonatorStat, Rarity.Rare], [StatType.BuffStat, Rarity.Rare]],
  },
  {
    name: "Resonance Liberation DMG Amplification",
    tags: [[Misc.ResonatorStat, Rarity.Rare], [StatType.BuffStat, Rarity.Rare]],
    aliases: ["Liberation DMG Amplification"],
  },

  // epic
  { name: "Glacio DMG Amplification", tags: [[Misc.ResonatorStat, Rarity.Epic], [StatType.BuffStat, Rarity.Epic]] },
  { name: "Fusion DMG Amplification", tags: [[Misc.ResonatorStat, Rarity.Epic], [StatType.BuffStat, Rarity.Epic]] },
  { name: "Electro DMG Amplification", tags: [[Misc.ResonatorStat, Rarity.Epic], [StatType.BuffStat, Rarity.Epic]] },
  { name: "Aero DMG Amplification", tags: [[Misc.ResonatorStat, Rarity.Epic], [StatType.BuffStat, Rarity.Epic]] },
  { name: "Spectro DMG Amplification", tags: [[Misc.ResonatorStat, Rarity.Epic], [StatType.BuffStat, Rarity.Epic]] },
  { name: "Havoc DMG Amplification", tags: [[Misc.ResonatorStat, Rarity.Epic], [StatType.BuffStat, Rarity.Epic]] },
  { name: "Echo Skill DMG Amplification", tags: [[Misc.ResonatorStat, Rarity.Epic], [StatType.BuffStat, Rarity.Epic]] },
  {
    name: "Glacio RES",
    tags: [[Misc.ResonatorStat, Rarity.Epic], [Misc.EnemyStat, Rarity.Uncommon], [StatType.Panel, Rarity.Epic]],
  },
  {
    name: "Fusion RES",
    tags: [[Misc.ResonatorStat, Rarity.Epic], [Misc.EnemyStat, Rarity.Uncommon], [StatType.Panel, Rarity.Epic]],
  },
  {
    name: "Electro RES",
    tags: [[Misc.ResonatorStat, Rarity.Epic], [Misc.EnemyStat, Rarity.Uncommon], [StatType.Panel, Rarity.Epic]],
  },
  {
    name: "Aero RES",
    tags: [[Misc.ResonatorStat, Rarity.Epic], [Misc.EnemyStat, Rarity.Uncommon], [StatType.Panel, Rarity.Epic]],
  },
  {
    name: "Spectro RES",
    tags: [[Misc.ResonatorStat, Rarity.Epic], [Misc.EnemyStat, Rarity.Uncommon], [StatType.Panel, Rarity.Epic]],
  },
  {
    name: "Havoc RES",
    tags: [[Misc.ResonatorStat, Rarity.Epic], [Misc.EnemyStat, Rarity.Uncommon], [StatType.Panel, Rarity.Epic]],
  },
  { name: "Attack Speed", tags: [[Misc.ResonatorStat, Rarity.Epic], [StatType.Niche, Rarity.Epic]] },
  { name: "Multiplier Increase", tags: [[Misc.ResonatorStat, Rarity.Epic], [StatType.BuffStat, Rarity.Epic]] },
  { name: "Movement Speed", tags: [[Misc.ResonatorStat, Rarity.Epic], [StatType.Niche, Rarity.Epic]] },
  { name: "Concerto Regen", tags: [[Misc.ResonatorStat, Rarity.Epic], [StatType.BuffStat, Rarity.Epic]] },

  // legendary
  { name: "Flight Stamina", tags: [[Misc.ResonatorStat, Rarity.Legendary], [StatType.Niche, Rarity.Legendary]] },
  {
    name: "Physical DMG Amplification",
    tags: [[Misc.ResonatorStat, Rarity.Legendary], [StatType.BuffStat, Rarity.Legendary]],
  },
  {
    name: "Physical RES",
    tags: [
      [Misc.ResonatorStat, Rarity.Legendary],
      [Misc.EnemyStat, Rarity.Wuwillion],
      [StatType.Panel, Rarity.Legendary],
    ],
  },
  {
    name: "Coordinated Attack DMG Bonus",
    tags: [[Misc.ResonatorStat, Rarity.Legendary], [StatType.BuffStat, Rarity.Legendary]],
  },
  {
    name: "Coordinated Attack DMG Amplification",
    tags: [[Misc.ResonatorStat, Rarity.Legendary], [StatType.BuffStat, Rarity.Legendary]],
  },
  {
    name: "Negative Status DMG Amplification",
    tags: [[Misc.ResonatorStat, Rarity.Legendary], [StatType.BuffStat, Rarity.Legendary]],
  },
  { name: "Max Resonance Energy", tags: [[Misc.ResonatorStat, Rarity.Legendary], [StatType.Niche, Rarity.Legendary]] },

  // wuwillion: a real buff stat (Cartethyia's Healing Received, Jingran's HP -> Incoming Healing Bonus conversion)
  // that almost nobody names, since nearly every heal buff in the game is the healer-side Healing Bonus instead.
  {
    name: "Incoming Healing Bonus",
    tags: [[Misc.ResonatorStat, Rarity.Wuwillion], [StatType.BuffStat, Rarity.Wuwillion]],
    aliases: ["Healing Received"],
  },

  // What an enemy has or takes: its panel (Data Bank, Tower enemy info) and the target-side modifiers.
  {
    name: "Off-Tune Buildup",
    tags: [[Misc.EnemyStat, Rarity.Rare], [StatType.Bar, Rarity.Rare]],
    aliases: ["Off-Tune", "Off-Tune Level", "Off-Tune Bar"],
  },
  { name: "DMG Taken", tags: [[Misc.EnemyStat, Rarity.Rare], [StatType.TargetSide, Rarity.Rare]] },

  {
    name: "RES Reduction",
    tags: [[Misc.EnemyStat, Rarity.Uncommon], [StatType.TargetSide, Rarity.Uncommon]],
    aliases: ["RES Shred"],
  },
];
