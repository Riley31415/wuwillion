import { Group } from "../group.js";
import { rarity, things } from "../model.js";
import { Rarity } from "../tiers.js";
import { Currency } from "./currency.js";

// what kind of look a cosmetic is, each the parent of its cosmetics; its aliases the plain names players use
export const CosmeticType = things(Group.CosmeticType, {
  // the shop sells outfits for Lunite
  ResonatorAppearance: ["Resonator Appearance", [Currency.Lunite], "Resonator Skin", "Skin", "Outfit",
    "Resonator Outfit", "Costume", "Character Skin", "Character Outfit", "Premium Outfit", "Deluxe Outfit",
    "Signature Outfit", "Appearance", "Clothes", "Clothing"],
  ...rarity(Rarity.Uncommon, {
    PhantomEcho: ["Phantom Echo", [], "Phantom", "Echo Skin", "Phantom Skin"],
  }),
  ...rarity(Rarity.Rare, {
    WeaponProjection: ["Weapon Projection", [], "Projection", "Weapon Skin", "Weapon Outfit", "Weapon Appearance",
      "Weapon Cosmetic", { note: "one weapon's look on any other of its type" }],
    GliderSkin: ["Glider Skin", [], "Glider", "Wings", "Wing Skin", "Flight Skin", "Paraglider"],
    BikeLivery: ["Bike Livery", [], "Livery", "Custom Livery", "Motorbike Livery", "Vehicle Livery", "Bike Skin",
      "Motorbike Skin", "Motorcycle Skin", "Motor Skin", "Vehicle Skin", "Liveries", "Paint Job",
      { note: "a design for the motorbike's fenders, front and rear" }],
    ProfileAvatar: ["Profile Avatar", [], "Avatar", "Profile Icon", "Profile Picture", "Icons", "Player Icon"],
    ResonatorAccessory: ["Resonator Accessory", [], "Accessory", "Outfit Accessory", "Hair Accessory",
      "Skin Accessory"],
    Sigil: ["Sigil", [], "Sigils", "Namecard", "Profile Background", { note: "the background of a profile" }],
    BikeSticker: ["Bike Sticker", [], "Sticker", "Motorbike Sticker", "Vehicle Sticker", "Decal", "Bike Decal",
      { note: "a design for the motorbike's front and rear only" }],
  }),
  ...rarity(Rarity.Elusive, {
    BikeAccessory: ["Bike Accessory", [], "Motorbike Accessory", "Vehicle Accessory"],
    BikeChassis: ["Bike Chassis", [], "Chassis", "Motorbike Chassis", "Bike Body"],
    BikeModelSet: ["Bike Model Set", [], "Model Set"],
    GarageTheme: ["Garage Theme", [], "Garage", "Display Theme", "Garage Skin", "Garage Background",
      "Bike Background", { note: "the place the motorbike is shown in, in its menu" }],
    MechsuitLivery: ["Mechsuit Livery", [], "Mech Livery", "Mecha Livery", "Mech Skin", "Mecha Skin", "Mechsuit Skin",
      "Strider Skin", { note: "a design for the Strider Mechsuit" }],
    MechsuitAppearance: ["Mechsuit Appearance", [], "Mechsuit Appearance Set", "Mechsuit Looks", "Mechsuit Weapon",
      "Mech Skin", "Mecha Skin", "Mechsuit Skin", "Mech Outfit",
      { note: "a set for the Strider Mechsuit, weapon included" }],
    ChatBubble: ["Chat Bubble", [], "WavesLine Chat Bubble", "Speech Bubble", "Message Bubble",
      { note: "for WavesLine, the messaging app" }],
    ChatBackground: ["Chat Background", [], "WavesLine Chat Background", "Wallpaper", "Chat Wallpaper", "Chat Theme",
      { note: "for WavesLine, the messaging app" }],
  }),
  ...rarity(Rarity.Wuwillion, {
    DefaultOutfit: ["Default Outfit", [], "Original Outfit", "Base Outfit", "Starter Outfit", "Default Appearance",
      "Default Clothes", { note: "each Resonator's base look has a name of its own" }],
  }),
});
