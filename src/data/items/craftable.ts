import { Group } from "../group.js";
import { rarity, things } from "../model.js";
import { Rarity } from "../tiers.js";
import { ItemType } from "./item-type.js";
import { Version } from "./version.js";

export const Craftable = things(Group.Craftable, {
  // Synthesis outputs off the 3.8 datamine (synthesisformula), names from its English text; ascension and
  // Synthesis materials are MATERIALS's
  BasicRevivalInhaler: ["Basic Revival Inhaler", [Version.V1_0, ItemType.Synthesizable], "Revival Inhaler"],
  PremiumRevivalInhaler: ["Premium Revival Inhaler", [Version.V1_0, ItemType.Synthesizable]],
  BasicNutrientBlock: ["Basic Nutrient Block", [Version.V1_0, ItemType.Synthesizable], "Nutrient Block"],
  BasicEnergyBag: ["Basic Energy Bag", [Version.V1_0, ItemType.Synthesizable], "Energy Bag"],
  ...rarity(Rarity.Uncommon, {
    MediumRevivalInhaler: ["Medium Revival Inhaler", [Version.V1_0, ItemType.Synthesizable]],
    AdvancedRevivalInhaler: ["Advanced Revival Inhaler", [Version.V1_0, ItemType.Synthesizable]],
    PremiumNutrientBlock: ["Premium Nutrient Block", [Version.V1_0, ItemType.Synthesizable]],
    PremiumEnergyBag: ["Premium Energy Bag", [Version.V1_0, ItemType.Synthesizable]],
  }),
  ...rarity(Rarity.Rare, {
    FusionPetrol: ["Fusion Petrol", [Version.V1_0, ItemType.Synthesizable]],
    MediumNutrientBlock: ["Medium Nutrient Block", [Version.V1_0, ItemType.Synthesizable]],
    AdvancedNutrientBlock: ["Advanced Nutrient Block", [Version.V1_0, ItemType.Synthesizable]],
    MediumEnergyBag: ["Medium Energy Bag", [Version.V1_0, ItemType.Synthesizable]],
    AdvancedEnergyBag: ["Advanced Energy Bag", [Version.V1_0, ItemType.Synthesizable]],
    HavocPetrol: ["Havoc Petrol", [Version.V1_0, ItemType.Synthesizable]],
    SpectroPetrol: ["Spectro Petrol", [Version.V1_0, ItemType.Synthesizable]],
    AeroPetrol: ["Aero Petrol", [Version.V1_0, ItemType.Synthesizable]],
    ElectroPetrol: ["Electro Petrol", [Version.V1_0, ItemType.Synthesizable]],
    GlacioPetrol: ["Glacio Petrol", [Version.V1_0, ItemType.Synthesizable]],
    TrainerSolvent: ["Trainer Solvent", [Version.V1_0, ItemType.Synthesizable]],
  }),
  ...rarity(Rarity.Elusive, {
    FusionResistanceSpray: ["Fusion Resistance Spray", [Version.V1_0, ItemType.Synthesizable],
      "Fusion-resistant Spray"],
    AeroResistanceSpray: ["Aero Resistance Spray", [Version.V1_0, ItemType.Synthesizable], "Aero-resistant Spray"],
    ElectroResistanceSpray: ["Electro Resistance Spray", [Version.V1_0, ItemType.Synthesizable],
      "Electro-resistant Spray"],
    GlacioResistanceSpray: ["Glacio Resistance Spray", [Version.V1_0, ItemType.Synthesizable],
      "Glacio-resistant Spray"],
    SpectroResistanceSpray: ["Spectro Resistance Spray", [Version.V1_0, ItemType.Synthesizable],
      "Spectro-resistant Spray"],
    HavocResistanceSpray: ["Havoc Resistance Spray", [Version.V1_0, ItemType.Synthesizable],
      "Havoc-resistant Spray"],
    SupersonicSolvent: ["Supersonic Solvent", [Version.V1_0, ItemType.Synthesizable]],
    StringSolvent: ["String Solvent", [Version.V1_0, ItemType.Synthesizable]],
    DrummerSolvent: ["Drummer Solvent", [Version.V1_0, ItemType.Synthesizable]],
    MoraleTablets: ["Morale Tablets", [Version.V1_0, ItemType.Synthesizable]],
    FusionInterferencePotion: ["Fusion Interference Potion", [Version.V3_0, ItemType.Synthesizable]],
    AeroInterferencePotion: ["Aero Interference Potion", [Version.V3_0, ItemType.Synthesizable]],
    ElectroInterferencePotion: ["Electro Interference Potion", [Version.V3_0, ItemType.Synthesizable]],
    GlacioInterferencePotion: ["Glacio Interference Potion", [Version.V3_0, ItemType.Synthesizable]],
    SpectroInterferencePotion: ["Spectro Interference Potion", [Version.V3_0, ItemType.Synthesizable]],
    HavocInterferencePotion: ["Havoc Interference Potion", [Version.V3_0, ItemType.Synthesizable]],
    AbyssalSolvent: ["Abyssal Solvent", [Version.V2_7, ItemType.Synthesizable]],
    HarmonyTablets: ["Harmony Tablets", [Version.V1_0, ItemType.Synthesizable]],
    PassionTablets: ["Passion Tablets", [Version.V1_0, ItemType.Synthesizable]],
    VigorTablets: ["Vigor Tablets", [Version.V1_0, ItemType.Synthesizable]],
    SonarCircuit: ["Sonar Circuit", [Version.V1_0, ItemType.Synthesizable]],
  }),
  ...rarity(Rarity.Wuwillion, {
    WaypointModule: ["Waypoint Module", [Version.V1_0, ItemType.Synthesizable]],
  }),
});
