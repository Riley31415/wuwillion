import { Group } from "../group.js";
import { rarity, things } from "../model.js";
import { Rarity } from "../tiers.js";
import { Currency } from "./currency.js";

// what kind of look a cosmetic is, each the parent of its cosmetics; its aliases the plain names players use
export const CosmeticType = things(Group.CosmeticType, {
  // the shop sells outfits for Lunite
  ResonatorAppearance: ["Resonator Appearance", [Currency.Lunite], "Resonator Skin", "Skin", "Outfit",
    "Resonator Outfit"],
  ...rarity(Rarity.Rare, {
    WeaponProjection: ["Weapon Projection", [], "Projection", "Weapon Skin"],
    GliderSkin: ["Glider Skin", [], "Glider"],
    PhantomEcho: ["Phantom Echo", [], "Phantom", "Echo Skin", "Phantom Skin"],
    BikeLivery: ["Bike Livery", [], "Livery"],
    ProfileAvatar: ["Profile Avatar", [], "Avatar", "Profile Icon", "Profile Picture"],
  }),
  ...rarity(Rarity.Elusive, {
    ResonatorAccessory: ["Resonator Accessory", [], "Accessory"],
    BikeSticker: ["Bike Sticker", [], "Sticker"],
    BikeAccessory: ["Bike Accessory"],
    BikeChassis: ["Bike Chassis", [], "Chassis"],
    BikeModelSet: ["Bike Model Set", [], "Model Set"],
    GarageTheme: ["Garage Theme", [], "Garage", "Display Theme"],
    MechsuitLivery: ["Mechsuit Livery"],
    MechsuitAppearance: ["Mechsuit Appearance", [], "Mechsuit Appearance Set"],
    ChatBubble: ["Chat Bubble", [], "WavesLine Chat Bubble"],
    ChatBackground: ["Chat Background", [], "WavesLine Chat Background"],
    Sigil: ["Sigil", [], "Sigils"],
  }),
  ...rarity(Rarity.Wuwillion, {
    DefaultOutfit: ["Default Outfit"],
  }),
});
