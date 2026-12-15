import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

/** shorthands for an Amplification of n%: each name for its kind, with DMG or without, the number after or first */
const amp = (n: string, ...kinds: string[]): string[] => kinds.flatMap((k) => [k, `${k} DMG`])
  .flatMap((k) => [`${k} Amp ${n}%`, `${n}% ${k} Amp`]);
const ALL = ["All", "All-Attribute"];
const BASIC = ["Basic", "Basic Attack", "Basic ATK", "BA", "Normal Attack"];
const HEAVY = ["Heavy", "Heavy Attack", "Heavy ATK", "HA"];
const LIBERATION = ["Liberation", "Resonance Liberation", "Lib", "Ult", "Ultimate"];
const SKILL = ["Skill", "Resonance Skill", "Res Skill"];

export const OUTROS: Entry[] = [
  // what each Outro does (nanoka 4.0.3's Outro text): a buff with its value, another strength of it its own
  // answer; neither the resonator nor the Outro's own name counts
  {
    thing: Thing.AllDMGAmplification15Pct,
    base: Rarity.Common,
    aliases: amp("15", ...ALL),
  },
  {
    thing: Thing.AllDMGAmplification25Pct,
    base: Rarity.Common,
    aliases: amp("25", ...ALL),
  },
  {
    thing: Thing.BasicAttackDMGAmplification38Pct,
    base: Rarity.Common,
    aliases: amp("38", ...BASIC),
  },
  {
    thing: Thing.HeavyAttackDMGAmplification38Pct,
    base: Rarity.Common,
    aliases: amp("38", ...HEAVY),
  },
  {
    thing: Thing.HealingOutroEffect, name: "Healing",
    base: Rarity.Common,
    aliases: ["Heal", "Heal over Time"],
  },

  {
    thing: Thing.ResonanceLiberationDMGAmplification38Pct,
    base: Rarity.Rare,
    aliases: amp("38", ...LIBERATION),
  },
  {
    thing: Thing.ResonanceSkillDMGAmplification38Pct,
    base: Rarity.Rare,
    aliases: amp("38", ...SKILL),
  },
  {
    thing: Thing.BasicAttackDMGAmplification25Pct,
    base: Rarity.Common,
    aliases: amp("25", ...BASIC),
  },
  {
    thing: Thing.HeavyAttackDMGAmplification25Pct,
    base: Rarity.Common,
    aliases: amp("25", ...HEAVY),
  },
  {
    thing: Thing.ResonanceLiberationDMGAmplification25Pct,
    base: Rarity.Common,
    aliases: amp("25", ...LIBERATION),
  },
  {
    thing: Thing.ResonanceSkillDMGAmplification25Pct,
    base: Rarity.Common,
    aliases: amp("25", ...SKILL),
  },
  {
    thing: Thing.FusionDMGAmplification20Pct,
    base: Rarity.Common,
    aliases: amp("20", "Fusion"),
  },
  {
    thing: Thing.HavocDMGAmplification20Pct,
    base: Rarity.Common,
    aliases: amp("20", "Havoc"),
  },
  {
    thing: Thing.ElectroDMGAmplification20Pct,
    base: Rarity.Common,
    aliases: amp("20", "Electro"),
  },
  {
    thing: Thing.GlacioDMGAmplification20Pct,
    base: Rarity.Common,
    aliases: amp("20", "Glacio"),
  },
  {
    thing: Thing.CoordinatedAttack,
    base: Rarity.Uncommon,
    aliases: ["Coord Attack", "Coord", "Coords"],
  },

  {
    thing: Thing.DealFusionDMG,
    base: Rarity.Rare,
    aliases: ["Fusion DMG", "Fusion Damage"],
  },
  {
    thing: Thing.DealHavocDMG,
    base: Rarity.Rare,
    aliases: ["Havoc DMG", "Havoc Damage"],
  },
  {
    thing: Thing.DealAeroDMG,
    base: Rarity.Rare,
    aliases: ["Aero DMG", "Aero Damage"],
  },
  {
    thing: Thing.DealElectroDMG,
    base: Rarity.Rare,
    aliases: ["Electro DMG", "Electro Damage"],
  },
  {
    thing: Thing.DealGlacioDMG,
    base: Rarity.Rare,
    aliases: ["Glacio DMG", "Glacio Damage"],
  },
  {
    thing: Thing.DealSpectroDMG,
    base: Rarity.Rare,
    aliases: ["Spectro DMG", "Spectro Damage"],
  },
  {
    thing: Thing.HavocDMGAmplification23Pct,
    base: Rarity.Rare,
    aliases: amp("23", "Havoc"),
  },
  {
    thing: Thing.AeroDMGAmplification23Pct,
    base: Rarity.Rare,
    aliases: amp("23", "Aero"),
  },
  {
    thing: Thing.HeavyAttackDMGAmplification50Pct,
    base: Rarity.Rare,
    aliases: amp("50", ...HEAVY),
  },
  {
    thing: Thing.EchoSkillDMGAmplification50Pct,
    base: Rarity.Rare,
    aliases: amp("50", "Echo Skill", "Echo"),
  },
  {
    thing: Thing.AeroErosionDMGAmplification100Pct,
    base: Rarity.Rare,
    aliases: amp("100", "Aero Erosion", "Erosion"),
  },
  {
    thing: Thing.AllDMGAmplification20Pct,
    base: Rarity.Rare,
    aliases: amp("20", ...ALL),
  },

  {
    thing: Thing.SpectroDMGAmplification20Pct,
    base: Rarity.Legendary,
    aliases: amp("20", "Spectro"),
  },
  {
    thing: Thing.AeroDMGAmplification175Pct,
    base: Rarity.Legendary,
    aliases: amp("17.5", "Aero"),
  },
  {
    thing: Thing.CoordinatedAttackDMGAmplification100Pct,
    base: Rarity.Legendary,
    aliases: amp("100", "Coordinated Attack", "Coord Attack", "Coordinated", "Coord"),
  },
  {
    thing: Thing.SpectroFrazzleDMGAmplification100Pct,
    base: Rarity.Rare,
    aliases: amp("100", "Spectro Frazzle", "Frazzle"),
  },
  {
    thing: Thing.FusionBurstDMGAmplification60Pct,
    base: Rarity.Legendary,
    aliases: amp("60", "Fusion Burst", "Burst"),
  },
  {
    thing: Thing.GlacioChafeDMGAmplification60Pct,
    base: Rarity.Legendary,
    aliases: amp("60", "Glacio Chafe", "Chafe"),
  },
  {
    thing: Thing.HeavyAttackDMGAmplification35Pct,
    base: Rarity.Legendary,
    note: "at full Overlimit",
    aliases: amp("35", ...HEAVY),
  },
  {
    thing: Thing.AllDMGAmplification10Pct,
    base: Rarity.Legendary,
    note: "to every teammate, 20% if they inflict her mode's status",
    aliases: amp("10", ...ALL),
  },
  {
    thing: Thing.AllDMGAmplification40Pct,
    base: Rarity.Legendary,
    note: "after Tune Strain - Shifting",
    aliases: amp("40", ...ALL),
  },
  {
    thing: Thing.SpectroRESReduction10Pct,
    base: Rarity.Legendary,
    aliases: ["Silent Prayer", "Spectro RES Shred 10%", "RES Shred 10%", "RES Reduction 10%", "Spectro Shred 10%",
      "10% Spectro RES Shred", "10% RES Shred", "10% RES Reduction"] },
  {
    thing: Thing.DMGReduction30Pct,
    base: Rarity.Legendary,
    aliases: ["Damage Reduction 30%", "30% DMG Reduction", "30% Damage Reduction", "DR 30%"],
  },
  {
    thing: Thing.MaxNegativeStatusStacksPlus3,
    base: Rarity.Legendary,
    aliases: ["Negative Status Stack Cap +3", "Max Aero Erosion Stacks +3", "+3 Negative Status Stacks",
      "Max Stacks +3", "+3 Max Stacks"],
  },
  {
    thing: Thing.Stagnate,
    base: Rarity.Legendary,
    aliases: ["Stagnation"],
  },
  {
    thing: Thing.StasisField,
    base: Rarity.Legendary,
    aliases: ["Stasis", "Area of Stasis"],
  },
  {
    thing: Thing.InterruptionResistance,
    base: Rarity.Legendary,
    aliases: ["Anti-Interruption", "Interruption Recovery"],
  },

  {
    thing: Thing.IncandescenceGain,
    base: Rarity.Legendary,
    aliases: ["Incandescence"],
  },
  {
    thing: Thing.ATKIncrease50Pct,
    base: Rarity.Legendary,
    aliases: ["ATK Bonus 50%", "ATK Buff 50%", "ATK Up 50%", "ATK 50%", "50% ATK Increase", "50% ATK"],
  },
  {
    thing: Thing.InflictGlacioChafe,
    base: Rarity.Legendary,
    aliases: ["Glacio Chafe"],
  },
  {
    thing: Thing.Restore4ResonanceEnergyPerSecond,
    base: Rarity.Legendary,
    aliases: ["Energy Regen 4", "Resonance Energy 4", "Restore Energy 4", "4 Energy per Second",
      "4 Resonance Energy per Second", "Energy 4/s", "4 Energy/s"],
  },

  {
    thing: Thing.VibrationStrengthReduction,
    base: Rarity.Wuwillion,
    aliases: ["Reduce Vibration Strength", "Vibration Strength"] },
  // Chisa's Outro: Thread of Bane on a Negative Status, 18% DEF ignored
  { thing: Thing.DEFIgnore18, base: Rarity.Legendary, aliases: ["18% DEF Ignore", "Thread of Bane", "DEF Shred 18%"] },
];
