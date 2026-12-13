import type { Answer } from "../answer.js";
import { Rarity } from "../tiers.js";
import { Resonator } from "./resonators.js";
import { Version } from "./version-numbers.js";

/** the Resonators' outfit accessories: hats, arm, face, leg and waist pieces */
export enum Accessory {
  PurrfectPitch = "Purrfect Pitch",
  NotEvenClose = "Not Even Close",
  StarbrightResonance = "Starbright Resonance",
  TrailsOfCompanionStars = "Trails of Companion Stars",
  UnfetteredDoveThroughDayAndNight = "Unfettered Dove through Day and Night",
  CrownOfSilverThorns = "Crown of Silver Thorns",
  SleepyCat = "Sleepy Cat",
  FlamingSakura = "Flaming Sakura",
  UnboundBrilliance = "Unbound Brilliance",
  CornerOfTheStarSea = "Corner of the Star Sea",
  SpringInBloom = "Spring in Bloom",
  WhereDreamsShineClear = "Where Dreams Shine Clear",
  DeniasDoll = "Denia's Doll",
  GlazedRoseate = "Glazed Roseate",
  UponRosyClouds = "Upon Rosy Clouds",
  Cloudbloom = "Cloudbloom",
  Snowpaw = "Snowpaw",
  CloudLark = "Cloud Lark",
  TheStarsThatShineForYou = "The Stars that Shine For You",
  Stillmind = "Stillmind",
  SnowfluffSeal = "Snowfluff Seal",
}

// live accessories (encore.moe's Model3DEquips and accessory chests, gamewith's list, the wiki's Outfit
// Accessory list), each a tier rarer than its resonator in the skin question, as the skins are
export const ACCESSORIES: Answer[] = [
  { name: Accessory.PurrfectPitch, base: Rarity.Uncommon, tags: [[Resonator.Rover]] },
  { name: Accessory.NotEvenClose, base: Rarity.Rare, tags: [[Resonator.Rover, Rarity.Uncommon]] },
  {
    name: Accessory.StarbrightResonance,
    base: Rarity.Rare,
    tags: [[Resonator.Rover, Rarity.Uncommon]],
  },
  {
    name: Accessory.TrailsOfCompanionStars,
    base: Rarity.Rare,
    tags: [[Resonator.Rover, Rarity.Uncommon]],
  },
  {
    name: Accessory.UnfetteredDoveThroughDayAndNight,
    base: Rarity.Rare,
    tags: [[Resonator.Rover, Rarity.Uncommon]],
  },
  // 4.0's store accessories, "their respective" in the announcement's order (Noisy Pixel, Dec 11)
  {
    name: Accessory.CrownOfSilverThorns,
    base: Rarity.Rare,
    tags: [[Resonator.Anna, Rarity.Uncommon]],
  },
  { name: Accessory.SleepyCat, base: Rarity.Rare, tags: [[Resonator.Lucielle, Rarity.Uncommon]] },
  { name: Accessory.FlamingSakura, base: Rarity.Rare, tags: [[Resonator.Hiyuki], [Version.V3_8]] },
  {
    name: Accessory.UnboundBrilliance,
    base: Rarity.Legendary,
    tags: [[Resonator.Lynae]],
  },
  {
    name: Accessory.CornerOfTheStarSea,
    base: Rarity.Legendary,
    tags: [[Resonator.Mornye]],
  },

  {
    name: Accessory.SpringInBloom,
    base: Rarity.Legendary,
    tags: [[Resonator.Hsin], [Version.V3_7]],
  },
  {
    name: Accessory.WhereDreamsShineClear,
    base: Rarity.Legendary,
    tags: [[Resonator.Hsin]],
  },
  { name: Accessory.DeniasDoll, base: Rarity.Legendary, tags: [[Resonator.Denia]] },
  {
    name: Accessory.GlazedRoseate,
    base: Rarity.Legendary,
    tags: [[Resonator.Suoming], [Version.V3_7]],
  },
  {
    name: Accessory.UponRosyClouds,
    base: Rarity.Legendary,
    tags: [[Resonator.Suisui], [Version.V3_5]],
  },
  // their resonators are legendary already, and the question has room for one One in a Wuwillion
  {
    name: Accessory.Cloudbloom,
    base: Rarity.Legendary,
    tags: [[Resonator.Qingxiao], [Version.V3_6]],
  },
  {
    name: Accessory.Snowpaw,
    base: Rarity.Legendary,
    tags: [[Resonator.Jingran], [Version.V3_6]],
  },
  {
    name: Accessory.CloudLark,
    base: Rarity.Legendary,
    tags: [[Resonator.YangyangXuanling], [Version.V3_5]],
  },
  // accessories the skins list lacked
  {
    name: Accessory.TheStarsThatShineForYou,
    base: Rarity.Rare,
    tags: [[Resonator.Rover, Rarity.Uncommon]],
  },
  { name: Accessory.Stillmind, base: Rarity.Rare, tags: [[Resonator.Hiyuki]] },
  { name: Accessory.SnowfluffSeal, base: Rarity.Legendary, tags: [[Resonator.Aemeath]] },
];
