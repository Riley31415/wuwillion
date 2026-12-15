import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

// things bought with money in the shop, through 3.8: names as encore.moe's item list has them, prices from the PS
// Store and top-up guides (ldshop, slyraf, donatov), which disagree on a few; Lunite, and the liveries and chassis sets
// sold here, are in their own files
export const PURCHASES: Entry[] = [
  {
    thing: Thing.LuniteSubscription,
    base: Rarity.Common,
    note: "monthly pass",
    aliases: ["Monthly Pass", "Monthly Card", "Lunite Sub"],
  },
  {
    thing: Thing.PioneerPodcast,
    base: Rarity.Common,
    note: "battle pass",
    // its level rewards' boxes
    members: [
      [Thing.PioneerAssociationSupply], [Thing.PodcastSupplyPack], [Thing.PioneerPodcastSupplyPack],
      [Thing.PioneerPodcastSyntonizationChest], [Thing.MorphableEcho],
    ],
    aliases: ["Battle Pass", "BP", "Podcast"],
  },
  {
    thing: Thing.InsiderChannel,
    base: Rarity.Common,
    note: "Pioneer Podcast paid tier",
    aliases: ["Insider", "Battle Pass Insider Channel", "Paid Battle Pass", "Premium Battle Pass"],
  },
  {
    thing: Thing.ConnoisseurChannel,
    base: Rarity.Common,
    note: "Pioneer Podcast top tier",
    members: [[Thing.PioneerPodcastWeaponChest], [Thing.PioneerAssociationSigilSupply]],
    aliases: ["Connoisseur", "Battle Pass Connoisseur Channel"],
  },

  {
    thing: Thing.WeeklySubscription,
    base: Rarity.Rare,
    note: "weekly pass",
    aliases: ["Weekly Pass", "New Voyage Weekly Subscription"],
  },

  // the shop's Lunite top-ups, apart from Lunite itself (currencies.ts)
  { thing: Thing.Lunite60, base: Rarity.Uncommon, note: "$0.99", aliases: ["60 Lunites", "Lunite x60"] },
  { thing: Thing.Lunite300, base: Rarity.Uncommon, note: "$4.99", aliases: ["300 Lunites", "Lunite x300"] },
  { thing: Thing.Lunite980, base: Rarity.Uncommon, note: "$14.99", aliases: ["980 Lunites", "Lunite x980"] },
  { thing: Thing.Lunite1980, base: Rarity.Uncommon, note: "$29.99", aliases: ["1980 Lunites", "Lunite x1980"] },
  { thing: Thing.Lunite3280, base: Rarity.Uncommon, note: "$49.99", aliases: ["3280 Lunites", "Lunite x3280"] },
  { thing: Thing.Lunite6480, base: Rarity.Uncommon, note: "$99.99", aliases: ["6480 Lunites", "Lunite x6480"] },

  // its price only from a game8 search snippet (game8 refuses a fetch)
  {
    thing: Thing.DawnUponThornsSet,
    base: Rarity.Rare,
    aliases: ["Dawn upon Thorns"],
  },
  {
    thing: Thing.AwakeningBundle,
    base: Rarity.Rare,
    note: "pre-order bundle",
    aliases: ["Pre-order Bundle"],
  },
  { thing: Thing.NewVoyageStarterPack, base: Rarity.Rare, note: "starter pack" },
  { thing: Thing.ReturneesRadiantAid, base: Rarity.Rare, note: "returning-player pack" },
  { thing: Thing.TravelersEXPAid, base: Rarity.Rare, note: "weekly EXP pack" },
  { thing: Thing.SagesEXPSupport, base: Rarity.Rare, note: "per-version EXP pack" },

  { thing: Thing.GardenersAid, base: Rarity.Legendary, note: "weekly supply pack" },
  { thing: Thing.BlakeBloomsAid, base: Rarity.Legendary, note: "per-version supply pack" },
  { thing: Thing.SagesSolventAid, base: Rarity.Legendary, note: "Crystal Solvent pack" },
  {
    thing: Thing.TARDEsMonthlyAid,
    base: Rarity.Legendary,
    note: "monthly Tide pack",
    aliases: ["TARD-E Monthly Aid"],
  },
  {
    thing: Thing.ShaftpostYardsMonthlyAid,
    base: Rarity.Legendary,
    note: "monthly Tide pack",
    aliases: ["Shaftpost Monthly Aid"],
  },
  {
    thing: Thing.TruthseekersRadiantCollection,
    base: Rarity.Legendary,
    note: "Astrite and Radiant Tide pack",
    aliases: ["Truthseeker's Radiant Collection I", "Truthseeker's Radiant Collection II",
      "Truthseeker's Radiant Collection III"],
  },
  {
    thing: Thing.TruthseekersForgingCollection,
    base: Rarity.Legendary,
    note: "Astrite and Forging Tide pack",
  },
  {
    thing: Thing.RenegadesDreamcatcherCollection,
    base: Rarity.Legendary,
    note: "Cyberpunk collab Tide pack",
  },
  {
    thing: Thing.RenegadesShadowforgeCollection,
    base: Rarity.Legendary,
    note: "Cyberpunk collab weapon Tide pack",
    aliases: ["Renegade's Shadowforge Collection I", "Renegade's Shadowforge Collection II"],
  },
  { thing: Thing.PioneersSpecialBounty, base: Rarity.Legendary, note: "small packs, I to VII" },

  {
    thing: Thing.JadeSteedsRadiantChest,
    base: Rarity.Legendary,
    note: "Astrite and Radiant Tide pack",
    aliases: ["Jade Steed's Chest", "Jade Steed's Forging Chest"],
  },
  {
    thing: Thing.SpacetrekPrepProtocol,
    base: Rarity.Legendary,
    note: "ascension material pack",
    aliases: ["Space Trek Preparation Protocol"],
  },
  { thing: Thing.AstroCalibrationProtocol, base: Rarity.Legendary, note: "Astrite and Radiant Tide pack" },
  {
    thing: Thing.TruthseekersBattlesongCollection,
    base: Rarity.Legendary,
    note: "weekly boss material pack",
  },
  { thing: Thing.BlakeBloomsDataAid, base: Rarity.Legendary, note: "Echo pack, removed" },
  { thing: Thing.GoldenCoffeeRing, base: Rarity.Legendary },
  {
    thing: Thing.HsinAndMoon,
    base: Rarity.Legendary,
    note: "a chibi Hsin",
  },

  // tied to the real concert tour; its Purrfect Pitch also came free with a ticket code
  {
    thing: Thing.ToTheNewWorldWorldTourConcertPack,
    base: Rarity.Wuwillion,
    note: "with Rover's Purrfect Pitch",
    aliases: ["World Tour Concert Pack", "Concert Pack"],
  },
];
