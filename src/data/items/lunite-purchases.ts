import { Thing } from "../thing.js";

// the outfits the shop sells for Lunite, each rated as its skin or accessory, and its Lunite bundles (the wiki's
// Lunite page); Astrite, bought 1:1, is in currencies.ts. The 3.99 USD accessories are sold for money, not Lunite
export const LUNITE_PURCHASES: Thing[] = [
  Thing.SplashingSummer, Thing.LaurelNymph, Thing.PeachBlossom, Thing.DowntownRepose, Thing.PeachParfait,
  Thing.LuneNoire, Thing.FlamingSakura, Thing.Peppermint, Thing.PlushDream, Thing.ExorcisticAdjuration,
  Thing.TravelersEXPAid, Thing.SagesEXPSupport, Thing.GardenersAid, Thing.BlakeBloomsAid,
];
