import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

// the Tutorial Quests (the 3.8 questdata's type 7), a series as one with its parts as aliases
export const TUTORIAL_QUESTS: Entry[] = [
  { thing: Thing.GetReadyLetsOverdash, base: Rarity.Elusive },
  { thing: Thing.FarewellLetsOverdash, base: Rarity.Elusive },
  { thing: Thing.HonoraryChefTasteOfMemories, base: Rarity.Elusive },
  { thing: Thing.RemnantsOfThePastDays, base: Rarity.Elusive },
  { thing: Thing.AloneInTheAbyss, base: Rarity.Elusive },
  { thing: Thing.SomnoireIllusiveRealms, base: Rarity.Elusive },
  { thing: Thing.FirstTrial, base: Rarity.Elusive },
  { thing: Thing.PedestalDevice, base: Rarity.Elusive },
  { thing: Thing.SecondComingOfSolaris, base: Rarity.Elusive },
  {
    thing: Thing.SOL3PhaseAscension, base: Rarity.Rare,
    aliases: ["SOL3 Phase Ascension: Phase I", "SOL3 Phase Ascension: Phase II", "SOL3 Phase Ascension: Phase III"],
  },
  { thing: Thing.MoonlitReunion, base: Rarity.Elusive },
  { thing: Thing.WhenColorsFade, base: Rarity.Elusive },
  { thing: Thing.SetSailProAngler, base: Rarity.Elusive },
  { thing: Thing.LaLaEcho, base: Rarity.Elusive },
  { thing: Thing.ThePlushieVillage, base: Rarity.Elusive },
  { thing: Thing.PincerManeuverWarriors, base: Rarity.Elusive },
  {
    thing: Thing.DreamPatrolQuest, name: "Dream Patrol", base: Rarity.Elusive,
    aliases: ["Dream Patrol I", "Dream Patrol II", "Dream Patrol: Finale"],
  },
  {
    thing: Thing.AdventuresInTheWaterCity, base: Rarity.Elusive,
    aliases: [
      "Adventures in the Water City-Hadrian's Gladiator", "Adventures in the Water City-Bakie",
      "Adventures in the Water City-Aria Mummer", "Adventures in the Water City-Mercurio",
      "Adventures in the Water City-Lario", "Adventures in the Water City-C-MOSS",
      "Adventures in the Water City-Farceur's Faces", "Adventures in the Water City-Gondola",
      "Adventures in the Water City-Signor Octopus", "Adventures in the Water City-Tubpup",
      "Adventures in the Water City-Lucerna", "Adventures in the Water City-Plushie Squad",
    ],
  },
  { thing: Thing.OceanIsASoulsRest, base: Rarity.Elusive },
  { thing: Thing.BannersNeverFallQuest, name: "Banners Never Fall", base: Rarity.Elusive },
  { thing: Thing.PlushieExpeditionSquad, base: Rarity.Elusive },
  { thing: Thing.KeepExploringHonamiCity, base: Rarity.Elusive },
  { thing: Thing.IntoTheBattleSimulation, base: Rarity.Elusive },
  { thing: Thing.VoidStormAlert, base: Rarity.Elusive },
  {
    thing: Thing.VoidStormReinforcement, base: Rarity.Elusive,
    members: [[Thing.TheShimmerComes]],
  },
  { thing: Thing.VehicleDrivingTutorial, base: Rarity.Elusive },
  { thing: Thing.OperationFrontierRenewalQuest, name: "Operation: Frontier Renewal", base: Rarity.Elusive },
  { thing: Thing.OffMeansOn, base: Rarity.Elusive },
  { thing: Thing.RadiancesReturn, base: Rarity.Elusive },
  { thing: Thing.PurifyTheTapesOfLastWords, base: Rarity.Elusive },
  { thing: Thing.EndstateMatrixQuest, name: "Endstate Matrix", base: Rarity.Elusive },
  { thing: Thing.ShadesOfBattle, base: Rarity.Elusive },
  { thing: Thing.LingeringEchoes, base: Rarity.Elusive },
  { thing: Thing.BloomsForTheShadowQuest, name: "Blooms for the Shadow", base: Rarity.Elusive },
  { thing: Thing.WhenTheHeartbeatReturns, base: Rarity.Elusive },
];
