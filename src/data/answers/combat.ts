import type { Answer } from "../answer.js";
import { Kind, MechanicType, Rarity, Resonator, StatType } from "../tags.js";

export const COMBAT: Answer[] = [
  // Names from wuwa_calc's engine enums (Type/Subtype/Attribute/Cast) and kit/status files (status.ts, tunebreak.ts,
  // zani.ts, hiyuki.ts, hsin.ts, rover_spectro.ts); release-gated to <= 3.8, Tune Concord (4.0 beta) left out.
  {
    name: "Basic Attack",
    tags: [[Kind.DamageType, Rarity.Common]],
    aliases: ["BA"],
  },
  {
    name: "Heavy Attack",
    tags: [[Kind.DamageType, Rarity.Common]],
    aliases: ["HA"],
  },
  {
    name: "Resonance Skill",
    tags: [[Kind.DamageType, Rarity.Common]],
    aliases: ["Skill"],
  },
  {
    name: "Resonance Liberation",
    tags: [[Kind.DamageType, Rarity.Common]],
    aliases: ["Liberation", "Ultimate", "Lib"],
  },
  {
    name: "Glacio DMG",
    tags: [[Kind.DamageType, Rarity.Common]],
    aliases: ["Glacio"],
  },
  {
    name: "Fusion DMG",
    tags: [[Kind.DamageType, Rarity.Common]],
    aliases: ["Fusion"],
  },
  {
    name: "Electro DMG",
    tags: [[Kind.DamageType, Rarity.Common]],
    aliases: ["Electro"],
  },
  {
    name: "Aero DMG",
    tags: [[Kind.DamageType, Rarity.Common]],
    aliases: ["Aero"],
  },
  {
    name: "Spectro DMG",
    tags: [[Kind.DamageType, Rarity.Common]],
    aliases: ["Spectro"],
  },
  {
    name: "Havoc DMG",
    tags: [[Kind.DamageType, Rarity.Common]],
    aliases: ["Havoc"],
  },

  {
    name: "Echo Skill",
    tags: [
      [Kind.DamageType, Rarity.Common],
      [Kind.Mechanic, Rarity.Common],
      [MechanicType.Kit, Rarity.Uncommon],
    ],
    aliases: ["Echo"],
  },
  {
    name: "Intro Skill",
    tags: [
      [Kind.DamageType, Rarity.Common],
      [Kind.Mechanic, Rarity.Common],
      [MechanicType.Kit, Rarity.Uncommon],
    ],
    aliases: ["Intro"],
  },
  {
    name: "Outro Skill",
    tags: [
      [Kind.DamageType, Rarity.Common],
      [Kind.Mechanic, Rarity.Common],
      [MechanicType.Kit, Rarity.Uncommon],
    ],
    aliases: ["Outro"],
  },

  {
    name: "Negative Status DMG",
    tags: [[Kind.DamageType, Rarity.Rare]],
    aliases: ["Negative Status"],
  },
  {
    name: "Spectro Frazzle",
    tags: [
      [Kind.DamageType, Rarity.Rare],
      [Kind.Mechanic, Rarity.Rare],
      [Kind.Debuff, Rarity.Common],
    ],
  },
  {
    name: "Aero Erosion",
    tags: [
      [Kind.DamageType, Rarity.Rare],
      [Kind.Mechanic, Rarity.Rare],
      [Kind.Debuff, Rarity.Common],
    ],
  },
  {
    name: "Tune Break",
    tags: [[Kind.DamageType, Rarity.Rare], [Kind.Mechanic, Rarity.Rare], [MechanicType.Tune, Rarity.Rare]],
  },
  {
    name: "Tune Rupture",
    tags: [[Kind.DamageType, Rarity.Rare], [Kind.Mechanic, Rarity.Rare], [MechanicType.TuneBreakResponse, Rarity.Rare]],
  },

  {
    name: "Havoc Bane",
    tags: [
      [Kind.DamageType, Rarity.Epic],
      [Kind.Mechanic, Rarity.Epic],
      [Kind.Debuff, Rarity.Common],
    ],
  },
  {
    name: "Fusion Burst",
    tags: [
      [Kind.DamageType, Rarity.Epic],
      [Kind.Mechanic, Rarity.Epic],
      [Kind.Debuff, Rarity.Common],
    ],
  },
  {
    name: "Electro Flare",
    tags: [
      [Kind.DamageType, Rarity.Epic],
      [Kind.Mechanic, Rarity.Epic],
      [Kind.Debuff, Rarity.Common],
    ],
  },
  {
    name: "Glacio Chafe",
    tags: [
      [Kind.DamageType, Rarity.Epic],
      [Kind.Mechanic, Rarity.Epic],
      [Kind.Debuff, Rarity.Common],
    ],
  },

  {
    name: "Tune Hack",
    tags: [
      [Kind.DamageType, Rarity.Legendary],
      [Kind.Mechanic, Rarity.Epic],
      [MechanicType.TuneBreakResponse, Rarity.Legendary],
    ],
  },

  { name: "Physical DMG", tags: [[Kind.DamageType, Rarity.Wuwillion]] },

  // Overlaps DAMAGE_TYPES where a skill or status is also a mechanic (Intro/Outro, Healing, statuses, Tune).
  {
    name: "Forte Circuit",
    tags: [[Kind.Mechanic, Rarity.Common], [MechanicType.Kit, Rarity.Common]],
    aliases: ["Forte"],
  },
  {
    name: "Concerto Energy",
    tags: [[Kind.Mechanic, Rarity.Common], [MechanicType.Gauge, Rarity.Common]],
    aliases: ["Concerto"],
  },
  {
    name: "Shield",
    tags: [[Kind.Mechanic, Rarity.Common], [MechanicType.Kit, Rarity.Common]],
    aliases: ["Shield Stacking"],
  },

  { name: "Resonance Energy", tags: [[Kind.Mechanic, Rarity.Common], [MechanicType.Gauge, Rarity.Uncommon]] },
  { name: "Negative Status", tags: [[Kind.Mechanic, Rarity.Rare], [MechanicType.Kit, Rarity.Uncommon]] },
  { name: "Dodge Counter", tags: [[Kind.Mechanic, Rarity.Common], [MechanicType.Combat, Rarity.Uncommon]] },
  {
    name: "Parry",
    tags: [[Kind.Mechanic, Rarity.Uncommon], [MechanicType.Combat, Rarity.Uncommon]],
    aliases: ["Counterattack"],
  },
  { name: "Perfect Dodge", tags: [[Kind.Mechanic, Rarity.Common], [MechanicType.Combat, Rarity.Uncommon]] },
  { name: "Swap", tags: [[Kind.Mechanic, Rarity.Common], [MechanicType.Combat, Rarity.Uncommon]] },

  { name: "Tune Strain", tags: [[Kind.Mechanic, Rarity.Rare], [MechanicType.TuneBreakResponse, Rarity.Rare]] },
  { name: "Off-Tune", tags: [[Kind.Mechanic, Rarity.Rare], [MechanicType.Tune, Rarity.Rare]] },
  { name: "Plunging Attack", tags: [[Kind.Mechanic, Rarity.Rare], [MechanicType.Combat, Rarity.Rare]] },
  { name: "Mid-air Attack", tags: [[Kind.Mechanic, Rarity.Rare], [MechanicType.Combat, Rarity.Rare]] },
  { name: "Jump Cancel", tags: [[Kind.Mechanic, Rarity.Rare], [MechanicType.CombatTech, Rarity.Rare]] },
  {
    name: "Dash Cancel",
    tags: [[Kind.Mechanic, Rarity.Rare], [MechanicType.CombatTech, Rarity.Rare]],
    aliases: ["Dodge Cancel"],
  },
  {
    name: "Vibration Strength",
    tags: [
      [Kind.Mechanic, Rarity.Rare],
      [Kind.EnemyStat, Rarity.Epic],
      [MechanicType.Combat, Rarity.Rare],
      [StatType.Panel, Rarity.Rare],
    ],
  },
  {
    name: "Unison",
    tags: [[Kind.Mechanic, Rarity.Rare], [MechanicType.Kit, Rarity.Rare]],
    aliases: ["Unison Response"],
  },

  { name: "Tune Shifting", tags: [[Kind.Mechanic, Rarity.Epic], [MechanicType.Tune, Rarity.Epic]] },

  { name: "Tune Interfered", tags: [[Kind.Mechanic, Rarity.Legendary], [MechanicType.Tune, Rarity.Legendary]] },

  {
    name: "Quick Swap",
    tags: [[Kind.Mechanic, Rarity.Wuwillion], [MechanicType.CombatTech, Rarity.Wuwillion]],
    aliases: ["Swap Cancel"],
  },

  // general debuffs and the named marks kits inflict (phrololab's kits, names as the 3.8 text has them); the One in a
  // Wuwillion is the ATK cut Electro Flare carries, which few remember it does
  {
    name: "DEF Reduction",
    tags: [[Kind.Debuff, Rarity.Common], [Kind.EnemyStat, Rarity.Rare], [StatType.TargetSide, Rarity.Common]],
    aliases: ["DEF Shred"],
  },

  { name: "Heliacal Ember", tags: [[Kind.Debuff, Rarity.Rare], [Resonator.Zani, Rarity.Uncommon]] },
  // its kit text says Stagnate: Brant and Xuanling only at Resonance Chain 1, Hsin with 50 Heart of Thunder
  {
    name: "Stagnation",
    tags: [
      [Kind.Debuff, Rarity.Uncommon],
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

  { name: "DMG Taken Increase", tags: [[Kind.Debuff, Rarity.Rare]], aliases: ["Vulnerability"] },
  // the Glacio Chafe appliers
  {
    name: "Frozen",
    tags: [
      [Kind.Debuff, Rarity.Rare, "Glacio Chafe at full stacks"],
      [Resonator.Lucilla, Rarity.Rare],
      [Resonator.Suisui, Rarity.Rare],
      [Resonator.Hiyuki, Rarity.Rare],
    ],
    aliases: ["Freeze"],
  },
  { name: "Glacio RES Reduction", tags: [[Kind.Debuff, Rarity.Rare]] },
  { name: "Fusion RES Reduction", tags: [[Kind.Debuff, Rarity.Rare]] },
  { name: "Electro RES Reduction", tags: [[Kind.Debuff, Rarity.Rare]] },
  { name: "Aero RES Reduction", tags: [[Kind.Debuff, Rarity.Rare]] },
  { name: "Spectro RES Reduction", tags: [[Kind.Debuff, Rarity.Rare]] },
  { name: "Havoc RES Reduction", tags: [[Kind.Debuff, Rarity.Rare]] },
  { name: "Electro Rage", tags: [[Kind.Debuff, Rarity.Rare, "Electro Flare past its cap"]] },
  { name: "Shimmer", tags: [[Kind.Debuff, Rarity.Rare], [Resonator.RoverSpectro, Rarity.Rare]] },
  { name: "Sinner's Mark", tags: [[Kind.Debuff, Rarity.Rare], [Resonator.Yinlin, Rarity.Rare]] },
  { name: "Glacio Bite", tags: [[Kind.Debuff, Rarity.Rare], [Resonator.Hiyuki, Rarity.Rare]] },
  { name: "Tune Rupture - Shifting", tags: [[Kind.Debuff, Rarity.Rare], [MechanicType.Tune, Rarity.Rare]] },
  { name: "Tune Strain - Shifting", tags: [[Kind.Debuff, Rarity.Rare], [MechanicType.Tune, Rarity.Rare]] },

  { name: "Tune Rupture - Interfered", tags: [[Kind.Debuff, Rarity.Epic], [MechanicType.Tune, Rarity.Epic]] },
  { name: "Tune Strain - Interfered", tags: [[Kind.Debuff, Rarity.Epic], [MechanicType.Tune, Rarity.Epic]] },
  { name: "Hack - Shifting", tags: [[Kind.Debuff, Rarity.Epic], [MechanicType.Tune, Rarity.Epic]] },
  { name: "Hack - Interfered", tags: [[Kind.Debuff, Rarity.Epic], [MechanicType.Tune, Rarity.Epic]] },
  {
    name: "Slow",
    tags: [[Kind.Debuff, Rarity.Epic, "Glacio Chafe, Electro Flare"]],
    aliases: ["Movement Speed Reduction"],
  },
  { name: "Punishment Mark", tags: [[Kind.Debuff, Rarity.Epic], [Resonator.Yinlin, Rarity.Epic]] },
  { name: "Unseen Snare", tags: [[Kind.Debuff, Rarity.Epic], [Resonator.Chisa, Rarity.Epic]] },
  { name: "Frostbind", tags: [[Kind.Debuff, Rarity.Epic], [Resonator.Hiyuki, Rarity.Epic]] },
  { name: "Mindlock", tags: [[Kind.Debuff, Rarity.Epic], [Resonator.Qingxiao, Rarity.Epic]] },
  { name: "Deconstruction", tags: [[Kind.Debuff, Rarity.Epic], [Resonator.Carlotta, Rarity.Epic]] },
  { name: "Breach Protocol", tags: [[Kind.Debuff, Rarity.Epic], [Resonator.Lucy, Rarity.Epic]] },

  { name: "Observation Marker", tags: [[Kind.Debuff, Rarity.Legendary], [Resonator.Mornye, Rarity.Legendary]] },
  { name: "Interfered Marker", tags: [[Kind.Debuff, Rarity.Legendary], [Resonator.Mornye, Rarity.Legendary]] },
  { name: "Hazy Dream", tags: [[Kind.Debuff, Rarity.Legendary], [Resonator.Cantarella, Rarity.Legendary]] },
  { name: "Dispersion", tags: [[Kind.Debuff, Rarity.Legendary], [Resonator.Carlotta, Rarity.Legendary]] },
  { name: "Incinerating Will", tags: [[Kind.Debuff, Rarity.Legendary], [Resonator.Danjin, Rarity.Legendary]] },
  { name: "Fusion Trail", tags: [[Kind.Debuff, Rarity.Legendary], [Resonator.Aemeath, Rarity.Legendary]] },
  { name: "Rupturous Trail", tags: [[Kind.Debuff, Rarity.Legendary], [Resonator.Aemeath, Rarity.Legendary]] },
  { name: "Photosynthesis Mark", tags: [[Kind.Debuff, Rarity.Legendary], [Resonator.Verina, Rarity.Legendary]] },
  { name: "Cyberware Malfunction", tags: [[Kind.Debuff, Rarity.Legendary], [Resonator.Lucy, Rarity.Legendary]] },

  { name: "ATK Reduction", tags: [[Kind.Debuff, Rarity.Wuwillion, "Electro Flare"]] },

  // "Name a Wuthering Waves stat". Sources: encore.moe API v2 (echo/weapon/character JSON: panel and main-stat names),
  // wuwa_calc src/engine/def/stats.ts and kit/echo/weapon buff texts (in-game English wording), general game knowledge.
  // common
  {
    name: "Level",
    tags: [[Kind.ResonatorStat, Rarity.Common], [Kind.EnemyStat, Rarity.Common], [StatType.Panel, Rarity.Common]],
  },
  {
    name: "Attack",
    tags: [[Kind.ResonatorStat, Rarity.Common], [Kind.EnemyStat, Rarity.Common], [StatType.Panel, Rarity.Common]],
    aliases: ["ATK"],
  },
  {
    name: "Max HP",
    tags: [[Kind.ResonatorStat, Rarity.Common], [Kind.EnemyStat, Rarity.Common], [StatType.Panel, Rarity.Common]],
    aliases: ["HP", "hitpoints"],
  },
  {
    name: "Defense",
    tags: [[Kind.ResonatorStat, Rarity.Common], [Kind.EnemyStat, Rarity.Common], [StatType.Panel, Rarity.Common]],
    aliases: ["DEF"],
  },
  {
    name: "Crit. Rate",
    tags: [[Kind.ResonatorStat, Rarity.Common], [StatType.Panel, Rarity.Common]],
    aliases: ["CR", "Critical Rate"],
  },
  {
    name: "Crit. DMG",
    tags: [[Kind.ResonatorStat, Rarity.Common], [StatType.Panel, Rarity.Common]],
    aliases: ["CD", "Critical DMG", "Crit Damage", "Critical Damage"],
  },
  {
    name: "Energy Regen",
    tags: [[Kind.ResonatorStat, Rarity.Common], [StatType.Panel, Rarity.Common]],
    aliases: ["Energy Recharge", "ER", "Energy Regeneration"],
  },

  // uncommon
  { name: "Healing Bonus", tags: [[Kind.ResonatorStat, Rarity.Common], [StatType.Panel, Rarity.Uncommon]] },
  {
    name: "Glacio DMG Bonus",
    tags: [[Kind.ResonatorStat, Rarity.Common], [StatType.Panel, Rarity.Uncommon]],
    aliases: ["Glacio DMG"],
  },
  {
    name: "Fusion DMG Bonus",
    tags: [[Kind.ResonatorStat, Rarity.Common], [StatType.Panel, Rarity.Uncommon]],
    aliases: ["Fusion DMG"],
  },
  {
    name: "Electro DMG Bonus",
    tags: [[Kind.ResonatorStat, Rarity.Common], [StatType.Panel, Rarity.Uncommon]],
    aliases: ["Electro DMG"],
  },
  {
    name: "Aero DMG Bonus",
    tags: [[Kind.ResonatorStat, Rarity.Common], [StatType.Panel, Rarity.Uncommon]],
    aliases: ["Aero DMG"],
  },
  {
    name: "Spectro DMG Bonus",
    tags: [[Kind.ResonatorStat, Rarity.Common], [StatType.Panel, Rarity.Uncommon]],
    aliases: ["Spectro DMG"],
  },
  {
    name: "Havoc DMG Bonus",
    tags: [[Kind.ResonatorStat, Rarity.Common], [StatType.Panel, Rarity.Uncommon]],
    aliases: ["Havoc DMG"],
  },
  {
    name: "Basic Attack DMG Bonus",
    tags: [[Kind.ResonatorStat, Rarity.Common], [StatType.Panel, Rarity.Uncommon]],
    aliases: ["BA DMG Bonus", "BA DMG"],
  },
  {
    name: "Heavy Attack DMG Bonus",
    tags: [[Kind.ResonatorStat, Rarity.Common], [StatType.Panel, Rarity.Uncommon]],
    aliases: ["HA DMG Bonus", "HA DMG"],
  },
  {
    name: "Resonance Skill DMG Bonus",
    tags: [[Kind.ResonatorStat, Rarity.Common], [StatType.Panel, Rarity.Uncommon]],
    aliases: ["Skill DMG Bonus"],
  },
  {
    name: "Resonance Liberation DMG Bonus",
    tags: [[Kind.ResonatorStat, Rarity.Common], [StatType.Panel, Rarity.Uncommon]],
  },
  {
    name: "All-DMG Amplification",
    tags: [[Kind.ResonatorStat, Rarity.Rare], [StatType.BuffStat, Rarity.Uncommon]],
  },
  { name: "DEF Ignore", tags: [[Kind.ResonatorStat, Rarity.Uncommon], [StatType.BuffStat, Rarity.Uncommon]] },

  // rare
  { name: "Echo Skill DMG Bonus", tags: [[Kind.ResonatorStat, Rarity.Rare], [StatType.BuffStat, Rarity.Rare]] },
  { name: "All-Attribute DMG Bonus", tags: [[Kind.ResonatorStat, Rarity.Rare], [StatType.BuffStat, Rarity.Rare]] },
  {
    name: "Physical DMG Bonus",
    tags: [[Kind.ResonatorStat, Rarity.Rare], [StatType.Panel, Rarity.Rare]],
    aliases: ["Physical DMG"],
  },
  { name: "Tune Break Boost", tags: [[Kind.ResonatorStat, Rarity.Rare], [StatType.Panel, Rarity.Rare]] },
  { name: "Off-Tune Buildup Rate", tags: [[Kind.ResonatorStat, Rarity.Rare], [StatType.Panel, Rarity.Rare]] },
  { name: "RES Ignore", tags: [[Kind.ResonatorStat, Rarity.Rare], [StatType.BuffStat, Rarity.Rare]] },
  {
    name: "DMG Reduction",
    tags: [
      [Kind.ResonatorStat, Rarity.Rare],
      [Kind.EnemyStat, Rarity.Legendary],
      [StatType.BuffStat, Rarity.Rare],
      [StatType.TargetSide, Rarity.Rare],
    ],
  },
  { name: "Max Stamina", tags: [[Kind.ResonatorStat, Rarity.Rare], [StatType.Niche, Rarity.Rare]] },
  {
    name: "Basic Attack DMG Amplification",
    tags: [[Kind.ResonatorStat, Rarity.Rare], [StatType.BuffStat, Rarity.Rare]],
  },
  {
    name: "Heavy Attack DMG Amplification",
    tags: [[Kind.ResonatorStat, Rarity.Rare], [StatType.BuffStat, Rarity.Rare]],
  },
  {
    name: "Resonance Skill DMG Amplification",
    tags: [[Kind.ResonatorStat, Rarity.Rare], [StatType.BuffStat, Rarity.Rare]],
  },
  {
    name: "Resonance Liberation DMG Amplification",
    tags: [[Kind.ResonatorStat, Rarity.Rare], [StatType.BuffStat, Rarity.Rare]],
    aliases: ["Liberation DMG Amplification"],
  },

  // epic
  { name: "Glacio DMG Amplification", tags: [[Kind.ResonatorStat, Rarity.Epic], [StatType.BuffStat, Rarity.Epic]] },
  { name: "Fusion DMG Amplification", tags: [[Kind.ResonatorStat, Rarity.Epic], [StatType.BuffStat, Rarity.Epic]] },
  { name: "Electro DMG Amplification", tags: [[Kind.ResonatorStat, Rarity.Epic], [StatType.BuffStat, Rarity.Epic]] },
  { name: "Aero DMG Amplification", tags: [[Kind.ResonatorStat, Rarity.Epic], [StatType.BuffStat, Rarity.Epic]] },
  { name: "Spectro DMG Amplification", tags: [[Kind.ResonatorStat, Rarity.Epic], [StatType.BuffStat, Rarity.Epic]] },
  { name: "Havoc DMG Amplification", tags: [[Kind.ResonatorStat, Rarity.Epic], [StatType.BuffStat, Rarity.Epic]] },
  { name: "Echo Skill DMG Amplification", tags: [[Kind.ResonatorStat, Rarity.Epic], [StatType.BuffStat, Rarity.Epic]] },
  {
    name: "Glacio RES",
    tags: [[Kind.ResonatorStat, Rarity.Epic], [Kind.EnemyStat, Rarity.Uncommon], [StatType.Panel, Rarity.Epic]],
  },
  {
    name: "Fusion RES",
    tags: [[Kind.ResonatorStat, Rarity.Epic], [Kind.EnemyStat, Rarity.Uncommon], [StatType.Panel, Rarity.Epic]],
  },
  {
    name: "Electro RES",
    tags: [[Kind.ResonatorStat, Rarity.Epic], [Kind.EnemyStat, Rarity.Uncommon], [StatType.Panel, Rarity.Epic]],
  },
  {
    name: "Aero RES",
    tags: [[Kind.ResonatorStat, Rarity.Epic], [Kind.EnemyStat, Rarity.Uncommon], [StatType.Panel, Rarity.Epic]],
  },
  {
    name: "Spectro RES",
    tags: [[Kind.ResonatorStat, Rarity.Epic], [Kind.EnemyStat, Rarity.Uncommon], [StatType.Panel, Rarity.Epic]],
  },
  {
    name: "Havoc RES",
    tags: [[Kind.ResonatorStat, Rarity.Epic], [Kind.EnemyStat, Rarity.Uncommon], [StatType.Panel, Rarity.Epic]],
  },
  { name: "Attack Speed", tags: [[Kind.ResonatorStat, Rarity.Epic], [StatType.Niche, Rarity.Epic]] },
  { name: "Multiplier Increase", tags: [[Kind.ResonatorStat, Rarity.Epic], [StatType.BuffStat, Rarity.Epic]] },
  { name: "Movement Speed", tags: [[Kind.ResonatorStat, Rarity.Epic], [StatType.Niche, Rarity.Epic]] },
  { name: "Concerto Regen", tags: [[Kind.ResonatorStat, Rarity.Epic], [StatType.BuffStat, Rarity.Epic]] },

  // legendary
  { name: "Flight Stamina", tags: [[Kind.ResonatorStat, Rarity.Legendary], [StatType.Niche, Rarity.Legendary]] },
  {
    name: "Physical DMG Amplification",
    tags: [[Kind.ResonatorStat, Rarity.Legendary], [StatType.BuffStat, Rarity.Legendary]],
  },
  {
    name: "Physical RES",
    tags: [
      [Kind.ResonatorStat, Rarity.Legendary],
      [Kind.EnemyStat, Rarity.Wuwillion],
      [StatType.Panel, Rarity.Legendary],
    ],
  },
  {
    name: "Coordinated Attack DMG Bonus",
    tags: [[Kind.ResonatorStat, Rarity.Legendary], [StatType.BuffStat, Rarity.Legendary]],
  },
  {
    name: "Coordinated Attack DMG Amplification",
    tags: [[Kind.ResonatorStat, Rarity.Legendary], [StatType.BuffStat, Rarity.Legendary]],
  },
  {
    name: "Negative Status DMG Amplification",
    tags: [[Kind.ResonatorStat, Rarity.Legendary], [StatType.BuffStat, Rarity.Legendary]],
  },
  { name: "Max Resonance Energy", tags: [[Kind.ResonatorStat, Rarity.Legendary], [StatType.Niche, Rarity.Legendary]] },

  // wuwillion: a real buff stat (Cartethyia's Healing Received, Jingran's HP -> Incoming Healing Bonus conversion)
  // that almost nobody names, since nearly every heal buff in the game is the healer-side Healing Bonus instead.
  {
    name: "Incoming Healing Bonus",
    tags: [[Kind.ResonatorStat, Rarity.Wuwillion], [StatType.BuffStat, Rarity.Wuwillion]],
    aliases: ["Healing Received"],
  },

  // What an enemy has or takes: its panel (Data Bank, Tower enemy info) and the target-side modifiers.
  {
    name: "Off-Tune Buildup",
    tags: [[Kind.EnemyStat, Rarity.Rare], [StatType.Bar, Rarity.Rare]],
    aliases: ["Off-Tune", "Off-Tune Level", "Off-Tune Bar"],
  },
  { name: "DMG Taken", tags: [[Kind.EnemyStat, Rarity.Rare], [StatType.TargetSide, Rarity.Rare]] },

  {
    name: "RES Reduction",
    tags: [[Kind.EnemyStat, Rarity.Uncommon], [StatType.TargetSide, Rarity.Uncommon]],
    aliases: ["RES Shred"],
  },
];
