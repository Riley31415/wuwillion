import type { Entry } from "../model.js";
import { Group } from "../group.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

export const CRAFTABLES: Entry[] = [
  // Synthesis outputs off the 3.8 datamine (synthesisformula), names from its English text; ascension and
  // Synthesis materials are MATERIALS's
  {
    thing: Thing.BasicRevivalInhaler, groups: [Group.Synthesizable], base: Rarity.Common, aliases: ["Revival Inhaler"],
  },
  { thing: Thing.PremiumRevivalInhaler, groups: [Group.Synthesizable], base: Rarity.Common },
  { thing: Thing.BasicNutrientBlock, groups: [Group.Synthesizable], base: Rarity.Common, aliases: ["Nutrient Block"] },
  { thing: Thing.BasicEnergyBag, groups: [Group.Synthesizable], base: Rarity.Common, aliases: ["Energy Bag"] },
  { thing: Thing.MediumRevivalInhaler, groups: [Group.Synthesizable], base: Rarity.Uncommon },
  { thing: Thing.AdvancedRevivalInhaler, groups: [Group.Synthesizable], base: Rarity.Uncommon },
  { thing: Thing.PremiumNutrientBlock, groups: [Group.Synthesizable], base: Rarity.Uncommon },
  { thing: Thing.PremiumEnergyBag, groups: [Group.Synthesizable], base: Rarity.Uncommon },
  { thing: Thing.FusionPetrol, groups: [Group.Synthesizable], base: Rarity.Uncommon },
  { thing: Thing.MediumNutrientBlock, groups: [Group.Synthesizable], base: Rarity.Rare },
  { thing: Thing.AdvancedNutrientBlock, groups: [Group.Synthesizable], base: Rarity.Rare },
  { thing: Thing.MediumEnergyBag, groups: [Group.Synthesizable], base: Rarity.Rare },
  { thing: Thing.AdvancedEnergyBag, groups: [Group.Synthesizable], base: Rarity.Rare },
  { thing: Thing.HavocPetrol, groups: [Group.Synthesizable], base: Rarity.Rare },
  { thing: Thing.SpectroPetrol, groups: [Group.Synthesizable], base: Rarity.Rare },
  { thing: Thing.AeroPetrol, groups: [Group.Synthesizable], base: Rarity.Rare },
  { thing: Thing.ElectroPetrol, groups: [Group.Synthesizable], base: Rarity.Rare },
  { thing: Thing.GlacioPetrol, groups: [Group.Synthesizable], base: Rarity.Rare },
  { thing: Thing.TrainerSolvent, groups: [Group.Synthesizable], base: Rarity.Rare },
  {
    thing: Thing.FusionResistanceSpray, groups: [Group.Synthesizable], base: Rarity.Legendary,
    aliases: ["Fusion-resistant Spray"],
  },
  {
    thing: Thing.AeroResistanceSpray, groups: [Group.Synthesizable], base: Rarity.Legendary,
    aliases: ["Aero-resistant Spray"],
  },
  {
    thing: Thing.ElectroResistanceSpray, groups: [Group.Synthesizable], base: Rarity.Legendary,
    aliases: ["Electro-resistant Spray"],
  },
  {
    thing: Thing.GlacioResistanceSpray, groups: [Group.Synthesizable], base: Rarity.Legendary,
    aliases: ["Glacio-resistant Spray"],
  },
  {
    thing: Thing.SpectroResistanceSpray, groups: [Group.Synthesizable], base: Rarity.Legendary,
    aliases: ["Spectro-resistant Spray"],
  },
  {
    thing: Thing.HavocResistanceSpray, groups: [Group.Synthesizable], base: Rarity.Legendary,
    aliases: ["Havoc-resistant Spray"],
  },
  { thing: Thing.SupersonicSolvent, groups: [Group.Synthesizable], base: Rarity.Legendary },
  { thing: Thing.StringSolvent, groups: [Group.Synthesizable], base: Rarity.Legendary },
  { thing: Thing.DrummerSolvent, groups: [Group.Synthesizable], base: Rarity.Legendary },
  { thing: Thing.MoraleTablets, groups: [Group.Synthesizable], base: Rarity.Legendary },
  { thing: Thing.FusionInterferencePotion, groups: [Group.Synthesizable], base: Rarity.Legendary },
  { thing: Thing.AeroInterferencePotion, groups: [Group.Synthesizable], base: Rarity.Legendary },
  { thing: Thing.ElectroInterferencePotion, groups: [Group.Synthesizable], base: Rarity.Legendary },
  { thing: Thing.GlacioInterferencePotion, groups: [Group.Synthesizable], base: Rarity.Legendary },
  { thing: Thing.SpectroInterferencePotion, groups: [Group.Synthesizable], base: Rarity.Legendary },
  { thing: Thing.HavocInterferencePotion, groups: [Group.Synthesizable], base: Rarity.Legendary },
  { thing: Thing.AbyssalSolvent, groups: [Group.Synthesizable], base: Rarity.Legendary },
  { thing: Thing.HarmonyTablets, groups: [Group.Synthesizable], base: Rarity.Legendary },
  { thing: Thing.PassionTablets, groups: [Group.Synthesizable], base: Rarity.Legendary },
  { thing: Thing.VigorTablets, groups: [Group.Synthesizable], base: Rarity.Legendary },
  { thing: Thing.SonarCircuit, groups: [Group.Synthesizable], base: Rarity.Legendary },
  { thing: Thing.WaypointModule, groups: [Group.Synthesizable], base: Rarity.Wuwillion },
];
