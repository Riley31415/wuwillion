import { Group } from "../group.js";
import { rarity, things } from "../model.js";
import { Rarity } from "../tiers.js";
import { ExplorationType } from "./exploration-type.js";
import { ItemType } from "./item-type.js";
import { MapRegion } from "./map-region.js";
import { NpcType } from "./npc-type.js";
import { Resonator } from "./resonator.js";
import { Version } from "./version.js";

// what you find and do in the open world, its kind its Exploration Type parent
export const Exploration = things(Group.Exploration, {
  // collectables: what you pick up or open in the open world
  SonanceCasket: ["Sonance Casket", [ExplorationType.Collectable, Version.V1_0], "Sonance Caskets", "Casket", "Caskets",
    { note: "all regions" }],
  SupplyChest: ["Supply Chest", [ExplorationType.Collectable, Version.V1_0], "Supply Chests", "Chest", "Chests",
    { note: "all regions" }],
  TidalHeritage: ["Tidal Heritage", [ExplorationType.Collectable, Version.V1_0], "Tidal Heritages",
    { note: "all regions" }],
  BasicSupplyChest: ["Basic Supply Chest", [ExplorationType.Collectable, Version.V1_0], "Basic Supply Chests",
    "Basic Chest", { note: "all regions" }],
  PremiumSupplyChest: ["Premium Supply Chest", [ExplorationType.Collectable, Version.V1_0], "Premium Supply Chests",
    "Premium Chest", { note: "all regions" }],
  ...rarity(Rarity.Rare, {
    StandardSupplyChest: ["Standard Supply Chest", [ExplorationType.Collectable, Version.V1_0],
      "Standard Supply Chests", "Standard Chest", { note: "all regions" }],
    AdvancedSupplyChest: ["Advanced Supply Chest", [ExplorationType.Collectable, Version.V1_0],
      "Advanced Supply Chests", "Advanced Chest", { note: "all regions" }],
  }),
  ...rarity(Rarity.Elusive, {
    TapeOfLastWords: ["Tape of Last Words", [ExplorationType.Collectable, MapRegion.Mengzhou, MapRegion.LahaiRoi,
      Version.V3_0], "Tapes of Last Words"],
    // turned in at the Monument of Returning Soliseeds
    SoliseedOfEssehalo: ["Soliseed of Essehalo", [ExplorationType.Collectable, MapRegion.LahaiRoi, Version.V3_0],
      "Soliseeds of Essehalo", "Soliseed"],
    AutoCasket: ["Auto Casket", [ExplorationType.Collectable, MapRegion.Mengzhou, Version.V3_5], "Auto Caskets"],
    UnclaimedRafterKite: ["Unclaimed Rafter Kite", [ExplorationType.Collectable, MapRegion.Mengzhou, Version.V3_5],
      "Unclaimed Rafter Kites", "Rafter Kite"],
  }),
  // puzzles
  ...rarity(Rarity.Rare, {
    Mutterfly: ["Mutterfly", [ExplorationType.Puzzle, Version.V1_0], "Mutterflies", { note: "all regions" }],
    Viewpoint: ["Viewpoint", [ExplorationType.Puzzle]],
  }),
  ...rarity(Rarity.Elusive, {
    Windchimer: ["Windchimer", [ExplorationType.Puzzle, Version.V1_1], "Windchimers", { note: "all regions" }],
    VoidmatterBlocks: ["Voidmatter Blocks", [ExplorationType.Puzzle, MapRegion.LahaiRoi, Version.V3_3],
      "Voidmatter Block"],
    HotSpringStargazing: ["Hot Spring Stargazing", [ExplorationType.Puzzle, MapRegion.LahaiRoi, Version.V3_0]],
    // the wiki's Exploration page: each region's puzzles
    TreasuresOfPerilousEnclave: ["Treasures of Perilous Enclave", [ExplorationType.Puzzle, MapRegion.Mengzhou]],
    SeatOfSerenity: ["Seat of Serenity", [ExplorationType.Puzzle, MapRegion.Mengzhou]],
    FourChimeShaftpost: ["Four Chime Shaftpost", [ExplorationType.Puzzle, MapRegion.Mengzhou]],
    ElsewayShroud: ["Elseway Shroud", [ExplorationType.Puzzle, MapRegion.Mengzhou]],
    MelodyOrchestration: ["Melody Orchestration", [ExplorationType.Puzzle, MapRegion.Rinascita]],
    TriptychChests: ["Triptych Chests", [ExplorationType.Puzzle, MapRegion.Rinascita]],
    PipeMaintenance: ["Pipe Maintenance", [ExplorationType.Puzzle, MapRegion.Rinascita]],
    DreamContagion: ["Dream Contagion", [ExplorationType.Puzzle, MapRegion.Septimont]],
    LightBuilder: ["Light Builder", [ExplorationType.Puzzle, MapRegion.LahaiRoi]],
    SoliskinGuide: ["Soliskin Guide", [ExplorationType.Puzzle, MapRegion.LahaiRoi]],
    Chronosorter: ["Chronosorter", [ExplorationType.Puzzle, MapRegion.Huanglong]],
    EnergyMatrix: ["Energy Matrix", [ExplorationType.Puzzle, MapRegion.Huanglong]],
    FragileRock: ["Fragile Rock", [ExplorationType.Puzzle, MapRegion.Huanglong]],
    PressurePlatform: ["Pressure Platform", [ExplorationType.Puzzle]],
    VineTrap: ["Vine Trap", [ExplorationType.Puzzle]],
  }),
  ...rarity(Rarity.Wuwillion, {
    // a Lahai-Roi block puzzle few players could name
    SmartprintCubeReboot: ["Smartprint Cube Reboot", [ExplorationType.Puzzle, MapRegion.LahaiRoi, Version.V3_0],
      "Smartprint Cube", "Smartprint Cubes"],
  }),
  // minigames and challenges
  ...rarity(Rarity.Rare, {
    TreasureSpot: ["Treasure Spot", [ExplorationType.Minigame, MapRegion.Mengzhou, MapRegion.Rinascita,
      MapRegion.Septimont, MapRegion.LahaiRoi, Version.V2_0], "Treasure Spots"],
    MotorbikeRacing: ["Motorbike Racing", [ExplorationType.Minigame, MapRegion.LahaiRoi, Version.V3_0],
      "Motorbike Race", "Motorbike Races"],
    // the wiki's Exploration page: each region's challenges
    EchoChallenge: ["Echo Challenge", [ExplorationType.Minigame, MapRegion.Huanglong, MapRegion.Rinascita]],
    SquarefieldSparring: ["Squarefield Sparring", [ExplorationType.Minigame, MapRegion.Mengzhou]],
    BoatRacing: ["Boat Racing", [ExplorationType.Minigame, MapRegion.Rinascita]],
  }),
  ...rarity(Rarity.Elusive, {
    OverflowingPalette: ["Overflowing Palette", [ExplorationType.Minigame, MapRegion.Mengzhou, MapRegion.Rinascita,
      Version.V2_0], "Overflowing Palettes"],
    VoidStormZone: ["Void Storm Zone", [ExplorationType.Minigame, MapRegion.LahaiRoi, Version.V3_0], "Void Storm",
      "Void Storm Zones"],
    DreamPatrol: ["Dream Patrol", [ExplorationType.Minigame, MapRegion.Mengzhou, MapRegion.Rinascita, Version.V2_0],
      "Dream Patrols"],
    TheThreeFratellisChallenge: ["The Three Fratellis' Challenge", [ExplorationType.Minigame, MapRegion.Rinascita,
      Version.V2_0], "Three Fratellis' Challenge", "Three Fratellis Challenge", "Three Fratellis"],
    MechascoutTransition: ["Mechascout: Transition", [ExplorationType.Minigame, MapRegion.LahaiRoi, Version.V3_0],
      "Mechascout"],
    AceWings: ["Ace Wings", [ExplorationType.Minigame, MapRegion.Rinascita]],
    FlashDodge: ["Flash Dodge", [ExplorationType.Minigame, MapRegion.Rinascita]],
    SuperCloudRideChallenge: ["Super Cloud Ride Challenge", [ExplorationType.Minigame, MapRegion.Mengzhou]],
    YhoransTacticalTrial: ["Yhoran's Tactical Trial", [ExplorationType.Minigame, MapRegion.TheBlackShores]],
    AetherfinChallenge: ["Aetherfin Challenge", [ExplorationType.Minigame, MapRegion.TheBlackShores]],
    DreamsOfCindertide: ["Dreams of Cindertide", [ExplorationType.Minigame, MapRegion.Septimont]],
    TurbulentSurge: ["Turbulent Surge", [ExplorationType.Minigame, MapRegion.Septimont]],
    HerosSlash: ["Hero's Slash", [ExplorationType.Minigame, MapRegion.Septimont]],
    RouteConstructorRacingChallenge: ["Route Constructor Racing Challenge", [ExplorationType.Minigame,
      MapRegion.LahaiRoi]],
    ThreatElimination: ["Threat Elimination", [ExplorationType.Minigame, MapRegion.LahaiRoi]],
    TrainingDummy: ["Training Dummy", [ExplorationType.Minigame]],
  }),
  // utilities: the Utilities menu (encore.moe's Utility items, wuthering.gg), the Glider and Flight
  Grapple: ["Grapple", [ExplorationType.Utility, Version.V1_0], "Grappling Hook",
    { note: "pulls you to grapple points; from the first quest, First Resonance" }],
  Sensor: ["Sensor", [ExplorationType.Utility, Version.V1_0],
    { note: "scans for clues and hidden objects; from First Resonance" }],
  Levitator: ["Levitator", [ExplorationType.Utility, Version.V1_0],
    { note: "lifts and moves objects; from First Resonance" }],
  Glider: ["Glider", [ExplorationType.Utility, Version.V1_0], "Glide", "Gliders", "Glider Skin", "Glider Skins",
    { note: "glides down from heights; from the Prologue" }],
  Lootmapper: ["Lootmapper", [ExplorationType.Utility, Version.V1_0],
    { note: "finds Supply Chests and Tidal Heritage; a permit per region" }],
  ExpeditionMotorbike: ["Expedition Motorbike", [ExplorationType.Utility, MapRegion.LahaiRoi, Version.V3_0],
    "Motorbike", "Bike", { note: "a vehicle" }],
  ...rarity(Rarity.Uncommon, {
    Camera: ["Camera", [ExplorationType.Utility, Version.V1_0], { note: "photo mode" }],
  }),
  ...rarity(Rarity.Rare, {
    CasketSonar: ["Casket Sonar", [ExplorationType.Utility, Version.V1_0],
      { note: "finds Sonance Caskets; a permit per region, Sonar Circuits to recharge" }],
    Flight: ["Flight", [ExplorationType.Utility, MapRegion.Huanglong, MapRegion.TheBlackShores, MapRegion.Rinascita,
      MapRegion.Septimont, Version.V2_0, Version.V2_6], { note: "flying" }],
    Waypoint: ["Waypoint", [ExplorationType.Utility, Version.V1_0],
      { note: "a Resonance Beacon you place yourself; costs a core module" }],
    // 4.0's free mech for land, sea and air, as announced
    StriderMechsuit: ["Strider Mechsuit", [ExplorationType.Utility, MapRegion.TheNewFederation, Version.V4_0],
      "Mechsuit", "Mech", { note: "a mech for land, sea and air" }],
    // the wiki's Utilities page: standard, motorbike and quest-region special utilities
    TransformationCuddleWuddle: ["Transformation: Cuddle Wuddle", [ExplorationType.Utility], "Cuddle Wuddle"],
  }),
  ...rarity(Rarity.Elusive, {
    Projector: ["Projector", [ExplorationType.Utility, MapRegion.LahaiRoi, Version.V1_0],
      { note: "projects an Echo to solve puzzles, Lahai-Roi's above all" }],
    UltrasonicPulseChip: ["Ultrasonic Pulse Chip", [ExplorationType.Utility, MapRegion.Huanglong, Version.V1_0],
      { note: "a quest item that clears the mud of Whining Aix's Mire" }],
    TransformationLottieLost: ["Transformation: Lottie Lost", [ExplorationType.Utility]],
    HoverdroidShooter: ["Hoverdroid: Shooter", [ExplorationType.Utility]],
    AutopilotMode: ["Autopilot Mode", [ExplorationType.Utility], "Motorbike Auto Parking"],
    MontelliClearanceModule: ["Montelli Clearance Module", [ExplorationType.Utility]],
    ZoomCamera: ["Zoom Camera", [ExplorationType.Utility]],
    QuickhackModule: ["Quickhack Module", [ExplorationType.Utility]],
    TraceScale: ["Trace Scale", [ExplorationType.Utility]],
    OrigamiConstruct: ["Origami Construct", [ExplorationType.Utility]],
    CopperMirrorOfTruth: ["Copper Mirror of Truth", [ExplorationType.Utility]],
    ActivatedChronoSign: ["Activated Chrono Sign", [ExplorationType.Utility]],
    WiltingReverberation: ["Wilting Reverberation", [ExplorationType.Utility]],
  }),
  ...rarity(Rarity.Wuwillion, {
    InscriptionDevice: ["Inscription Device", [ExplorationType.Utility, Version.V1_0],
      { note: "leaves Memos for other players" }],
  }),
});
