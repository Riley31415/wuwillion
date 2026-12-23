import { Group } from "../group.js";
import { rarity, things } from "../model.js";
import { Rarity } from "../tiers.js";
import { CraftType } from "./craft-type.js";
import { Currency } from "./currency.js";
import { Version } from "./version.js";

export const Consumable = things(Group.Consumable, {
  // each Resonator's own, used up to unlock a Resonance Chain node; sold for Afterglow Coral
  Waveband: ["Waveband", [[Currency.AfterglowCoral, undefined,
    "360 Afterglow Coral for a featured 5★'s, 270 for a standard 5★'s"], Currency.IllusiveCoral, Version.V1_0],
    "Sequence Node", "Sequence",
    "Resonance Chain", "Chains", "At Dream's Edge - Waveband", "Verina's Waveband", "Encore's Waveband",
    "Calcharo's Waveband", "Lingyang's Waveband", "Jianxin's Waveband", "Yangyang's Waveband", "Baizhi's Waveband",
    "Jiyan's Waveband", "Yinlin's Waveband", "Chixia's Waveband", "Aalto's Waveband", "Jinhsi's Waveband",
    "Changli's Waveband", "Taoqi's Waveband", "Mortefi's Waveband", "Xiangli Yao's Waveband", "Zhezhi's Waveband",
    "Danjin's Waveband", "Yuanwu's Waveband", "The Shorekeeper's Waveband", "Sanhua's Waveband", "Camellya's Waveband",
    "Carlotta's Waveband", "Roccia's Waveband", "Phoebe's Waveband", "Brant's Waveband", "Cantarella's Waveband",
    "Zani's Waveband", "Ciaccona's Waveband", "Cartethyia's Waveband", "Lupa's Waveband", "Lumi's Waveband",
    "Phrolova's Waveband", "Lucy's Waveband", "Rebecca's Waveband", "Anna's Waveband", "Lucielle's Waveband"],
  // what Synthesis makes to be used up, off the 4.0 datamine (synthesisformula), names from its English text; the
  // materials it takes or makes are material.ts's
  BasicRevivalInhaler: ["Basic Revival Inhaler", [Version.V1_0, CraftType.Synthesizable], "Revival Inhaler"],
  PremiumRevivalInhaler: ["Premium Revival Inhaler", [Version.V1_0, CraftType.Synthesizable]],
  BasicNutrientBlock: ["Basic Nutrient Block", [Version.V1_0, CraftType.Synthesizable], "Nutrient Block"],
  BasicEnergyBag: ["Basic Energy Bag", [Version.V1_0, CraftType.Synthesizable], "Energy Bag"],
  ...rarity(Rarity.Uncommon, {
    MediumRevivalInhaler: ["Medium Revival Inhaler", [Version.V1_0, CraftType.Synthesizable]],
    AdvancedRevivalInhaler: ["Advanced Revival Inhaler", [Version.V1_0, CraftType.Synthesizable]],
    PremiumNutrientBlock: ["Premium Nutrient Block", [Version.V1_0, CraftType.Synthesizable]],
    PremiumEnergyBag: ["Premium Energy Bag", [Version.V1_0, CraftType.Synthesizable]],
  }),
  ...rarity(Rarity.Rare, {
    FusionPetrol: ["Fusion Petrol", [Version.V1_0, CraftType.Synthesizable]],
    MediumNutrientBlock: ["Medium Nutrient Block", [Version.V1_0, CraftType.Synthesizable]],
    AdvancedNutrientBlock: ["Advanced Nutrient Block", [Version.V1_0, CraftType.Synthesizable]],
    MediumEnergyBag: ["Medium Energy Bag", [Version.V1_0, CraftType.Synthesizable]],
    AdvancedEnergyBag: ["Advanced Energy Bag", [Version.V1_0, CraftType.Synthesizable]],
    HavocPetrol: ["Havoc Petrol", [Version.V1_0, CraftType.Synthesizable]],
    SpectroPetrol: ["Spectro Petrol", [Version.V1_0, CraftType.Synthesizable]],
    AeroPetrol: ["Aero Petrol", [Version.V1_0, CraftType.Synthesizable]],
    ElectroPetrol: ["Electro Petrol", [Version.V1_0, CraftType.Synthesizable]],
    GlacioPetrol: ["Glacio Petrol", [Version.V1_0, CraftType.Synthesizable]],
    TrainerSolvent: ["Trainer Solvent", [Version.V1_0, CraftType.Synthesizable]],
  }),
  ...rarity(Rarity.Elusive, {
    FusionResistanceSpray: ["Fusion Resistance Spray", [Version.V1_0, CraftType.Synthesizable],
      "Fusion-resistant Spray"],
    AeroResistanceSpray: ["Aero Resistance Spray", [Version.V1_0, CraftType.Synthesizable], "Aero-resistant Spray"],
    ElectroResistanceSpray: ["Electro Resistance Spray", [Version.V1_0, CraftType.Synthesizable],
      "Electro-resistant Spray"],
    GlacioResistanceSpray: ["Glacio Resistance Spray", [Version.V1_0, CraftType.Synthesizable],
      "Glacio-resistant Spray"],
    SpectroResistanceSpray: ["Spectro Resistance Spray", [Version.V1_0, CraftType.Synthesizable],
      "Spectro-resistant Spray"],
    HavocResistanceSpray: ["Havoc Resistance Spray", [Version.V1_0, CraftType.Synthesizable], "Havoc-resistant Spray"],
    SupersonicSolvent: ["Supersonic Solvent", [Version.V1_0, CraftType.Synthesizable]],
    StringSolvent: ["String Solvent", [Version.V1_0, CraftType.Synthesizable]],
    DrummerSolvent: ["Drummer Solvent", [Version.V1_0, CraftType.Synthesizable]],
    MoraleTablets: ["Morale Tablets", [Version.V1_0, CraftType.Synthesizable]],
    FusionInterferencePotion: ["Fusion Interference Potion", [Version.V3_0, CraftType.Synthesizable]],
    AeroInterferencePotion: ["Aero Interference Potion", [Version.V3_0, CraftType.Synthesizable]],
    ElectroInterferencePotion: ["Electro Interference Potion", [Version.V3_0, CraftType.Synthesizable]],
    GlacioInterferencePotion: ["Glacio Interference Potion", [Version.V3_0, CraftType.Synthesizable]],
    SpectroInterferencePotion: ["Spectro Interference Potion", [Version.V3_0, CraftType.Synthesizable]],
    HavocInterferencePotion: ["Havoc Interference Potion", [Version.V3_0, CraftType.Synthesizable]],
    AbyssalSolvent: ["Abyssal Solvent", [Version.V2_7, CraftType.Synthesizable]],
    HarmonyTablets: ["Harmony Tablets", [Version.V1_0, CraftType.Synthesizable]],
    PassionTablets: ["Passion Tablets", [Version.V1_0, CraftType.Synthesizable]],
    VigorTablets: ["Vigor Tablets", [Version.V1_0, CraftType.Synthesizable]],
    SonarCircuit: ["Sonar Circuit", [Version.V1_0, CraftType.Synthesizable]],
  }),
  ...rarity(Rarity.Wuwillion, {
    WaypointModule: ["Waypoint Module", [Version.V1_0, CraftType.Synthesizable]],
  }),
});
