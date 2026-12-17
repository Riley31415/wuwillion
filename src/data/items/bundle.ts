import { Group } from "../group.js";
import { rarity, things } from "../model.js";
import { Rarity } from "../tiers.js";
import { Currency } from "./currency.js";
import { Version } from "./version.js";

// the shop's passes, packs and top-ups, through 3.8: names as encore.moe's item list has them, prices from the PS
// Store and top-up guides (ldshop, slyraf, donatov); those sold for real money name Real Money, the rest Lunite
export const Bundle = things(Group.Bundle, {
  LuniteSubscription: ["Lunite Subscription", [[Currency.RealMoney, undefined, "$4.99"], Version.V1_0], "Monthly Pass",
    "Monthly Card",
    "Lunite Sub", { note: "monthly pass" }],
  PioneerPodcast: ["Pioneer Podcast", [Currency.RealMoney, Version.V1_0], "Battle Pass", "BP", "Podcast",
    { note: "battle pass" }],
  InsiderChannel: ["Insider Channel", [[Currency.RealMoney, undefined, "$9.99"], Version.V1_0], "Insider",
    "Battle Pass Insider Channel",
    "Paid Battle Pass", "Premium Battle Pass", { note: "Pioneer Podcast paid tier" }],
  ConnoisseurChannel: ["Connoisseur Channel", [[Currency.RealMoney, undefined, "$19.99"], Version.V1_0], "Connoisseur",
    "Battle Pass Connoisseur Channel", { note: "Pioneer Podcast top tier" }],
  ...rarity(Rarity.Uncommon, {
    // the shop's Lunite top-ups: Lunite itself is not sold, only these
    Lunite60: ["60 Lunite", [[Currency.RealMoney, undefined, "$0.99"]], "Lunite", "60 Lunites", "Lunite x60"],
    Lunite300: ["300 Lunite", [[Currency.RealMoney, undefined, "$4.99"]], "Lunite", "300 Lunites", "Lunite x300"],
    Lunite980: ["980 Lunite", [[Currency.RealMoney, undefined, "$14.99"]], "Lunite", "980 Lunites", "Lunite x980"],
    Lunite1980: ["1980 Lunite", [[Currency.RealMoney, undefined, "$29.99"]], "Lunite", "1980 Lunites", "Lunite x1980"],
    Lunite3280: ["3280 Lunite", [[Currency.RealMoney, undefined, "$49.99"]], "Lunite", "3280 Lunites", "Lunite x3280"],
    Lunite6480: ["6480 Lunite", [[Currency.RealMoney, undefined, "$99.99"]], "Lunite", "6480 Lunites", "Lunite x6480"],
  }),
  ...rarity(Rarity.Rare, {
    WeeklySubscription: ["Weekly Subscription", [Currency.RealMoney, Version.V3_1], "Weekly Pass",
      "New Voyage Weekly Subscription", { note: "weekly pass" }],
    // its price only from a game8 search snippet (game8 refuses a fetch)
    DawnUponThornsSet: ["\"Dawn upon Thorns\" Set", [Currency.RealMoney, Version.V2_4], "Dawn upon Thorns"],
    AwakeningBundle: ["Awakening Bundle", [[Currency.RealMoney, undefined, "$9.99"], Version.V1_4], "Pre-order Bundle",
      { note: "pre-order bundle" }],
    NewVoyageStarterPack: ["New Voyage Starter Pack", [Currency.RealMoney, Version.V3_5], { note: "starter pack" }],
    ReturneesRadiantAid: ["Returnee's Radiant Aid", [Currency.RealMoney, Version.V2_3],
      { note: "returning-player pack" }],
    TravelersEXPAid: ["Traveler's EXP Aid", [Currency.Lunite, Version.V1_0], { note: "weekly EXP pack" }],
    SagesEXPSupport: ["Sage's EXP Support", [Currency.Lunite, Version.V1_0], { note: "per-version EXP pack" }],
  }),
  ...rarity(Rarity.Elusive, {
    GardenersAid: ["Gardener's Aid", [Currency.Lunite, Version.V1_0], { note: "weekly supply pack" }],
    BlakeBloomsAid: ["Blake Bloom's Aid", [Currency.Lunite, Version.V1_0], { note: "per-version supply pack" }],
    SagesSolventAid: ["Sage's Solvent Aid", [[Currency.RealMoney, undefined, "$4.99"], Version.V2_0],
      { note: "Crystal Solvent pack" }],
    TARDEsMonthlyAid: ["TARD-E's Monthly Aid", [[Currency.RealMoney, undefined, "$19.99"], Version.V3_0],
      "TARD-E Monthly Aid",
      { note: "monthly Tide pack" }],
    ShaftpostYardsMonthlyAid: ["Shaftpost Yard's Monthly Aid", [[Currency.RealMoney, undefined, "$20.99"],
      Version.V3_5],
      "Shaftpost Monthly Aid", { note: "monthly Tide pack" }],
    TruthseekersRadiantCollectionI: ["Truthseeker's Radiant Collection I", [[Currency.RealMoney, undefined, "$9.99"],
      Version.V3_0], "Truthseeker's Radiant Collection", { note: "Astrite and Radiant Tide pack" }],
    TruthseekersRadiantCollectionII: ["Truthseeker's Radiant Collection II", [[Currency.RealMoney, undefined,
      "$29.99"], Version.V3_0], "Truthseeker's Radiant Collection", { note: "Astrite and Radiant Tide pack" }],
    TruthseekersForgingCollection: ["Truthseeker's Forging Collection", [[Currency.RealMoney, undefined, "$9.99"],
      Version.V3_0],
      { note: "Astrite and Forging Tide pack" }],
    RenegadesDreamcatcherCollection: ["Renegade's Dreamcatcher Collection", [[Currency.RealMoney, undefined, "$14.99"],
      Version.V3_4],
      { note: "Cyberpunk collab Tide pack" }],
    RenegadesShadowforgeCollection: ["Renegade's Shadowforge Collection", [Currency.RealMoney, Version.V3_4],
      "Renegade's Shadowforge Collection I", "Renegade's Shadowforge Collection II",
      { note: "Cyberpunk collab weapon Tide pack" }],
    PioneersSpecialBounty: ["Pioneer's Special Bounty", [[Currency.RealMoney, undefined, "$0.99 each"], Version.V2_0],
      { note: "small packs, I to VII" }],
    JadeSteedsRadiantChest: ["Jade Steed's Radiant Chest", [[Currency.RealMoney, undefined, "$9.99"], Version.V3_5],
      "Jade Steed's Chest",
      "Jade Steed's Forging Chest", { note: "Astrite and Radiant Tide pack" }],
    SpacetrekPrepProtocol: ["Spacetrek Prep Protocol", [[Currency.RealMoney, undefined, "$19.99"], Version.V3_0],
      "Space Trek Preparation Protocol", { note: "ascension material pack" }],
    AstroCalibrationProtocol: ["Astro-Calibration Protocol", [[Currency.RealMoney, undefined, "$39.99"], Version.V3_0],
      { note: "Astrite and Radiant Tide pack" }],
    TruthseekersBattlesongCollection: ["Truthseeker's Battlesong Collection", [[Currency.RealMoney, undefined,
      "$19.99"], Version.V3_0],
      { note: "weekly boss material pack" }],
    BlakeBloomsDataAid: ["Blake Bloom's Data Aid", [[Currency.Lunite, undefined, "750 Lunite"], Version.V1_0],
      { note: "Echo pack, removed" }],
    GoldenCoffeeRing: ["Golden Coffee Ring", [Currency.RealMoney, Version.V3_3]],
    HsinAndMoon: ["Hsin and Moon", [[Currency.RealMoney, undefined, "$9.99"], Version.V3_7], { note: "a chibi Hsin" }],
  }),
  ...rarity(Rarity.Wuwillion, {
    // tied to the real concert tour; its Purrfect Pitch also came free with a ticket code
    ToTheNewWorldWorldTourConcertPack: ["To the New World - World Tour Concert Pack", [[Currency.RealMoney, undefined,
      "$14.99"],
      Version.V3_5], "World Tour Concert Pack", "Concert Pack", { note: "with Rover's Purrfect Pitch" }],
  }),
});
