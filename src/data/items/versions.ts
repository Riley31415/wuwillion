import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

// each update's English title (gematsu's launch headlines, the 1.x trailers and press); those that are a song or a
// quest too (Waking of a World, Thaw of Eons) are their own answers there as well
const title = (thing: Thing, base: Rarity): Entry => ({ thing, base });

export const VERSIONS: Entry[] = [
  title(Thing.WhenTheNightKnocks, Rarity.Common),
  title(Thing.WeWhoSeeTheStars, Rarity.Common),
  title(Thing.LiliesInADyingDream, Rarity.Common),
  title(Thing.AllSilentSoulsCanSing, Rarity.Common),
  title(Thing.FieryArpeggioOfSummerReunion, Rarity.Rare),
  title(Thing.LightlyWeTossTheCrown, Rarity.Rare),
  title(Thing.UnfadingMelodyOfLife, Rarity.Rare),
  title(Thing.ToTheCitySetInAmber, Rarity.Rare),
  title(Thing.ForYouWhoWalkInSnow, Rarity.Rare),
  title(Thing.TheDreamNotDreamed, Rarity.Rare),
  title(Thing.LamplightInMirageSwordsResolveInHeart, Rarity.Rare),
  // 4.x's title, announced Nov 18 2026; 4.0's own, for Dec 22
  title(Thing.EmbersOfTheEverbright, Rarity.Rare),
  title(Thing.HomeboundIntoTwilightScarsAndAll, Rarity.Legendary),
  title(Thing.WavesSingAndTheCeruleanBirdCalls, Rarity.Legendary),
  title(Thing.BySunsScourgeByMoonsRevelation, Rarity.Legendary),
  title(Thing.ResolutionToIlluminateTheShadows, Rarity.Legendary),
  title(Thing.PrismsIllusionHeartsIllumination, Rarity.Legendary),
  title(Thing.InTheTurquoiseMoonglow, Rarity.Legendary),
  title(Thing.ReverbsFromTheEndOfGalaxies, Rarity.Legendary),
  title(Thing.BladeOfPastResoundsLingeringDreamHymns, Rarity.Legendary),
  // forgotten between the 2.0 launch and the summer patch, and its dropped articles read like a stilted translation
  title(Thing.TangledTruthInInvertedTower, Rarity.Wuwillion),
  // the titles that are an event, a song or a quest too, each of those its own answer elsewhere
  { thing: Thing.ThawOfEonsVersionTitle, name: "Thaw of Eons", base: Rarity.Common },
  { thing: Thing.ToTheShoresEndVersionTitle, name: "To the Shore's End", base: Rarity.Common },
  title(Thing.DawnBreaksOnDarkTides, Rarity.Rare),
  { thing: Thing.WakingOfAWorldVersionTitle, name: "Waking of a World", base: Rarity.Uncommon },
];
