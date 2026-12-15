import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

export const CRAFTABLES: Entry[] = [
  // Synthesis outputs off the 3.8 datamine (synthesisformula), names from its English text; ascension and
  // Synthesis materials are MATERIALS's
  {
    thing: Thing.BasicRevivalInhaler, base: Rarity.Common, aliases: ["Revival Inhaler"],
  },
  { thing: Thing.PremiumRevivalInhaler, base: Rarity.Common },
  { thing: Thing.BasicNutrientBlock, base: Rarity.Common, aliases: ["Nutrient Block"] },
  { thing: Thing.BasicEnergyBag, base: Rarity.Common, aliases: ["Energy Bag"] },
  { thing: Thing.MediumRevivalInhaler, base: Rarity.Uncommon },
  { thing: Thing.AdvancedRevivalInhaler, base: Rarity.Uncommon },
  { thing: Thing.PremiumNutrientBlock, base: Rarity.Uncommon },
  { thing: Thing.PremiumEnergyBag, base: Rarity.Uncommon },
  { thing: Thing.FusionPetrol, base: Rarity.Rare },
  { thing: Thing.MediumNutrientBlock, base: Rarity.Rare },
  { thing: Thing.AdvancedNutrientBlock, base: Rarity.Rare },
  { thing: Thing.MediumEnergyBag, base: Rarity.Rare },
  { thing: Thing.AdvancedEnergyBag, base: Rarity.Rare },
  { thing: Thing.HavocPetrol, base: Rarity.Rare },
  { thing: Thing.SpectroPetrol, base: Rarity.Rare },
  { thing: Thing.AeroPetrol, base: Rarity.Rare },
  { thing: Thing.ElectroPetrol, base: Rarity.Rare },
  { thing: Thing.GlacioPetrol, base: Rarity.Rare },
  { thing: Thing.TrainerSolvent, base: Rarity.Rare },
  {
    thing: Thing.FusionResistanceSpray, base: Rarity.Elusive,
    aliases: ["Fusion-resistant Spray"],
  },
  {
    thing: Thing.AeroResistanceSpray, base: Rarity.Elusive,
    aliases: ["Aero-resistant Spray"],
  },
  {
    thing: Thing.ElectroResistanceSpray, base: Rarity.Elusive,
    aliases: ["Electro-resistant Spray"],
  },
  {
    thing: Thing.GlacioResistanceSpray, base: Rarity.Elusive,
    aliases: ["Glacio-resistant Spray"],
  },
  {
    thing: Thing.SpectroResistanceSpray, base: Rarity.Elusive,
    aliases: ["Spectro-resistant Spray"],
  },
  {
    thing: Thing.HavocResistanceSpray, base: Rarity.Elusive,
    aliases: ["Havoc-resistant Spray"],
  },
  { thing: Thing.SupersonicSolvent, base: Rarity.Elusive },
  { thing: Thing.StringSolvent, base: Rarity.Elusive },
  { thing: Thing.DrummerSolvent, base: Rarity.Elusive },
  { thing: Thing.MoraleTablets, base: Rarity.Elusive },
  { thing: Thing.FusionInterferencePotion, base: Rarity.Elusive },
  { thing: Thing.AeroInterferencePotion, base: Rarity.Elusive },
  { thing: Thing.ElectroInterferencePotion, base: Rarity.Elusive },
  { thing: Thing.GlacioInterferencePotion, base: Rarity.Elusive },
  { thing: Thing.SpectroInterferencePotion, base: Rarity.Elusive },
  { thing: Thing.HavocInterferencePotion, base: Rarity.Elusive },
  { thing: Thing.AbyssalSolvent, base: Rarity.Elusive },
  { thing: Thing.HarmonyTablets, base: Rarity.Elusive },
  { thing: Thing.PassionTablets, base: Rarity.Elusive },
  { thing: Thing.VigorTablets, base: Rarity.Elusive },
  { thing: Thing.SonarCircuit, base: Rarity.Elusive },
  { thing: Thing.WaypointModule, base: Rarity.Wuwillion },
];
