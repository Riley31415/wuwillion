import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

// live accessories (encore.moe's Model3DEquips and accessory chests, gamewith's list, the wiki's Outfit
// Accessory list), each a tier rarer than its resonator in the skin question, as the skins are
export const ACCESSORIES: Entry[] = [
  { thing: Thing.PurrfectPitch, base: Rarity.Uncommon },
  { thing: Thing.NotEvenClose, base: Rarity.Rare },
  {
    thing: Thing.StarbrightResonance,
    base: Rarity.Rare,
  },
  {
    thing: Thing.TrailsOfCompanionStars,
    base: Rarity.Rare,
  },
  {
    thing: Thing.UnfetteredDoveThroughDayAndNight,
    base: Rarity.Rare,
  },
  // 4.0's store accessories, "their respective" in the announcement's order (Noisy Pixel, Dec 11)
  {
    thing: Thing.CrownOfSilverThorns,
    base: Rarity.Rare,
  },
  { thing: Thing.SleepyCat, base: Rarity.Rare },
  { thing: Thing.FlamingSakura, base: Rarity.Rare },
  {
    thing: Thing.UnboundBrilliance,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.CornerOfTheStarSea,
    base: Rarity.Legendary,
  },

  {
    thing: Thing.SpringInBloom,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.WhereDreamsShineClear,
    base: Rarity.Legendary,
  },
  { thing: Thing.DeniasDoll, base: Rarity.Legendary },
  {
    thing: Thing.GlazedRoseate,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.UponRosyClouds,
    base: Rarity.Legendary,
  },
  // their resonators are legendary already, and the question has room for one One in a Wuwillion
  {
    thing: Thing.Cloudbloom,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.Snowpaw,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.CloudLark,
    base: Rarity.Legendary,
  },
  // accessories the skins list lacked
  {
    thing: Thing.TheStarsThatShineForYou,
    base: Rarity.Rare,
  },
  { thing: Thing.Stillmind, base: Rarity.Rare },
  { thing: Thing.SnowfluffSeal, base: Rarity.Legendary },
];
