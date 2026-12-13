import type { Answer } from "../answer.js";
import { Rarity } from "../tiers.js";
import { Version } from "./version-numbers.js";

/** the version updates' English titles */
export enum VersionTitle {
  WhenTheNightKnocks = "When the Night Knocks",
  WeWhoSeeTheStars = "We Who See the Stars",
  LiliesInADyingDream = "Lilies in a Dying Dream",
  AllSilentSoulsCanSing = "All Silent Souls Can Sing",
  FieryArpeggioOfSummerReunion = "Fiery Arpeggio of Summer Reunion",
  LightlyWeTossTheCrown = "Lightly We Toss the Crown",
  UnfadingMelodyOfLife = "Unfading Melody of Life",
  ToTheCitySetInAmber = "To the City Set in Amber",
  ForYouWhoWalkInSnow = "For You Who Walk in Snow",
  TheDreamNotDreamed = "The Dream Not Dreamed",
  LamplightInMirageSwordsResolveInHeart = "Lamplight in Mirage, Sword's Resolve in Heart",
  EmbersOfTheEverbright = "Embers of the Everbright",
  WavesSingAndTheCeruleanBirdCalls = "Waves Sing, and the Cerulean Bird Calls",
  BySunsScourgeByMoonsRevelation = "By Sun's Scourge, By Moon's Revelation",
  ResolutionToIlluminateTheShadows = "Resolution to Illuminate the Shadows",
  PrismsIllusionHeartsIllumination = "Prism's Illusion, Heart's Illumination",
  InTheTurquoiseMoonglow = "In the Turquoise Moonglow",
  ReverbsFromTheEndOfGalaxies = "Reverbs From the End of Galaxies",
  BladeOfPastResoundsLingeringDreamHymns = "Blade of Past Resounds, Lingering Dream Hymns",
  TangledTruthInInvertedTower = "Tangled Truth in Inverted Tower",
  ThawOfEons = "Thaw of Eons",
  ToTheShoresEnd = "To the Shore's End",
  DawnBreaksOnDarkTides = "Dawn Breaks on Dark Tides",
  WakingOfAWorld = "Waking of a World",
}

// each update's English title (gematsu's launch headlines, the 1.x trailers and press); those that are a song or a
// quest too (Waking of a World, Thaw of Eons) are their own answers there as well
const title = (name: VersionTitle, base: Rarity, version: Version): Answer => ({ name, base, tags: [[version]] });

export const VERSIONS: Answer[] = [
  title(VersionTitle.WhenTheNightKnocks, Rarity.Common, Version.V1_4),
  title(VersionTitle.WeWhoSeeTheStars, Rarity.Common, Version.V3_0),
  title(VersionTitle.LiliesInADyingDream, Rarity.Common, Version.V3_8),
  title(VersionTitle.AllSilentSoulsCanSing, Rarity.Common, Version.V2_0),
  title(VersionTitle.FieryArpeggioOfSummerReunion, Rarity.Rare, Version.V2_3),
  title(VersionTitle.LightlyWeTossTheCrown, Rarity.Rare, Version.V2_4),
  title(VersionTitle.UnfadingMelodyOfLife, Rarity.Rare, Version.V2_5),
  title(VersionTitle.ToTheCitySetInAmber, Rarity.Rare, Version.V2_8),
  title(VersionTitle.ForYouWhoWalkInSnow, Rarity.Rare, Version.V3_1),
  title(VersionTitle.TheDreamNotDreamed, Rarity.Rare, Version.V3_4),
  title(VersionTitle.LamplightInMirageSwordsResolveInHeart, Rarity.Rare, Version.V3_6),
  // announced Nov 18 2026 for Dec 22
  title(VersionTitle.EmbersOfTheEverbright, Rarity.Rare, Version.V4_0),
  title(VersionTitle.WavesSingAndTheCeruleanBirdCalls, Rarity.Legendary, Version.V2_1),
  title(VersionTitle.BySunsScourgeByMoonsRevelation, Rarity.Legendary, Version.V2_6),
  title(VersionTitle.ResolutionToIlluminateTheShadows, Rarity.Legendary, Version.V3_2),
  title(VersionTitle.PrismsIllusionHeartsIllumination, Rarity.Legendary, Version.V3_7),
  title(VersionTitle.InTheTurquoiseMoonglow, Rarity.Legendary, Version.V1_2),
  title(VersionTitle.ReverbsFromTheEndOfGalaxies, Rarity.Legendary, Version.V3_3),
  title(VersionTitle.BladeOfPastResoundsLingeringDreamHymns, Rarity.Legendary, Version.V3_5),
  // forgotten between the 2.0 launch and the summer patch, and its dropped articles read like a stilted translation
  title(VersionTitle.TangledTruthInInvertedTower, Rarity.Wuwillion, Version.V2_2),
  // the titles that are an event, a song or a quest too, each of those its own answer elsewhere
  title(VersionTitle.ThawOfEons, Rarity.Common, Version.V1_1),
  title(VersionTitle.ToTheShoresEnd, Rarity.Rare, Version.V1_3),
  title(VersionTitle.DawnBreaksOnDarkTides, Rarity.Rare, Version.V2_7),
  title(VersionTitle.WakingOfAWorld, Rarity.Uncommon, Version.V1_0),
];
