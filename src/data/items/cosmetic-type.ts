import { Group } from "../group.js";
import { rarity, things } from "../model.js";
import { Rarity } from "../tiers.js";
import { Currency } from "./currency.js";

// what kind of look a cosmetic is, each the parent of its cosmetics; its aliases the plain names players use
export const CosmeticType = things(Group.CosmeticType, {
  // the shop sells outfits for Lunite
  ResonatorAppearance: ["Resonator Appearance", [Currency.Lunite], "Resonator Skin", "Skin", "Outfit",
    "Resonator Outfit", "Costume", "Character Skin", "Character Outfit", "Premium Outfit", "Deluxe Outfit",
    "Signature Outfit"],
  ...rarity(Rarity.Rare, {
    WeaponProjection: ["Weapon Projection", [], "Projection", "Weapon Skin", "Weapon Outfit"],
    GliderSkin: ["Glider Skin", [], "Glider", "Wings", "Wing Skin", "Flight Skin"],
    PhantomEcho: ["Phantom Echo", [], "Phantom", "Echo Skin", "Phantom Skin"],
    BikeLivery: ["Bike Livery", [], "Livery", "Custom Livery", "Motorbike Livery", "Vehicle Livery", "Bike Skin",
      "Motorbike Skin", "Motorcycle Skin", "Motor Skin", "Vehicle Skin"],
    ProfileAvatar: ["Profile Avatar", [], "Avatar", "Profile Icon", "Profile Picture"],
  }),
  ...rarity(Rarity.Elusive, {
    ResonatorAccessory: ["Resonator Accessory", [], "Accessory", "Outfit Accessory"],
    BikeSticker: ["Bike Sticker", [], "Sticker", "Motorbike Sticker", "Vehicle Sticker"],
    BikeAccessory: ["Bike Accessory", [], "Motorbike Accessory", "Vehicle Accessory"],
    BikeChassis: ["Bike Chassis", [], "Chassis", "Motorbike Chassis"],
    BikeModelSet: ["Bike Model Set", [], "Model Set"],
    GarageTheme: ["Garage Theme", [], "Garage", "Display Theme"],
    MechsuitLivery: ["Mechsuit Livery", [], "Mech Livery", "Mecha Livery", "Mech Skin", "Mecha Skin", "Mechsuit Skin"],
    MechsuitAppearance: ["Mechsuit Appearance", [], "Mechsuit Appearance Set", "Mechsuit Looks", "Mechsuit Weapon",
      "Mech Skin", "Mecha Skin", "Mechsuit Skin"],
    ChatBubble: ["Chat Bubble", [], "WavesLine Chat Bubble"],
    ChatBackground: ["Chat Background", [], "WavesLine Chat Background"],
    Sigil: ["Sigil", [], "Sigils"],
  }),
  ...rarity(Rarity.Wuwillion, {
    DefaultOutfit: ["Default Outfit", [], "Original Outfit"],
  }),
});
