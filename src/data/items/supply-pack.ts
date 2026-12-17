import { Group } from "../group.js";
import { rarity, things } from "../model.js";
import { Rarity } from "../tiers.js";
import { Bundle } from "./bundle.js";
import { Currency } from "./currency.js";
import { Event } from "./event.js";
import { Version } from "./version.js";

// the boxes opened from the backpack (the wiki's Supply Pack and Random Echo Item lists, the 3.8 iteminfo), a
// series one box with its parts as aliases; store bundles are purchases, the open world's chests collectables
export const SupplyPack = things(Group.SupplyPack, {
  // echo boxes (the Random Echo Item type): Morphable gives a random echo, Molded and Malleable one you pick
  MorphableEcho: ["Morphable Echo", [Event.TacetField, Bundle.PioneerPodcast, Version.V1_0, Version.V2_0],
    "Morphable Echo - Freezing Frost", "Morphable Echo - Molten Rift", "Morphable Echo - Void Thunder",
    "Morphable Echo - Sierra Gale", "Morphable Echo - Celestial Light", "Morphable Echo - Havoc Eclipse",
    "Morphable Echo - Rejuvenating Glow", "Morphable Echo - Moonlit Clouds", "Morphable Echo - Lingering Tunes",
    "Morphable Overlord Class Echo", "Morphable Elite Class Echo", "Morphable Common Class Echo",
    "Morphable Echo - Frosty Resolve", "Morphable Echo - Eternal Radiance", "Morphable Echo - Midnight Veil",
    "Morphable Echo - Empyrean Anthem", "Morphable Echo - Tidebreaking Courage", "Morphable Echo - Gusts of Welkin",
    "Morphable Echo - Windward Pilgrimage", "Morphable Echo - Flaming Clawprint",
    "Morphable Echo - Rite of Gilded Revelation", "Morphable Echo - Halo of Starry Radiance",
    "Morphable Echo - Pact of Neonlight Leap", "Morphable Echo - Dream of the Lost", "Morphable Echo - Crown of Valor",
    "Morphable Echo - Law of Harmony", "Morphable Echo - Flamewing's Shadow", "Morphable Echo - Thread of Severed Fate",
    "Morphable Echo - Trailblazing Star", "Morphable Echo - Chromatic Foam", "Morphable Echo - Sound of True Name",
    "Morphable Wishes of Quiet Snowfall", "Morphable Reel of Spliced Memories", "Morphable Song of Feathered Trace",
    "Morphable Heart of Evil's Purge", "Morphable Lamp of Nether Road", "Morphable Echo - Heart of Sworn Vigil",
    "Morphable Echo - Flash of Electric Reflection", "Morphable Echo - Flower of Tinged Yearning",
    { note: "a random collected Echo, of a class or Sonata where named" }],
  FiveStarWeaponSupplyChest: ["5-star Weapon Supply Chest", [Event.AwakeningJourney, Version.V1_0],
    "5-Star Weapon Supply Chest - Synth Armament", "5-Star Weapon Supply Chest - New Voyage", "5★ Weapon Supply Chest",
    { note: "a 5★ standard weapon at Union Level 45" }],
  ...rarity(Rarity.Uncommon, {
    // weapon chests, each owning the weapons it offers
    PioneerPodcastWeaponChest: ["Pioneer Podcast Weapon Chest", [Bundle.ConnoisseurChannel, Version.V1_0],
      "Battle Pass Weapon Chest", "BP Weapon Chest"],
  }),
  ...rarity(Rarity.Rare, {
    MalleableEliteClassEcho: ["Malleable Elite Class Echo", [Currency.AbyssalCoral, Version.V1_0, Version.V2_0],
      "Malleable Elite Class Echo I", "Malleable Elite Class Echo II", "Malleable Elite Class Echo III",
      "Malleable Elite Class Echo IV", "Malleable Elite Class Echo - Ragunna", "Malleable Elite Class Echo V",
      "Malleable Elite Class Echo VI", { note: "pick an Elite Class Echo, its main stat its Sonata's" }],
    // material boxes, each a pick of one material
    ForgerySupply: ["Forgery Supply", [Currency.IllusiveCoral, Version.V1_3, Version.V3_0, Version.V3_4],
      "Forgery Basic Supply", "Forgery Medium Supply", "Forgery Advanced Supply", "Forgery Premium Supply",
      "Forgery Basic Supply II", "Forgery Medium Supply II", "Forgery Advanced Supply II", "Forgery Premium Supply II",
      "Forgery Basic Supply - Lahai-Roi", "Forgery Medium Supply - Lahai-Roi", "Forgery Advanced Supply - Lahai-Roi",
      "Forgery Premium Supply - Lahai-Roi", { note: "weapon and skill materials, from events" }],
    EnclosureTank: ["Enclosure Tank", [Version.V1_3, Version.V3_5], "Medium Enclosure Tank", "Advanced Enclosure Tank",
      "Premium Enclosure Tank", "Basic Enclosure Tank", "Basic Enclosure Tank II", "Medium Enclosure Tank II",
      "Advanced Enclosure Tank II", "Premium Enclosure Tank II", "Basic Enclosure Tank - Lahai-Roi",
      "Medium Enclosure Tank - Lahai-Roi", "Advanced Enclosure Tank - Lahai-Roi", "Premium Enclosure Tank - Lahai-Roi",
      "Basic Enclosure Tank - Land of Xuanfang", "Medium Enclosure Tank - Land of Xuanfang",
      "Advanced Enclosure Tank - Land of Xuanfang", "Premium Enclosure Tank - Land of Xuanfang",
      "Basic Enclosure Tank III", "Medium Enclosure Tank III", "Advanced Enclosure Tank III",
      "Premium Enclosure Tank III", { note: "weapon and skill materials, from events" }],
    WeeklyChallengeSupplyPack: ["Weekly Challenge Supply Pack", [Event.WeeklyChallenge, Currency.IllusiveCoral,
      Version.V2_3, Version.V3_4, Version.V3_7], "Weekly Challenge Supply Pack", "Weekly Challenge Supply Pack II",
      "Weekly Challenge Supply Pack III", "Weekly Challenge Supply Pack IV", "Weekly Challenge New Voyage Supply Pack",
      "Weekly Challenge Supply Pack V", "Weekly Challenge Supply Pack VI",
      { note: "Weekly Challenge skill materials" }],
    LvSupplyPack: ["Lv. Supply Pack", [Version.V1_0], "Lv.10 Supply Pack", "Lv.20 Supply Pack", "Lv.30 Supply Pack",
      "Lv.40 Supply Pack", "Lv.50 Supply Pack", "Lv.60 Supply Pack", "Lv.65 Supply Pack", "Lv.70 Supply Pack",
      "Lv.75 Supply Pack", "Lv.80 Supply Pack", { note: "Union Level rewards" }],
    // its level rewards' boxes
    // the Pioneer Podcast's
    PioneerAssociationSupply: ["Pioneer Association Supply", [Bundle.PioneerPodcast, Version.V1_0],
      "Pioneer Association Basic Supply", "Pioneer Association Medium Supply", "Pioneer Association Advanced Supply",
      "Pioneer Association Premium Supply", "Pioneer Association Medium Supply II",
      "Pioneer Association Advanced Supply II", "Pioneer Association Premium Supply II", "Battle Pass Supply",
      "Battle Pass Basic Supply", "Battle Pass Medium Supply", "Battle Pass Advanced Supply",
      "Battle Pass Premium Supply", { note: "Podcast level rewards" }],
    OriginiteWeaponSupplyChest: ["Originite Weapon Supply Chest", [Version.V1_0],
      { note: "Shilang's shop in Tiger's Maw" }],
  }),
  ...rarity(Rarity.Elusive, {
    MoldedEcho: ["Molded Echo", [Version.V1_3, Version.V2_0], "Molded Elite Class Echo I", "Molded Elite Class Echo II",
      "Molded Echo - Crimson Curtain Call I", "Molded Echo - Crimson Curtain Call II", "Molded Echo - Lingering Tunes",
      "Molded Echo - Rejuvenating Glow", "Molded Echo - Moonlit Clouds",
      { note: "pick an Echo, every one with the same main stat" }],
    UnbornEchoes: ["Unborn Echoes", [Version.V2_1], "Unborn Echoes I",
      { note: "a random Echo from the Tacet Field picked" }],
    GleanersAscensionSupply: ["Gleaner's Ascension Supply", [Version.V3_0, Version.V3_5], "Gleaner's Ascension Supply",
      "Gleaner's Ascension Supply II", "Gleaner's Ascension Supply III", "Gleaner's Ascension Supply IV",
      "Gleaner's Ascension Supply V", "Gleaner's Ascension Supply VI", { note: "Resonator Ascension materials" }],
    PodcastSupplyPack: ["Podcast Supply Pack", [Bundle.PioneerPodcast, Version.V2_3],
      "Podcast Basic Supply Pack", "Podcast Medium Supply Pack", "Podcast Advanced Supply Pack",
      "Podcast Premium Supply Pack", "Podcast New Voyage Supply Pack", "Battle Pass Basic Supply Pack",
      "Battle Pass Medium Supply Pack", "Battle Pass Advanced Supply Pack", "Battle Pass Premium Supply Pack",
      "Battle Pass New Voyage Supply Pack", { note: "Podcast level rewards" }],
    PioneerPodcastSupplyPack: ["Pioneer Podcast Supply Pack", [Bundle.PioneerPodcast, Version.V2_3],
      "Pioneer Podcast Supply Pack II", "Battle Pass Supply Pack", "Battle Pass Supply Pack II",
      { note: "a Golden Eternal weapon or Premium Tuners" }],
    PioneerPodcastSyntonizationChest: ["Pioneer Podcast Syntonization Chest", [Bundle.PioneerPodcast,
      Version.V2_6], "Battle Pass Syntonization Chest", { note: "its weapons' Syntonization materials" }],
    PioneerAssociationSigilSupply: ["Pioneer Association Sigil Supply", [Bundle.ConnoisseurChannel,
      Version.V1_0], "Battle Pass Sigil Supply", "Battle Pass Sigil", { note: "the Podcast's Sigil" }],
    RangersSeriesWeaponSupplyChest: ["Rangers' Series Weapon Supply Chest", [Version.V1_0]],
    DeepSkyBlazarWeaponChest: ["Deep Sky Blazar Weapon Chest", [Version.V1_0], { note: "from events" }],
    PoetryAndPaeanWeaponChest: ["Poetry and Paean Weapon Chest", [Version.V2_0]],
  }),
  ...rarity(Rarity.Wuwillion, {
    RustyIronCase: ["Rusty Iron Case", [Currency.AbyssalCoral, Version.V2_1], { note: "found in Riccioli shipwrecks" }],
  }),
});
