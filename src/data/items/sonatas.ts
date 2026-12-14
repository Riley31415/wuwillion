import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

export const SONATAS: Entry[] = [
  // every sonata set (encore.moe's echo list): the launch elements and supports first, the newest last
  { thing: Thing.CelestialLight, base: Rarity.Common },
  { thing: Thing.MoltenRift, base: Rarity.Common },
  { thing: Thing.VoidThunder, base: Rarity.Common },
  { thing: Thing.SierraGale, base: Rarity.Common },
  { thing: Thing.HavocEclipse, base: Rarity.Common, aliases: ["Sun-sinking Eclipse"] },
  { thing: Thing.FreezingFrost, base: Rarity.Common },
  { thing: Thing.MoonlitClouds, base: Rarity.Common, aliases: ["Moonlit"] },
  { thing: Thing.LingeringTunes, base: Rarity.Uncommon },
  { thing: Thing.RejuvenatingGlow, base: Rarity.Common, aliases: ["Rejuv"] },

  { thing: Thing.MidnightVeil, base: Rarity.Common },
  { thing: Thing.EmpyreanAnthem, base: Rarity.Common },
  { thing: Thing.EternalRadiance, base: Rarity.Common },
  { thing: Thing.FrostyResolve, base: Rarity.Common },
  { thing: Thing.TidebreakingCourage, base: Rarity.Common },
  { thing: Thing.GustsOfWelkin, base: Rarity.Common },
  { thing: Thing.WindwardPilgrimage, base: Rarity.Common },
  { thing: Thing.FlamingClawprint, base: Rarity.Common },

  { thing: Thing.CrownOfValor, base: Rarity.Rare },
  { thing: Thing.LawOfHarmony, base: Rarity.Rare },
  { thing: Thing.FlamewingsShadow, base: Rarity.Rare },
  { thing: Thing.ThreadOfSeveredFate, base: Rarity.Rare },
  { thing: Thing.HaloOfStarryRadiance, base: Rarity.Rare },
  { thing: Thing.PactOfNeonlightLeap, base: Rarity.Rare },
  { thing: Thing.RiteOfGildedRevelation, base: Rarity.Rare },
  { thing: Thing.TrailblazingStar, base: Rarity.Rare },

  { thing: Thing.ChromaticFoam, base: Rarity.Legendary },
  { thing: Thing.SoundOfTrueName, base: Rarity.Legendary },
  { thing: Thing.WishesOfQuietSnowfall, base: Rarity.Legendary },
  { thing: Thing.ReelOfSplicedMemories, base: Rarity.Legendary },
  { thing: Thing.SongOfFeatheredTrace, base: Rarity.Legendary },
  { thing: Thing.HeartOfEvilsPurge, base: Rarity.Legendary },
  { thing: Thing.LampOfNetherRoad, base: Rarity.Legendary },

  { thing: Thing.HeartOfSwornVigil, base: Rarity.Legendary },
  { thing: Thing.FlashOfElectricReflection, base: Rarity.Legendary },
  { thing: Thing.FlowerOfTingedYearning, base: Rarity.Legendary },
  { thing: Thing.ShadowOfShatteredDreams, base: Rarity.Legendary },
  // 4.0's two, as announced
  { thing: Thing.ThornsOfAmbition, base: Rarity.Legendary },
  { thing: Thing.VowForTomorrow, base: Rarity.Legendary },

  // the 3-piece set every player saw on the Nightmare echoes and no one built
  { thing: Thing.DreamOfTheLost, base: Rarity.Wuwillion },
];
