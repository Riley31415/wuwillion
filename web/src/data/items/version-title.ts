import { Group } from "../group.js";
import { rarity, things } from "../model.js";
import { Rarity } from "../tiers.js";
import { Version } from "./version.js";

// each update's English title (gematsu's launch headlines, the 1.x trailers and press); those that are a song or a
// quest too (Waking of a World, Thaw of Eons) are their own answers there as well
export const VersionTitle = things(Group.VersionTitle, {
  WhenTheNightKnocks: ["When the Night Knocks", [Version.V1_4]],
  WeWhoSeeTheStars: ["We Who See the Stars", [Version.V3_0]],
  LiliesInADyingDream: ["Lilies in a Dying Dream", [Version.V3_8]],
  AllSilentSoulsCanSing: ["All Silent Souls Can Sing", [Version.V2_0]],
  // the titles that are an event, a song or a quest too, each of those its own answer elsewhere
  ThawOfEonsVersionTitle: ["Thaw of Eons", [Version.V1_1]],
  ToTheShoresEndVersionTitle: ["To the Shore's End", [Version.V1_3]],
  ...rarity(Rarity.Uncommon, {
    WakingOfAWorldVersionTitle: ["Waking of a World", [Version.V1_0]],
  }),
  ...rarity(Rarity.Rare, {
    FieryArpeggioOfSummerReunion: ["Fiery Arpeggio of Summer Reunion", [Version.V2_3]],
    LightlyWeTossTheCrown: ["Lightly We Toss the Crown", [Version.V2_4]],
    UnfadingMelodyOfLife: ["Unfading Melody of Life", [Version.V2_5]],
    ToTheCitySetInAmber: ["To the City Set in Amber", [Version.V2_8], "City of Amber", "City in Amber"],
    ForYouWhoWalkInSnow: ["For You Who Walk in Snow", [Version.V3_1]],
    TheDreamNotDreamed: ["The Dream Not Dreamed", [Version.V3_4]],
    LamplightInMirageSwordsResolveInHeart: ["Lamplight in Mirage, Sword's Resolve in Heart", [Version.V3_6]],
    HomeboundIntoTwilightScarsAndAll: ["Homebound, Into Twilight, Scars and All", [Version.V4_0]],
    BySunsScourgeByMoonsRevelation: ["By Sun's Scourge, By Moon's Revelation", [Version.V2_6]],
    PrismsIllusionHeartsIllumination: ["Prism's Illusion, Heart's Illumination", [Version.V3_7]],
    WavesSingAndTheCeruleanBirdCalls: ["Waves Sing, and the Cerulean Bird Calls", [Version.V2_1]],
    InTheTurquoiseMoonglow: ["In the Turquoise Moonglow", [Version.V1_2]],
    // 4.x's title, announced Nov 18 2026; 4.0's own, for Dec 22
    EmbersOfTheEverbright: ["Embers of the Everbright", [Version.V4_0], { note: "all of 4.x's title" }],
    DawnBreaksOnDarkTides: ["Dawn Breaks on Dark Tides", [Version.V2_7]],
  }),
  ...rarity(Rarity.Elusive, {
    ResolutionToIlluminateTheShadows: ["Resolution to Illuminate the Shadows", [Version.V3_2]],
    ReverbsFromTheEndOfGalaxies: ["Reverbs From the End of Galaxies", [Version.V3_3]],
    BladeOfPastResoundsLingeringDreamHymns: ["Blade of Past Resounds, Lingering Dream Hymns", [Version.V3_5]],
  }),
  ...rarity(Rarity.Wuwillion, {
    // forgotten between the 2.0 launch and the summer patch, and its dropped articles read like a stilted translation
    TangledTruthInInvertedTower: ["Tangled Truth in Inverted Tower", [Version.V2_2]],
  }),
});
