import { Group } from "../group.js";
import { rarity, things } from "../model.js";
import { Rarity } from "../tiers.js";
import { Version } from "./version.js";

export const Sonata = things(Group.Sonata, {
  // every sonata set (encore.moe's echo list): the launch elements and supports first, the newest last
  CelestialLight: ["Celestial Light", [Version.V1_0]],
  MoltenRift: ["Molten Rift", [Version.V1_0]],
  VoidThunder: ["Void Thunder", [Version.V1_0]],
  SierraGale: ["Sierra Gale", [Version.V1_0]],
  HavocEclipse: ["Havoc Eclipse", [Version.V2_0], "Sun-sinking Eclipse"],
  FreezingFrost: ["Freezing Frost", [Version.V1_0]],
  MoonlitClouds: ["Moonlit Clouds", [Version.V1_0], "Moonlit"],
  RejuvenatingGlow: ["Rejuvenating Glow", [Version.V1_0], "Rejuv"],
  MidnightVeil: ["Midnight Veil", [Version.V2_0]],
  EmpyreanAnthem: ["Empyrean Anthem", [Version.V2_0]],
  EternalRadiance: ["Eternal Radiance", [Version.V2_0]],
  FrostyResolve: ["Frosty Resolve", [Version.V2_0]],
  TidebreakingCourage: ["Tidebreaking Courage", [Version.V2_0]],
  GustsOfWelkin: ["Gusts of Welkin", [Version.V2_0]],
  WindwardPilgrimage: ["Windward Pilgrimage", [Version.V2_4]],
  FlamingClawprint: ["Flaming Clawprint", [Version.V2_4]],
  ...rarity(Rarity.Uncommon, {
    LingeringTunes: ["Lingering Tunes", [Version.V1_0]],
  }),
  ...rarity(Rarity.Rare, {
    CrownOfValor: ["Crown of Valor", [Version.V2_6]],
    LawOfHarmony: ["Law of Harmony", [Version.V2_6]],
    FlamewingsShadow: ["Flamewing's Shadow", [Version.V2_7]],
    ThreadOfSeveredFate: ["Thread of Severed Fate", [Version.V2_8]],
    HaloOfStarryRadiance: ["Halo of Starry Radiance", [Version.V3_0]],
    PactOfNeonlightLeap: ["Pact of Neonlight Leap", [Version.V3_0]],
    RiteOfGildedRevelation: ["Rite of Gilded Revelation", [Version.V3_0]],
    TrailblazingStar: ["Trailblazing Star", [Version.V3_1]],
  }),
  ...rarity(Rarity.Elusive, {
    ChromaticFoam: ["Chromatic Foam", [Version.V3_1]],
    SoundOfTrueName: ["Sound of True Name", [Version.V3_1]],
    WishesOfQuietSnowfall: ["Wishes of Quiet Snowfall", [Version.V3_3]],
    ReelOfSplicedMemories: ["Reel of Spliced Memories", [Version.V3_3]],
    SongOfFeatheredTrace: ["Song of Feathered Trace", [Version.V3_5]],
    HeartOfEvilsPurge: ["Heart of Evil's Purge", [Version.V3_5]],
    LampOfNetherRoad: ["Lamp of Nether Road", [Version.V3_5]],
    HeartOfSwornVigil: ["Heart of Sworn Vigil", [Version.V3_7]],
    FlashOfElectricReflection: ["Flash of Electric Reflection", [Version.V3_7]],
    FlowerOfTingedYearning: ["Flower of Tinged Yearning", [Version.V3_7]],
    ShadowOfShatteredDreams: ["Shadow of Shattered Dreams", [Version.V3_4]],
    // 4.0's two, as announced
    ThornsOfAmbition: ["Thorns of Ambition", [Version.V4_0]],
    VowForTomorrow: ["Vow for Tomorrow", [Version.V4_0]],
  }),
  ...rarity(Rarity.Wuwillion, {
    // the 3-piece set every player saw on the Nightmare echoes and no one built
    DreamOfTheLost: ["Dream of the Lost", [Version.V2_5]],
  }),
});
