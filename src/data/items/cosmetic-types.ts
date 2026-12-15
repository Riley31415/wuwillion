import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";
import { RESONATOR_SKINS } from "./resonator-skins.js";
import { ACCESSORIES } from "./accessories.js";
import { WEAPON_PROJECTIONS } from "./weapon-projections.js";
import { DEFAULT_OUTFITS } from "./default-outfits.js";
import { GLIDER_SKINS } from "./glider-skins.js";
import { CHAT_BACKGROUNDS, CHAT_BUBBLES } from "./chat-cosmetics.js";
import { PHANTOMS } from "./phantoms.js";
import { BIKE_ACCESSORIES, BIKE_CHASSIS, BIKE_LIVERIES, BIKE_MODEL_SETS, BIKE_STICKERS, GARAGE_THEMES, MECHSUIT_APPEARANCES, MECHSUIT_LIVERIES } from "./bike-cosmetics.js";

const owns = (cosmetics: Entry[]) => cosmetics.map((e): [Thing] => [e.thing]);

// what kind of look a cosmetic is, each the parent of its cosmetics; its aliases the plain names players use
export const COSMETIC_TYPES: Entry[] = [
  {
    thing: Thing.ResonatorAppearance, base: Rarity.Common, members: owns(RESONATOR_SKINS),
    aliases: ["Resonator Skin", "Skin", "Outfit", "Resonator Outfit"],
  },
  { thing: Thing.ResonatorAccessory, base: Rarity.Legendary, members: owns(ACCESSORIES), aliases: ["Accessory"] },
  {
    thing: Thing.WeaponProjection, base: Rarity.Rare, members: owns(WEAPON_PROJECTIONS),
    aliases: ["Projection", "Weapon Skin"],
  },
  { thing: Thing.DefaultOutfit, base: Rarity.Wuwillion, members: owns(DEFAULT_OUTFITS) },
  { thing: Thing.GliderSkin, base: Rarity.Rare, members: owns(GLIDER_SKINS), aliases: ["Glider"] },
  {
    thing: Thing.PhantomEcho, base: Rarity.Rare, members: owns(PHANTOMS),
    aliases: ["Phantom", "Echo Skin", "Phantom Skin"],
  },
  { thing: Thing.BikeLivery, base: Rarity.Rare, members: owns(BIKE_LIVERIES), aliases: ["Livery"] },
  { thing: Thing.BikeSticker, base: Rarity.Legendary, members: owns(BIKE_STICKERS), aliases: ["Sticker"] },
  { thing: Thing.BikeAccessory, base: Rarity.Legendary, members: owns(BIKE_ACCESSORIES) },
  { thing: Thing.BikeChassis, base: Rarity.Legendary, members: owns(BIKE_CHASSIS), aliases: ["Chassis"] },
  { thing: Thing.BikeModelSet, base: Rarity.Legendary, members: owns(BIKE_MODEL_SETS), aliases: ["Model Set"] },
  {
    thing: Thing.GarageTheme, base: Rarity.Legendary, members: owns(GARAGE_THEMES),
    aliases: ["Garage", "Display Theme"],
  },
  { thing: Thing.MechsuitLivery, base: Rarity.Legendary, members: owns(MECHSUIT_LIVERIES) },
  {
    thing: Thing.MechsuitAppearance, base: Rarity.Legendary, members: owns(MECHSUIT_APPEARANCES),
    aliases: ["Mechsuit Appearance Set"],
  },
  { thing: Thing.ChatBubble, base: Rarity.Legendary, members: owns(CHAT_BUBBLES), aliases: ["WavesLine Chat Bubble"] },
  {
    thing: Thing.ChatBackground, base: Rarity.Legendary, members: owns(CHAT_BACKGROUNDS),
    aliases: ["WavesLine Chat Background"],
  },
  { thing: Thing.ProfileAvatar, base: Rarity.Rare, aliases: ["Avatar", "Profile Icon", "Profile Picture"] },
  { thing: Thing.Sigil, base: Rarity.Legendary, aliases: ["Sigils"] },
];

/** every cosmetic, each in its kind's own file */
export const COSMETICS: Entry[] = [
  ...RESONATOR_SKINS, ...ACCESSORIES, ...WEAPON_PROJECTIONS, ...DEFAULT_OUTFITS,
  ...GLIDER_SKINS, ...PHANTOMS, ...BIKE_LIVERIES, ...BIKE_STICKERS, ...BIKE_ACCESSORIES,
  ...BIKE_CHASSIS, ...BIKE_MODEL_SETS, ...GARAGE_THEMES, ...MECHSUIT_LIVERIES, ...MECHSUIT_APPEARANCES,
  ...CHAT_BUBBLES, ...CHAT_BACKGROUNDS,
];
