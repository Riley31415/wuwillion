import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

// the significant Side Quests (the 3.8 questdata's type 2, named in its text map): a story questline, its parts
// as aliases; errands, one-off tasks and repeatables are left out
export const SIDE_QUESTS: Entry[] = [
  {
    thing: Thing.ThePastIsTheFuture,
    base: Rarity.Rare,
    aliases: [
      "The Past is the Future: Introduction", "The Past is the Future: Continued", "The Past is the Future: Epilogue",
    ],
  },
  {
    thing: Thing.SilverHairedEchoTrainer,
    base: Rarity.Rare,
    aliases: [
      "Silver-haired Echo Trainer - I", "Silver-haired Echo Trainer - II", "Silver-haired Echo Trainer - III",
    ],
  },
  {
    thing: Thing.TheFabledMagneticCubeMechanics,
    base: Rarity.Rare,
    aliases: [
      "The Fabled Magnetic Cube Mechanics - I", "The Fabled Magnetic Cube Mechanics - II",
      "The Fabled Magnetic Cube Mechanics - III",
    ],
  },
  {
    thing: Thing.AQuestOfWits,
    base: Rarity.Legendary,
    aliases: [
      "A Quest of Wits - I", "A Quest of Wits - II", "A Quest of Wits - III",
    ],
  },
  {
    thing: Thing.ListenToAnimalsWords,
    base: Rarity.Legendary,
    aliases: [
      "Listen to Animals' Words: Translation of Cat's Language",
      "Listen to Animals' Words: Translation of Rabbit's Language",
      "Listen to Animals' Words: Translation of Dog's Language",
      "Listen to Animals' Words: Translation of Fish's Language",
      "Listen to Animals' Words: Translation of Frog's Language",
      "Listen to Animals' Words: Translation of Lizard's Language",
      "Listen to Animals' Words: Translation of Bird's Language",
      "Listen to Animals' Words: Translation of Bird's Language - Sequel",
    ],
  },
  {
    thing: Thing.JournalOfJinzhou,
    base: Rarity.Legendary,
    aliases: [
      "Journal of Jinzhou: Vo.1", "Journal of Jinzhou: Vol.2",
    ],
  },
  {
    thing: Thing.TheEternalConcert,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.TalesOfThePastAndPresent,
    base: Rarity.Rare,
    aliases: [
      "Tales of the Past and Present: Port City of Guixu", "Tales of the Past and Present: Norfall Barrens",
      "Tales of the Past and Present: Gorges of Spirits", "Tales of the Past and Present: Central Plains",
      "Tales of the Past and Present: Whining Aix's Mire", "Tales of the Past and Present: Desorock Highland",
      "Tales of the Past and Present: Tiger's Maw", "Tales of the Past and Present: Dim Forest",
      "Tales of the Past and Present: Averardo Vault", "Tales of the Past and Present: Whisperwind Haven",
      "Tales of the Past and Present: Penitent's End", "Tales of the Past and Present: Thessaleo Fells",
      "Tales of the Past and Present: Hallowed Reach", "Tales of the Past and Present: Fagaceae Peninsula",
      "Tales of the Past and Present: Ragunna City", "Tales of the Past and Present: Nimbus Sanctum",
      "Tales of the Past and Present: Avinoleum",
    ],
  },
  {
    thing: Thing.DanceDanceChelonian,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.EncoreSSteamingAdventure,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.TheSupremeGunslinger,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.KaleidoscopeOfHongzhen,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.TacticalSimulacra,
    base: Rarity.Legendary,
    aliases: [
      "Tactical Simulacra: Rerun",
    ],
  },
  {
    thing: Thing.TheLastKnight,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.CeruleanEchoesAdriftInTheWinds,
    base: Rarity.Legendary,
    aliases: [
      "Cerulean Echoes Adrift in the Winds: Part I", "Cerulean Echoes Adrift in the Winds: Part II",
      "Cerulean Echoes Adrift in the Winds: Epilogue",
    ],
  },
  {
    thing: Thing.SkywardVoyage,
    base: Rarity.Legendary,
    aliases: [
      "Skyward Voyage: Epilogue",
    ],
  },
  {
    thing: Thing.WhenTheDawnBreaks,
    base: Rarity.Legendary,
    aliases: [
      "When the Dawn Breaks: Epilogue",
    ],
  },
  {
    thing: Thing.TheBizarreBrothers,
    base: Rarity.Legendary,
    aliases: [
      "The Bizarre Brothers: Fratellone", "The Bizarre Brothers: Fratello", "The Bizarre Brothers: Fratellino",
    ],
  },
  {
    thing: Thing.TheAdventuresOfPlushieSquad,
    base: Rarity.Legendary,
    aliases: [
      "Restore Plushie Village I", "Restore Plushie Village II", "Restore Plushie Village III",
      "Restore Plushie Village IV", "Plushie Squad's Clean Return",
    ],
  },
  {
    thing: Thing.DreamOfARustedSword,
    base: Rarity.Legendary,
    aliases: [
      "Dream of A Rusted Sword: Part I", "Dream of A Rusted Sword: Part II", "Dream of A Rusted Sword: Finale",
    ],
  },
  {
    thing: Thing.MorningStar,
    base: Rarity.Legendary,
    aliases: [
      "Morning Star I", "Morning Star II", "Morning Star III", "Morning Star IV", "Morning Star Epilogue",
      "Morning Star: Those Who Remain in the Night Part I", "Morning Star: Those Who Remain in the Night Part II",
    ],
  },
  {
    thing: Thing.DarkDuelLegends,
    base: Rarity.Legendary,
    aliases: [
      "Dark Duel Legends: Part I", "Dark Duel Legends: Part II", "Dark Duel Legends: Part III",
    ],
  },
  {
    thing: Thing.FinalReverberation,
    base: Rarity.Legendary,
    aliases: [
      "Final Reverberation I", "Final Reverberation II",
    ],
  },
  {
    thing: Thing.UrbanLegend,
    base: Rarity.Legendary,
    aliases: [
      "Urban Legend: The Tale Teller", "Urban Legend: The Anonymous Inviter", "Urban Legend: Train to Who-Knows-Where",
      "Urban Legend: No-Escape Classroom", "Urban Legend: Lost in the Fog Tunnel",
      "Urban Legend: The Rogue Constructor",
    ],
  },
  {
    thing: Thing.RouteNetworkCrisis,
    base: Rarity.Legendary,
    aliases: [
      "Route Network Crisis Part I", "Route Network Crisis Part II",
    ],
  },
  {
    thing: Thing.WhereStarrySeasEndure,
    base: Rarity.Legendary,
    aliases: [
      "Where Starry Seas Endure II", "Where Starry Seas Endure I",
    ],
  },
  {
    thing: Thing.MessageStrandedInShimmer,
    base: Rarity.Legendary,
    aliases: [
      "Message Stranded in Shimmer: Epilogue",
    ],
  },
  {
    thing: Thing.MoreThanAWarden,
    base: Rarity.Legendary,
    aliases: [
      "More Than a Warden: Part I", "More Than a Warden: Part II",
    ],
  },
  {
    thing: Thing.FogveilPagodaQuest, name: "Fogveil Pagoda",
    base: Rarity.Legendary,
    aliases: [
      "Fogveil Pagoda - Fuming Archive Chamber", "Fogveil Pagoda - Shadowcast Chamber",
      "Fogveil Pagoda - Replica Chamber", "Fogveil Pagoda - Puppet Chamber", "Fogveil Pagoda - Hunting Chamber",
    ],
  },
  {
    thing: Thing.PotentialRiskARoadToRiches,
    base: Rarity.Legendary,
    aliases: [
      "Potential Risk: A Road to Riches I", "Potential Risk: A Road to Riches II",
    ],
  },
  {
    thing: Thing.DisappearanceCaseTheVisitorFromJinzhou,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.DateWithZhezhi,
    base: Rarity.Legendary,
    aliases: [
      "Date with Zhezhi: Epilogue 1", "Date with Zhezhi: Epilogue 2",
    ],
  },
  {
    thing: Thing.HiddenData,
    base: Rarity.Legendary,
    aliases: [
      "Hidden Data II",
    ],
  },
  {
    thing: Thing.SpacetrekIncubationProgram,
    base: Rarity.Legendary,
    aliases: [
      "Spacetrek Incubation Aide",
    ],
  },
  {
    thing: Thing.TheHiddenTreasureOfTheBlackShores,
    base: Rarity.Legendary,
  },
  {
    thing: Thing.CarnivalInSlumberland,
    base: Rarity.Legendary,
  },
  // one-off quests that give a bike cosmetic (the wiki's quest pages; Unparalleled Mechascout's type is unlisted)
  { thing: Thing.CatchTheWinds, base: Rarity.Legendary, members: [[Thing.CompanionshipBikeCosmetic]] },
  { thing: Thing.MoreThanDecoration, base: Rarity.Legendary, members: [[Thing.CubeExpert]] },
  { thing: Thing.ReturnToLight, base: Rarity.Legendary, members: [[Thing.StudiousSoliskin]] },
  { thing: Thing.FractureTheFrozenMirror, base: Rarity.Legendary, members: [[Thing.FlashFreeze]] },
  { thing: Thing.SqueezyNotSmiley, base: Rarity.Legendary, members: [[Thing.Repletion]] },
  { thing: Thing.TheLastSquarefieldSparring, base: Rarity.Legendary, members: [[Thing.AutopuppetsUnite]] },
  { thing: Thing.UnparalleledMechascout, base: Rarity.Legendary, members: [[Thing.CuriosityTakesFlight]] },
];
