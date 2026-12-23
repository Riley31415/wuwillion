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
    "Sonance Casket: Ragunna", "Sonance Casket: Septimont", { note: "all regions" }],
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
    // an area of 3 to 7 chests
    TreasureSpot: ["Treasure Spot", [ExplorationType.Collectable, MapRegion.Mengzhou, MapRegion.Rinascita,
      MapRegion.Septimont, MapRegion.LahaiRoi, MapRegion.TheNewFederation, Version.V2_0], "Treasure Spots"],
  }),
  ...rarity(Rarity.Elusive, {
    TapeOfLastWords: ["Tape of Last Words", [ExplorationType.Collectable, MapRegion.Mengzhou, MapRegion.LahaiRoi,
      Version.V3_0], "Tapes of Last Words"],
    Windchimer: ["Windchimer", [ExplorationType.Collectable, Version.V1_1], "Windchimers",
      { note: "Mt. Firmament's casket" }],
    // the Black Shores' casket, for KU-Cass's Data Hub
    KUCassCartridge: ["KU-Cass Cartridge", [ExplorationType.Collectable, MapRegion.TheBlackShores, Version.V1_3],
      "KU-Cass Cartridges", "KU-Cass"],
    MomentsScatteredToTheWind: ["Moments Scattered to the Wind", [ExplorationType.Collectable, MapRegion.Septimont]],
    // turned in at the Monument of Returning Soliseeds
    SoliseedOfEssehalo: ["Soliseed of Essehalo", [ExplorationType.Collectable, MapRegion.LahaiRoi, Version.V3_0],
      "Soliseeds of Essehalo", "Soliseed"],
    AutoCasket: ["Auto Casket", [ExplorationType.Collectable, MapRegion.Mengzhou, Version.V3_5], "Auto Caskets"],
    UnclaimedRafterKite: ["Unclaimed Rafter Kite", [ExplorationType.Collectable, MapRegion.Mengzhou, Version.V3_5],
      "Unclaimed Rafter Kites", "Rafter Kite"],
    // Sierra Buffalo's: a pass opens an Old Vault, a scrap is Maggie Siringo's, a relic goes back to the dream net
    GiftPass: ["Gift Pass", [ExplorationType.Collectable, MapRegion.TheNewFederation, Version.V4_0], "Gift Passes"],
    BountyPosterScrap: ["Bounty Poster Scrap", [ExplorationType.Collectable, MapRegion.TheNewFederation, Version.V4_0],
      "Bounty Poster Scraps", "Bounties and Oddities"],
    DreamPathwayRelics: ["Dream Pathway Relics", [ExplorationType.Collectable, MapRegion.TheNewFederation,
      Version.V4_0], "Dream Pathway Relic"],
    SheetMusicFragment: ["Sheet Music Fragment", [ExplorationType.Collectable, MapRegion.TheNewFederation,
      Version.V4_0], "Sheet Music Fragments"],
  }),
  // puzzles
  ...rarity(Rarity.Rare, {
    Mutterfly: ["Mutterfly", [ExplorationType.Puzzle, Version.V1_0], "Mutterflies", { note: "all regions" }],
    SquarefieldSparring: ["Squarefield Sparring", [ExplorationType.Puzzle, MapRegion.Mengzhou],
      "Squarefield Sparring: Final"],
  }),
  ...rarity(Rarity.Elusive, {
    OverflowingPalette: ["Overflowing Palette", [ExplorationType.Puzzle, MapRegion.Mengzhou, MapRegion.Rinascita,
      Version.V2_0], "Overflowing Palettes"],
    // the wiki's Exploration page: each region's puzzles
    FourChimeShaftpost: ["Four Chime Shaftpost", [ExplorationType.Puzzle, MapRegion.Mengzhou]],
    ElsewayShroud: ["Elseway Shroud", [ExplorationType.Puzzle, MapRegion.Mengzhou]],
    // the Simulacrum Nexus's, where Realm Keys repair anomalies
    DreamFoxStatue: ["Dream Fox Statue", [ExplorationType.Puzzle, MapRegion.Mengzhou, Version.V3_7],
      "Dream Fox Statues"],
    DreamKernelPuppet: ["Dream Kernel Puppet", [ExplorationType.Puzzle, MapRegion.Mengzhou, Version.V3_7],
      "Dream Kernel Puppets"],
    DreamJadeRootstone: ["Dream Jade Rootstone", [ExplorationType.Puzzle, MapRegion.Mengzhou, Version.V3_7],
      "Dream Jade Rootstones"],
    CompositeAnomalyZone: ["Composite Anomaly Zone", [ExplorationType.Puzzle, MapRegion.Mengzhou, Version.V3_7],
      "Composite Anomaly Zones"],
    ControlledAnomalyZone: ["Controlled Anomaly Zone", [ExplorationType.Puzzle, MapRegion.Mengzhou, Version.V3_7],
      "Controlled Anomaly Zones"],
    MelodyOrchestration: ["Melody Orchestration", [ExplorationType.Puzzle, MapRegion.Rinascita]],
    PipeMaintenance: ["Pipe Maintenance", [ExplorationType.Puzzle, MapRegion.Rinascita]],
    HerosRend: ["Hero's Rend", [ExplorationType.Puzzle, MapRegion.Septimont, Version.V2_4]],
    LightBuilder: ["Light Builder", [ExplorationType.Puzzle, MapRegion.LahaiRoi]],
    SoliskinGuide: ["Soliskin Guide", [ExplorationType.Puzzle, MapRegion.LahaiRoi]],
    Chronosorter: ["Chronosorter", [ExplorationType.Puzzle, MapRegion.Huanglong]],
    EnergyMatrix: ["Energy Matrix", [ExplorationType.Puzzle, MapRegion.Huanglong]],
    PressurePlatform: ["Pressure Platform", [ExplorationType.Puzzle]],
  }),
  ...rarity(Rarity.Wuwillion, {
    // a Lahai-Roi block puzzle few players could name
    SmartprintCubeReboot: ["Smartprint Cube Reboot", [ExplorationType.Puzzle, MapRegion.LahaiRoi, Version.V3_0],
      "Smartprint Cube", "Smartprint Cubes"],
  }),
  // minigames
  ...rarity(Rarity.Rare, {
    MotorbikeRacing: ["Motorbike Racing", [ExplorationType.Minigame, MapRegion.LahaiRoi, Version.V3_0],
      "Motorbike Race", "Motorbike Races", "Racing"],
    // the wiki's Exploration page: each region's challenges
    EchoChallenge: ["Echo Challenge", [ExplorationType.Minigame, MapRegion.Huanglong, MapRegion.Rinascita],
      "Echo Challenge: Cruisewing", "Echo Challenge: Gulpuff", "Echo Challenge: Clang Bang", "Echo Challenge: Illusion",
      "Echo Challenge: Dancer Hacking"],
    BoatRacing: ["Boat Racing", [ExplorationType.Minigame, MapRegion.Rinascita], "Racing"],
    // 4.0's (the datamine's exploretype and map marks)
    DartDuel: ["Dart Duel", [ExplorationType.Minigame, MapRegion.TheNewFederation, Version.V4_0], "Darts",
      "Dart Machine", "Dart Machines", "Buffalo Dartslingers: Bullseye", "Buffalo Dartslingers"],
    RainCurtainRace: ["Rain Curtain Race", [ExplorationType.Minigame, MapRegion.TheNewFederation, Version.V4_0],
      "Rain Curtain Races", { note: "a Mechsuit race" }],
  }),
  ...rarity(Rarity.Elusive, {
    VoidmatterBlocks: ["Voidmatter Blocks", [ExplorationType.Minigame, MapRegion.LahaiRoi, Version.V3_3],
      "Voidmatter Block"],
    TriptychChests: ["Triptych Chests", [ExplorationType.Minigame, MapRegion.Rinascita]],
    OldVault: ["Old Vault", [ExplorationType.Minigame, MapRegion.TheNewFederation, Version.V4_0], "Old Vaults",
      { note: "a quiz, opened with a Gift Pass" }],
    TheThreeFratellisChallenge: ["The Three Fratellis' Challenge", [ExplorationType.Minigame, MapRegion.Rinascita,
      Version.V2_0], "Three Fratellis' Challenge", "Three Fratellis Challenge", "Three Fratellis"],
    MechascoutTransition: ["Mechascout: Transition", [ExplorationType.Minigame, MapRegion.LahaiRoi, Version.V3_0],
      "Mechascout"],
    AceWings: ["Ace Wings", [ExplorationType.Minigame, MapRegion.Rinascita]],
    FlashDodge: ["Flash Dodge", [ExplorationType.Minigame, MapRegion.Rinascita]],
    SuperCloudRideChallenge: ["Super Cloud Ride Challenge", [ExplorationType.Minigame, MapRegion.Mengzhou]],
    AetherfinChallenge: ["Aetherfin Challenge", [ExplorationType.Minigame, MapRegion.TheBlackShores]],
    TurbulentSurge: ["Turbulent Surge", [ExplorationType.Minigame, MapRegion.Septimont]],
    HerosSlash: ["Hero's Slash", [ExplorationType.Minigame, MapRegion.Septimont]],
    RouteConstructorRacingChallenge: ["Route Constructor Racing Challenge", [ExplorationType.Minigame,
      MapRegion.LahaiRoi]],
    MotorbikeFlightTrack: ["Motorbike - Flight Track", [ExplorationType.Minigame, MapRegion.LahaiRoi]],
    MotorbikeFixedTrack: ["Motorbike - Fixed Track", [ExplorationType.Minigame, MapRegion.LahaiRoi]],
    MotorbikeStuntTrack: ["Motorbike - Stunt Track", [ExplorationType.Minigame, MapRegion.LahaiRoi]],
    // two open-world challenges by the Holograms' name
    TacticalHologramSki: ["Tactical Hologram: Ski", [ExplorationType.Minigame, MapRegion.Huanglong, Version.V1_1]],
    TacticalHologramVitreumDancer: ["Tactical Hologram: Vitreum Dancer", [ExplorationType.Minigame,
      MapRegion.Rinascita]],
    TrainingDummy: ["Training Dummy", [ExplorationType.Minigame]],
    TrailErase: ["Trail Erase", [ExplorationType.Minigame, MapRegion.TheNewFederation, Version.V4_0],
      { note: "clear Mimetic Noise with the Mechsuit" }],
  }),
  // combat challenges, by their Exploration Progress text (4.0.8): defeat the enemies there
  ...rarity(Rarity.Elusive, {
    VoidStormZone: ["Void Storm Zone", [ExplorationType.CombatChallenge, MapRegion.LahaiRoi, Version.V3_0],
      "Void Storm", "Void Storm Zones"],
    DreamPatrol: ["Dream Patrol", [ExplorationType.CombatChallenge, MapRegion.Mengzhou, MapRegion.Rinascita,
      Version.V2_0], "Dream Patrols", "Dream Patrol: Nightmare"],
    DreamContagion: ["Dream Contagion", [ExplorationType.CombatChallenge, MapRegion.Septimont]],
    DreamsOfCindertide: ["Dreams of Cindertide", [ExplorationType.CombatChallenge, MapRegion.Septimont],
      "Dreams of Cindertide: Finale"],
    YhoransTacticalTrial: ["Yhoran's Tactical Trial", [ExplorationType.CombatChallenge, MapRegion.TheBlackShores]],
    ThreatElimination: ["Threat Elimination", [ExplorationType.CombatChallenge, MapRegion.LahaiRoi]],
    TreasuresOfPerilousEnclave: ["Treasures of Perilous Enclave", [ExplorationType.CombatChallenge,
      MapRegion.Mengzhou]],
    NightmarePurification: ["Nightmare Purification", [ExplorationType.CombatChallenge, MapRegion.Rinascita]],
    ExileBase: ["Exile Base", [ExplorationType.CombatChallenge, MapRegion.TheNewFederation, Version.V4_0],
      "Exile Bases"],
    OldWarScarTrial: ["Old War Scar Trial", [ExplorationType.CombatChallenge, MapRegion.TheNewFederation, Version.V4_0],
      "Old War Scar Trials", { note: "repeatable Mechsuit fights" }],
  }),
  // obstacles
  ...rarity(Rarity.Elusive, {
    FragileRock: ["Fragile Rock", [ExplorationType.Obstacle, MapRegion.Huanglong]],
    FissuredLedge: ["Fissured Ledge", [ExplorationType.Obstacle, MapRegion.Huanglong, Version.V1_0], "Fissured Ledges"],
    VineTrap: ["Vine Trap", [ExplorationType.Obstacle]],
  }),
  // scenic spots
  ...rarity(Rarity.Rare, {
    Viewpoint: ["Viewpoint", [ExplorationType.ScenicSpot]],
  }),
  ...rarity(Rarity.Elusive, {
    SeatOfSerenity: ["Seat of Serenity", [ExplorationType.ScenicSpot, MapRegion.Mengzhou]],
    HotSpringStargazing: ["Hot Spring Stargazing", [ExplorationType.ScenicSpot, MapRegion.LahaiRoi, Version.V3_0]],
  }),
  // utilities: the Utilities menu (encore.moe's Utility items, wuthering.gg), the Glider and Flight
  Grapple: ["Grapple", [ExplorationType.Utility, Version.V1_0], "Grappling Hook",
    { note: "pulls you to grapple points; from the first quest, First Resonance" }],
  Sensor: ["Sensor", [ExplorationType.Utility, Version.V1_0],
    { note: "scans for clues and hidden objects; from First Resonance" }],
  Levitator: ["Levitator", [ExplorationType.Utility, Version.V1_0],
    { note: "lifts and moves objects; from First Resonance" }],
  Glider: ["Glider", [ExplorationType.Utility, Version.V1_0], "Glide", "Gliding", "Gliders", "Glider Skin",
    "Glider Skins", { note: "glides down from heights; from the Prologue" }],
  Lootmapper: ["Lootmapper", [ExplorationType.Utility, Version.V1_0],
    { note: "finds Supply Chests and Tidal Heritage; a permit per region" }],
  ExpeditionMotorbike: ["Expedition Motorbike", [ExplorationType.Utility, MapRegion.LahaiRoi, Version.V3_0],
    "Motorbike", "Motorcycle", "Bike", { note: "a vehicle" }],
  // 4.0's free mech, unlocked in Rustbone's Plaint
  StriderMechsuit: ["Strider Mechsuit", [ExplorationType.Utility, MapRegion.TheNewFederation, Version.V4_0],
    "Mechsuit", "Mech", { note: "a mech for land, sea and air" }],
  ...rarity(Rarity.Uncommon, {
    Camera: ["Camera", [ExplorationType.Utility, Version.V1_0], { note: "photo mode" }],
  }),
  ...rarity(Rarity.Rare, {
    CasketSonar: ["Casket Sonar", [ExplorationType.Utility, Version.V1_0],
      { note: "finds Sonance Caskets; a permit per region, Sonar Circuits to recharge" }],
    Flight: ["Flight", [ExplorationType.Utility, MapRegion.Huanglong, MapRegion.TheBlackShores, MapRegion.Rinascita,
      MapRegion.Septimont, Version.V2_0, Version.V2_6], "Flying", "Fly", { note: "flying" }],
    Waypoint: ["Waypoint", [ExplorationType.Utility, Version.V1_0],
      { note: "a Resonance Beacon you place yourself; costs a core module" }],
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
    Airsphere: ["Airsphere", [ExplorationType.Utility, MapRegion.TheNewFederation, Version.V4_0],
      { note: "an underwater combat space for the Mechsuit" }],
    DropletUtility: ["Droplet", [ExplorationType.Utility, MapRegion.TheNewFederation, Version.V4_0],
      { note: "a coral Bud summoned to help explore Saltcoral Springs" }],
  }),
  ...rarity(Rarity.Wuwillion, {
    InscriptionDevice: ["Inscription Device", [ExplorationType.Utility, Version.V1_0],
      { note: "leaves Memos for other players" }],
  }),
});
