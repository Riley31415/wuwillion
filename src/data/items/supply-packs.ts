import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

// the boxes opened from the backpack (the wiki's Supply Pack and Random Echo Item lists, the 3.8 iteminfo), a
// series one box with its parts as aliases; store bundles are purchases, the open world's chests collectables
export const SUPPLY_PACKS: Entry[] = [
  // echo boxes (the Random Echo Item type): Morphable gives a random echo, Molded and Malleable one you pick
  {
    thing: Thing.MorphableEcho, base: Rarity.Common, note: "a random collected Echo, of a class or Sonata where named",
    aliases: [
      "Morphable Echo - Freezing Frost", "Morphable Echo - Molten Rift", "Morphable Echo - Void Thunder",
      "Morphable Echo - Sierra Gale", "Morphable Echo - Celestial Light", "Morphable Echo - Havoc Eclipse",
      "Morphable Echo - Rejuvenating Glow", "Morphable Echo - Moonlit Clouds", "Morphable Echo - Lingering Tunes",
      "Morphable Overlord Class Echo", "Morphable Elite Class Echo", "Morphable Common Class Echo",
      "Morphable Echo - Frosty Resolve", "Morphable Echo - Eternal Radiance", "Morphable Echo - Midnight Veil",
      "Morphable Echo - Empyrean Anthem", "Morphable Echo - Tidebreaking Courage", "Morphable Echo - Gusts of Welkin",
      "Morphable Echo - Windward Pilgrimage", "Morphable Echo - Flaming Clawprint",
      "Morphable Echo - Rite of Gilded Revelation", "Morphable Echo - Halo of Starry Radiance",
      "Morphable Echo - Pact of Neonlight Leap", "Morphable Echo - Dream of the Lost",
      "Morphable Echo - Crown of Valor", "Morphable Echo - Law of Harmony", "Morphable Echo - Flamewing's Shadow",
      "Morphable Echo - Thread of Severed Fate", "Morphable Echo - Trailblazing Star",
      "Morphable Echo - Chromatic Foam", "Morphable Echo - Sound of True Name", "Morphable Wishes of Quiet Snowfall",
      "Morphable Reel of Spliced Memories", "Morphable Song of Feathered Trace", "Morphable Heart of Evil's Purge",
      "Morphable Lamp of Nether Road", "Morphable Echo - Heart of Sworn Vigil",
      "Morphable Echo - Flash of Electric Reflection", "Morphable Echo - Flower of Tinged Yearning",
    ],
  },
  {
    thing: Thing.MalleableEliteClassEcho, base: Rarity.Rare,
    note: "pick an Elite Class Echo, its main stat its Sonata's",
    aliases: [
      "Malleable Elite Class Echo I", "Malleable Elite Class Echo II", "Malleable Elite Class Echo III",
      "Malleable Elite Class Echo IV", "Malleable Elite Class Echo - Ragunna", "Malleable Elite Class Echo V",
      "Malleable Elite Class Echo VI",
    ],
  },
  {
    thing: Thing.MoldedEcho, base: Rarity.Legendary, note: "pick an Echo, every one with the same main stat",
    aliases: [
      "Molded Elite Class Echo I", "Molded Elite Class Echo II", "Molded Echo - Crimson Curtain Call I",
      "Molded Echo - Crimson Curtain Call II", "Molded Echo - Lingering Tunes", "Molded Echo - Rejuvenating Glow",
      "Molded Echo - Moonlit Clouds",
    ],
  },
  {
    thing: Thing.UnbornEchoes, base: Rarity.Legendary, note: "a random Echo from the Tacet Field picked",
    aliases: [
      "Unborn Echoes I",
    ],
  },
  // material boxes, each a pick of one material
  {
    thing: Thing.ForgerySupply, base: Rarity.Rare, note: "weapon and skill materials, from events",
    aliases: [
      "Forgery Basic Supply", "Forgery Medium Supply", "Forgery Advanced Supply", "Forgery Premium Supply",
      "Forgery Basic Supply II", "Forgery Medium Supply II", "Forgery Advanced Supply II", "Forgery Premium Supply II",
      "Forgery Basic Supply - Lahai-Roi", "Forgery Medium Supply - Lahai-Roi", "Forgery Advanced Supply - Lahai-Roi",
      "Forgery Premium Supply - Lahai-Roi",
    ],
  },
  {
    thing: Thing.EnclosureTank, base: Rarity.Rare, note: "weapon and skill materials, from events",
    aliases: [
      "Medium Enclosure Tank", "Advanced Enclosure Tank", "Premium Enclosure Tank", "Basic Enclosure Tank",
      "Basic Enclosure Tank II", "Medium Enclosure Tank II", "Advanced Enclosure Tank II", "Premium Enclosure Tank II",
      "Basic Enclosure Tank - Lahai-Roi", "Medium Enclosure Tank - Lahai-Roi", "Advanced Enclosure Tank - Lahai-Roi",
      "Premium Enclosure Tank - Lahai-Roi", "Basic Enclosure Tank - Land of Xuanfang",
      "Medium Enclosure Tank - Land of Xuanfang", "Advanced Enclosure Tank - Land of Xuanfang",
      "Premium Enclosure Tank - Land of Xuanfang", "Basic Enclosure Tank III", "Medium Enclosure Tank III",
      "Advanced Enclosure Tank III", "Premium Enclosure Tank III",
    ],
  },
  {
    thing: Thing.GleanersAscensionSupply, base: Rarity.Legendary, note: "Resonator Ascension materials",
    aliases: [
      "Gleaner's Ascension Supply", "Gleaner's Ascension Supply II", "Gleaner's Ascension Supply III",
      "Gleaner's Ascension Supply IV", "Gleaner's Ascension Supply V", "Gleaner's Ascension Supply VI",
    ],
  },
  {
    thing: Thing.WeeklyChallengeSupplyPack, base: Rarity.Rare, note: "Weekly Challenge skill materials",
    aliases: [
      "Weekly Challenge Supply Pack", "Weekly Challenge Supply Pack II", "Weekly Challenge Supply Pack III",
      "Weekly Challenge Supply Pack IV", "Weekly Challenge New Voyage Supply Pack", "Weekly Challenge Supply Pack V",
      "Weekly Challenge Supply Pack VI",
    ],
  },
  {
    thing: Thing.LvSupplyPack, name: "Lv. Supply Pack", base: Rarity.Rare, note: "Union Level rewards",
    aliases: [
      "Lv.10 Supply Pack", "Lv.20 Supply Pack", "Lv.30 Supply Pack", "Lv.40 Supply Pack", "Lv.50 Supply Pack",
      "Lv.60 Supply Pack", "Lv.65 Supply Pack", "Lv.70 Supply Pack", "Lv.75 Supply Pack", "Lv.80 Supply Pack",
    ],
  },
  // the Pioneer Podcast's
  {
    thing: Thing.PioneerAssociationSupply, base: Rarity.Rare, note: "Podcast level rewards",
    aliases: [
      "Pioneer Association Basic Supply", "Pioneer Association Medium Supply", "Pioneer Association Advanced Supply",
      "Pioneer Association Premium Supply", "Pioneer Association Medium Supply II",
      "Pioneer Association Advanced Supply II", "Pioneer Association Premium Supply II", "Battle Pass Supply",
      "Battle Pass Basic Supply", "Battle Pass Medium Supply", "Battle Pass Advanced Supply",
      "Battle Pass Premium Supply",
    ],
  },
  {
    thing: Thing.PodcastSupplyPack, base: Rarity.Legendary, note: "Podcast level rewards",
    aliases: [
      "Podcast Basic Supply Pack", "Podcast Medium Supply Pack", "Podcast Advanced Supply Pack",
      "Podcast Premium Supply Pack", "Podcast New Voyage Supply Pack", "Battle Pass Basic Supply Pack",
      "Battle Pass Medium Supply Pack", "Battle Pass Advanced Supply Pack", "Battle Pass Premium Supply Pack",
      "Battle Pass New Voyage Supply Pack",
    ],
  },
  {
    thing: Thing.PioneerPodcastSupplyPack, base: Rarity.Legendary, note: "a Golden Eternal weapon or Premium Tuners",
    aliases: [
      "Pioneer Podcast Supply Pack II", "Battle Pass Supply Pack", "Battle Pass Supply Pack II",
    ],
  },
  {
    thing: Thing.PioneerPodcastSyntonizationChest, base: Rarity.Legendary, note: "its weapons' Syntonization materials",
    aliases: ["Battle Pass Syntonization Chest"],
  },
  {
    thing: Thing.PioneerAssociationSigilSupply, base: Rarity.Legendary, note: "the Podcast's Sigil",
    aliases: ["Battle Pass Sigil Supply", "Battle Pass Sigil"],
  },
  // weapon chests, each owning the weapons it offers
  {
    thing: Thing.PioneerPodcastWeaponChest, base: Rarity.Uncommon,
    members: [
      [Thing.Autumntrace], [Thing.Augment], [Thing.Stonard], [Thing.Lumingloss], [Thing.Thunderbolt],
      [Thing.AureateZenith], [Thing.FeatherEdge], [Thing.SolarFlame], [Thing.AetherStrike], [Thing.RadiantDawn],
    ],
    aliases: ["Battle Pass Weapon Chest", "BP Weapon Chest"],
  },
  {
    thing: Thing.FiveStarWeaponSupplyChest, base: Rarity.Common, note: "a 5★ standard weapon at Union Level 45",
    members: [
      [Thing.LustrousRazor], [Thing.EmeraldOfGenesis], [Thing.StaticMist], [Thing.AbyssSurges], [Thing.CosmicRipples],
    ],
    aliases: [
      "5-Star Weapon Supply Chest - Synth Armament", "5-Star Weapon Supply Chest - New Voyage",
      "5★ Weapon Supply Chest",
    ],
  },
  {
    thing: Thing.OriginiteWeaponSupplyChest, base: Rarity.Rare, note: "Shilang's shop in Tiger's Maw",
    members: [
      [Thing.OriginiteTypeI], [Thing.OriginiteTypeII], [Thing.OriginiteTypeIII], [Thing.OriginiteTypeIV],
      [Thing.OriginiteTypeV],
    ],
  },
  {
    thing: Thing.RangersSeriesWeaponSupplyChest, base: Rarity.Legendary,
    members: [
      [Thing.DauntlessEvernight], [Thing.CommandoOfConviction], [Thing.UndyingFlame], [Thing.AmityAccord],
      [Thing.JinzhouKeeper],
    ],
  },
  {
    thing: Thing.DeepSkyBlazarWeaponChest, base: Rarity.Legendary, note: "from events",
    members: [
      [Thing.WaningRedshift], [Thing.CelestialSpiral], [Thing.RelativisticJet], [Thing.FusionAccretion],
      [Thing.EndlessCollapse],
    ],
  },
  {
    thing: Thing.PoetryAndPaeanWeaponChest, base: Rarity.Legendary,
    members: [
      [Thing.MeditationsOnMercy], [Thing.FablesOfWisdom], [Thing.RomanceInFarewell], [Thing.LegendOfDrunkenHero],
      [Thing.WaltzInMasquerade],
    ],
  },
  {
    thing: Thing.RustyIronCase, base: Rarity.Wuwillion, note: "found in Riccioli shipwrecks",
  },
];
