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
    thing: Thing.FusionResistanceSpray, base: Rarity.Legendary,
    aliases: ["Fusion-resistant Spray"],
  },
  {
    thing: Thing.AeroResistanceSpray, base: Rarity.Legendary,
    aliases: ["Aero-resistant Spray"],
  },
  {
    thing: Thing.ElectroResistanceSpray, base: Rarity.Legendary,
    aliases: ["Electro-resistant Spray"],
  },
  {
    thing: Thing.GlacioResistanceSpray, base: Rarity.Legendary,
    aliases: ["Glacio-resistant Spray"],
  },
  {
    thing: Thing.SpectroResistanceSpray, base: Rarity.Legendary,
    aliases: ["Spectro-resistant Spray"],
  },
  {
    thing: Thing.HavocResistanceSpray, base: Rarity.Legendary,
    aliases: ["Havoc-resistant Spray"],
  },
  { thing: Thing.SupersonicSolvent, base: Rarity.Legendary },
  { thing: Thing.StringSolvent, base: Rarity.Legendary },
  { thing: Thing.DrummerSolvent, base: Rarity.Legendary },
  { thing: Thing.MoraleTablets, base: Rarity.Legendary },
  { thing: Thing.FusionInterferencePotion, base: Rarity.Legendary },
  { thing: Thing.AeroInterferencePotion, base: Rarity.Legendary },
  { thing: Thing.ElectroInterferencePotion, base: Rarity.Legendary },
  { thing: Thing.GlacioInterferencePotion, base: Rarity.Legendary },
  { thing: Thing.SpectroInterferencePotion, base: Rarity.Legendary },
  { thing: Thing.HavocInterferencePotion, base: Rarity.Legendary },
  { thing: Thing.AbyssalSolvent, base: Rarity.Legendary },
  { thing: Thing.HarmonyTablets, base: Rarity.Legendary },
  { thing: Thing.PassionTablets, base: Rarity.Legendary },
  { thing: Thing.VigorTablets, base: Rarity.Legendary },
  { thing: Thing.SonarCircuit, base: Rarity.Legendary },
  { thing: Thing.WaypointModule, base: Rarity.Wuwillion },
];
