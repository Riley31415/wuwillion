import type { Entry } from "../model.js";
import { Group } from "../group.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

// the Expedition Motorbike's and the Strider Mechsuit's looks (encore.moe's Liveries and Display Themes, the wiki's
// Motorbike Mods, 4.0's announcement), a list for each kind, its parent in cosmetic-types.ts: a livery covers a
// fender, a sticker only the front and rear; where each is got is its parents (an event, quest, collab or the store)
const cosmetic = (thing: Thing, base = Rarity.Legendary): Entry => ({ thing, base });

export const BIKE_LIVERIES: Entry[] = [
  cosmetic(Thing.BlueIndigo), cosmetic(Thing.Vermilion), cosmetic(Thing.BrightYellow), cosmetic(Thing.InkBlack),
  cosmetic(Thing.DeepPurple), cosmetic(Thing.StudentAbby), cosmetic(Thing.CarefreeRainbow),
  cosmetic(Thing.FarewellToYesterday), cosmetic(Thing.GirlWithExostrider), cosmetic(Thing.LunarCausality),
  cosmetic(Thing.HorizonLookout), cosmetic(Thing.SingerInDeepspace), cosmetic(Thing.SnowMoonAndFlowers),
  cosmetic(Thing.WutherAsOne), cosmetic(Thing.CallFromBeyondTheStars), cosmetic(Thing.FlowersForYou),
  {
    ...cosmetic(Thing.QUEEN, Rarity.Rare), groups: [Group.MoneyPurchase],
    aliases: ["Queen Bundle", "Queen Livery"],
  },
  {
    ...cosmetic(Thing.VIOLET, Rarity.Rare), groups: [Group.MoneyPurchase],
    aliases: ["Violet Bundle", "Violet Livery"],
  },
];

export const BIKE_STICKERS: Entry[] = [
  cosmetic(Thing.MakotoYuki, Rarity.Rare), cosmetic(Thing.Joker, Rarity.Rare), cosmetic(Thing.Aigis),
  cosmetic(Thing.Mona), cosmetic(Thing.Shadow),
  { ...cosmetic(Thing.SonicTheHedgehogBikeCosmetic, Rarity.Rare), name: "Sonic", aliases: ["Sonic the Hedgehog"] },
  cosmetic(Thing.HinataShoyo), cosmetic(Thing.KageyamaTobio), cosmetic(Thing.SoshiroHoshina), cosmetic(Thing.MOOMOOSSI),
  cosmetic(Thing.EscapeFromDuckov), cosmetic(Thing.AFleetingEncounter), cosmetic(Thing.CubeExpert),
  cosmetic(Thing.ACozyBreak), cosmetic(Thing.WarmedUpAbby), cosmetic(Thing.Ingenuity),
  cosmetic(Thing.MemoriesOfTheStars), cosmetic(Thing.Seamless), cosmetic(Thing.LemmingCharge),
  cosmetic(Thing.ChuuChuluu), cosmetic(Thing.No1Biker),
  { ...cosmetic(Thing.CompanionshipBikeCosmetic), name: "Companionship" },
  cosmetic(Thing.HappySoliskinFamily), cosmetic(Thing.StudiousSoliskin), cosmetic(Thing.LowFuel),
  cosmetic(Thing.Repletion), cosmetic(Thing.DhalifasSmile), cosmetic(Thing.TheShimmerComes),
  cosmetic(Thing.CuriosityTakesFlight), cosmetic(Thing.ReactorShadow), cosmetic(Thing.ObserversEye),
  cosmetic(Thing.FlashFreeze), cosmetic(Thing.OnThinIce), cosmetic(Thing.FluxWings), cosmetic(Thing.FollowTheSunlight),
  cosmetic(Thing.MeltingIntoTheCobaltBlueSnow), cosmetic(Thing.AfterPartySmiles), cosmetic(Thing.FarReachesOfAurora),
  cosmetic(Thing.EverTrue), cosmetic(Thing.WePromiseWeDeliver), cosmetic(Thing.RadiateIntoTheDepths),
  cosmetic(Thing.WhereThisHeartComesFrom), cosmetic(Thing.SilentArray), cosmetic(Thing.FinishLine),
  cosmetic(Thing.PagodaPuppet), cosmetic(Thing.AutopuppetsUnite), cosmetic(Thing.RebuildingAutoEmpire),
  cosmetic(Thing.WindLacedFeathers), cosmetic(Thing.SilkyAfterglow), cosmetic(Thing.CloudVoyage),
  cosmetic(Thing.JadieTheMightiestAutopuppet), cosmetic(Thing.FoxBeforeTheLanterns), cosmetic(Thing.FluteSongAtMoonset),
  cosmetic(Thing.IllusiveFoxShadow), cosmetic(Thing.FoxShadowAtSunset), cosmetic(Thing.ShineOfThousandLanterns),
  cosmetic(Thing.ReturnOfLongingHeart),
  { ...cosmetic(Thing.ResidentEvilBikeCosmetic, Rarity.Rare), name: "Resident Evil" },
  { ...cosmetic(Thing.AngryBirdsBikeCosmetic, Rarity.Rare), name: "Angry Birds" },
  { ...cosmetic(Thing.KaijuNo8BikeCosmetic, Rarity.Rare), name: "Kaiju No. 8" },
  { ...cosmetic(Thing.PragmataBikeCosmetic), name: "Pragmata" },
  { ...cosmetic(Thing.RidersRepublicBikeCosmetic), name: "Riders Republic" },
];

export const BIKE_ACCESSORIES: Entry[] = [
  { ...cosmetic(Thing.LittleSavior), aliases: ["Little Savior"] },
  cosmetic(Thing.HiyukiCube), cosmetic(Thing.MornyeCube),
];

export const BIKE_CHASSIS: Entry[] = [
  cosmetic(Thing.VoyagingStar), cosmetic(Thing.CloudRide),
  { ...cosmetic(Thing.CrystalSkyChassisSet, Rarity.Rare), groups: [Group.MoneyPurchase], aliases: ["Crystal Sky"] },
];

export const BIKE_MODEL_SETS: Entry[] = [
  {
    ...cosmetic(Thing.NightveilPiercerModelSet, Rarity.Rare), groups: [Group.MoneyPurchase],
    aliases: ["Nightveil Piercer"],
  },
];

export const GARAGE_THEMES: Entry[] = [
  cosmetic(Thing.StartorchAcademyGarageKey), cosmetic(Thing.LandOfXuanfangGarageKey),
];

export const MECHSUIT_LIVERIES: Entry[] = [
  cosmetic(Thing.Silence),
];

export const MECHSUIT_APPEARANCES: Entry[] = [
  { ...cosmetic(Thing.EdgeOfCrimsonDesire), aliases: ["Edge of Crimson Desire Set"] },
];
