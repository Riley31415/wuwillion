import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

// the Tutorial Quests (the 3.8 questdata's type 7), a series as one with its parts as aliases
export const TUTORIAL_QUESTS: Entry[] = [
  { thing: Thing.GetReadyLetsOverdash, base: Rarity.Legendary },
  { thing: Thing.FarewellLetsOverdash, base: Rarity.Legendary },
  { thing: Thing.HonoraryChefTasteOfMemories, base: Rarity.Legendary },
  { thing: Thing.RemnantsOfThePastDays, base: Rarity.Legendary },
  { thing: Thing.AloneInTheAbyss, base: Rarity.Legendary },
  { thing: Thing.SomnoireIllusiveRealms, base: Rarity.Legendary },
  { thing: Thing.FirstTrial, base: Rarity.Legendary },
  { thing: Thing.PedestalDevice, base: Rarity.Legendary },
  { thing: Thing.SecondComingOfSolaris, base: Rarity.Legendary },
  {
    thing: Thing.SOL3PhaseAscension, base: Rarity.Rare,
    aliases: ["SOL3 Phase Ascension: Phase I", "SOL3 Phase Ascension: Phase II", "SOL3 Phase Ascension: Phase III"],
  },
  { thing: Thing.MoonlitReunion, base: Rarity.Legendary },
  { thing: Thing.WhenColorsFade, base: Rarity.Legendary },
  { thing: Thing.SetSailProAngler, base: Rarity.Legendary },
  { thing: Thing.LaLaEcho, base: Rarity.Legendary },
  { thing: Thing.ThePlushieVillage, base: Rarity.Legendary },
  { thing: Thing.PincerManeuverWarriors, base: Rarity.Legendary },
  {
    thing: Thing.DreamPatrolQuest, name: "Dream Patrol", base: Rarity.Legendary,
    aliases: ["Dream Patrol I", "Dream Patrol II", "Dream Patrol: Finale"],
  },
  {
    thing: Thing.AdventuresInTheWaterCity, base: Rarity.Legendary,
    aliases: [
      "Adventures in the Water City-Hadrian's Gladiator", "Adventures in the Water City-Bakie",
      "Adventures in the Water City-Aria Mummer", "Adventures in the Water City-Mercurio",
      "Adventures in the Water City-Lario", "Adventures in the Water City-C-MOSS",
      "Adventures in the Water City-Farceur's Faces", "Adventures in the Water City-Gondola",
      "Adventures in the Water City-Signor Octopus", "Adventures in the Water City-Tubpup",
      "Adventures in the Water City-Lucerna", "Adventures in the Water City-Plushie Squad",
    ],
  },
  { thing: Thing.OceanIsASoulsRest, base: Rarity.Legendary },
  { thing: Thing.BannersNeverFallQuest, name: "Banners Never Fall", base: Rarity.Legendary },
  { thing: Thing.PlushieExpeditionSquad, base: Rarity.Legendary },
  { thing: Thing.KeepExploringHonamiCity, base: Rarity.Legendary },
  { thing: Thing.IntoTheBattleSimulation, base: Rarity.Legendary },
  { thing: Thing.VoidStormAlert, base: Rarity.Legendary },
  {
    thing: Thing.VoidStormReinforcement, base: Rarity.Legendary,
    members: [[Thing.TheShimmerComes]],
  },
  { thing: Thing.VehicleDrivingTutorial, base: Rarity.Legendary },
  { thing: Thing.OperationFrontierRenewalQuest, name: "Operation: Frontier Renewal", base: Rarity.Legendary },
  { thing: Thing.OffMeansOn, base: Rarity.Legendary },
  { thing: Thing.RadiancesReturn, base: Rarity.Legendary },
  { thing: Thing.PurifyTheTapesOfLastWords, base: Rarity.Legendary },
  { thing: Thing.EndstateMatrixQuest, name: "Endstate Matrix", base: Rarity.Legendary },
  { thing: Thing.ShadesOfBattle, base: Rarity.Legendary },
  { thing: Thing.LingeringEchoes, base: Rarity.Legendary },
  { thing: Thing.BloomsForTheShadowQuest, name: "Blooms for the Shadow", base: Rarity.Legendary },
  { thing: Thing.WhenTheHeartbeatReturns, base: Rarity.Legendary },
];
