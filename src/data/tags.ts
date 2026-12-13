// Every fact an answer can carry, as a tag of one enum: groups pick answers by them, and an answer's
// explanation is built from them. A tag's value is how it reads there, and no two enums share a value.

/** How readily players name an answer: its stars, points and colour are in tiers.ts. */
export enum Rarity {
  /** no answer: time ran out */
  Miss = "miss",
  Common = "common",
  Uncommon = "uncommon",
  Rare = "rare",
  Epic = "epic",
  Legendary = "legendary",
  Wuwillion = "wuwillion",
}

/** What an answer is: left out of its explanation, and a question refuses every other answer of its answers' kinds. */
export enum Kind {
  Resonator = "Resonator",
  Weapon = "Weapon",
  Echo = "Echo",
  Sonata = "Sonata",
  Skill = "Skill",
  OutroEffect = "Outro effect",
  Boss = "Boss",
  Token = "Whimpering Wastes token",
  Event = "Event",
  Quest = "Quest",
  Music = "Music",
  Place = "Place",
  Currency = "Currency",
  DamageType = "Damage type",
  Mechanic = "Mechanic",
  Debuff = "Debuff",
  ResonatorStat = "Resonator stat",
  EnemyStat = "Enemy stat",
  GameMode = "Game mode",
  Tool = "Tool",
  Exploration = "Exploration",
  Material = "Material",
  Craftable = "Craftable",
  Collab = "Collab",
  Npc = "NPC",
  Organization = "Faction or organization",
  Passive = "Weapon passive",
  Skin = "Skin",
  Cosmetic = "Cosmetic",
  VersionTitle = "Version title",
  Companion = "Companion or summon",
  Purchase = "Purchasable",
  Banner = "Banner",
}

export enum Element {
  Glacio = "Glacio",
  Fusion = "Fusion",
  Electro = "Electro",
  Aero = "Aero",
  Spectro = "Spectro",
  Havoc = "Havoc",
}

export enum WeaponType {
  Broadblade = "Broadblade",
  Sword = "Sword",
  Pistols = "Pistols",
  Gauntlets = "Gauntlets",
  Rectifier = "Rectifier",
}

/** a weapon's own rarity in the game */
export enum Stars {
  One = "1★",
  Two = "2★",
  Three = "3★",
  Four = "4★",
  Five = "5★",
}

export enum WeaponClass {
  Signature = "Signature",
  Standard = "Standard",
  /** a Pioneer Podcast weapon chest pick: 1.0's Golden Eternal series and 2.6's Hunter's Growl */
  BattlePass = "Battle Pass",
}

/** an echo's class, which sets its cost: Common 1, Elite 3, Overlord and Calamity 4 */
export enum EchoClass {
  Common = "Common",
  Elite = "Elite",
  Overlord = "Overlord",
  Calamity = "Calamity",
}

export enum SkillType {
  BasicAttack = "Basic Attack",
  ResonanceSkill = "Resonance Skill",
  Liberation = "Resonance Liberation",
  Forte = "Forte Skill",
  IntroSkill = "Intro Skill",
  OutroSkill = "Outro Skill",
  EchoSkill = "Echo Skill",
}

/** what an echo has or does: more than one may apply */
export enum EchoTrait {
  /** its Echo Skill says "Transform into": a summon is not one */
  Transforms = "Echo Skill transforms",
  /** a released "Nightmare: X" form, and the echo it is of (Kelpie and Adam Smasher have only that form) */
  Nightmare = "has a Nightmare form",
  /** a released "Phantom: X" skin of the echo or of its Nightmare form; its note the first patch whose game data
   *  (github.com/Arikatsu/WutheringWaves_Data, a branch a patch, phantomitem.json) holds it */
  Phantom = "has a Phantom skin",
  /** its Echo Skill calls up something that fights beside you, not a transformation */
  Summons = "Echo Skill summons",
}

/** what a Resonator has or does: more than one may apply */
export enum ResonatorTrait {
  Movement = "movement mechanic",
  Skinned = "has a skin or accessory",
  Heals = "heals",
  Shields = "gives a shield",
  Transforms = "transforms",
  Companion = "has a companion or summon",
  /** its kit text calls one of its attacks a Coordinated Attack (a Resonance Chain's too); a buff to others' is not
   *  one (Youhu, Jinhsi) */
  CoordinatedAttack = "has a Coordinated Attack",
  MultiLiberation = "casts more than one Liberation a rotation",
}

/** what a skill has or does */
export enum SkillTrait {
  MidAir = "mid-air",
  BigHit = "500%+ Motion Value",
  /** an alternate version of a Liberation that takes its place (Jiyan's Finale), not a second cast */
  EnhancedLiberation = "Enhanced Liberation",
}

/** who a story character is, who they side with, or what became of them, by the story's end so far */
export enum CharacterTrait {
  /** a named non-playable character the story gives a Forte, Resonance ability or Tacet Mark */
  NpcResonator = "a non-playable Resonator",
  Dead = "dead",
  TheFractsidus = "the Fractsidus",
  LolloLogistics = "Lollo Logistics",
}

/** a fact no other family takes */
export enum Misc {
  /** its rewards are claimed with Waveplates (the 3.8 data's exchangereward cost, item 5) */
  Waveplates = "costs Waveplates",
}

/** the body a model is built on, from the game data's asset paths (.../<Body>/<dev name>/) */
export enum Body {
  FemaleS = "Female S model",
  FemaleMS = "Female MS model",
  FemaleM = "Female M model",
  FemaleXL = "Female XL model",
  FemaleZ = "Female Z model",
  FemaleZ2 = "Female Z2 model",
  MaleS = "Male S model",
  MaleM = "Male M model",
  MaleXL = "Male XL model",
}

/** a resonator, as an answer's owner or subject (a skill's, a quest's companion) */
export enum Resonator {
  Aalto = "Aalto",
  Aemeath = "Aemeath",
  Anna = "Anna",
  Augusta = "Augusta",
  Baizhi = "Baizhi",
  Brant = "Brant",
  Buling = "Buling",
  Calcharo = "Calcharo",
  Camellya = "Camellya",
  Cantarella = "Cantarella",
  Carlotta = "Carlotta",
  Cartethyia = "Cartethyia",
  Changli = "Changli",
  Chisa = "Chisa",
  Chixia = "Chixia",
  Ciaccona = "Ciaccona",
  Danjin = "Danjin",
  Denia = "Denia",
  Encore = "Encore",
  Galbrena = "Galbrena",
  Hiyuki = "Hiyuki",
  Hsin = "Hsin",
  Iuno = "Iuno",
  Jianxin = "Jianxin",
  Jingran = "Jingran",
  Jinhsi = "Jinhsi",
  Jiyan = "Jiyan",
  Lily = "Lily",
  Lingyang = "Lingyang",
  Lucielle = "Lucielle",
  Lucilla = "Lucilla",
  Lucy = "Lucy",
  Lumi = "Lumi",
  Lupa = "Lupa",
  LuukHerssen = "Luuk Herssen",
  Lynae = "Lynae",
  Mornye = "Mornye",
  Mortefi = "Mortefi",
  Phoebe = "Phoebe",
  Phrolova = "Phrolova",
  Qingxiao = "Qingxiao",
  Qiuyuan = "Qiuyuan",
  Rebecca = "Rebecca",
  Roccia = "Roccia",
  Rover = "Rover",
  RoverAero = "Rover: Aero",
  RoverElectro = "Rover: Electro",
  RoverHavoc = "Rover: Havoc",
  RoverSpectro = "Rover: Spectro",
  Sanhua = "Sanhua",
  Sigrika = "Sigrika",
  Suisui = "Suisui",
  Suoming = "Suoming",
  Taoqi = "Taoqi",
  Shorekeeper = "The Shorekeeper",
  Verina = "Verina",
  XiangliYao = "Xiangli Yao",
  Yangyang = "Yangyang",
  YangyangXuanling = "Yangyang: Xuanling",
  Yinlin = "Yinlin",
  Youhu = "Youhu",
  Yuanwu = "Yuanwu",
  Zani = "Zani",
  Zhezhi = "Zhezhi",
}

/** where a resonator was born or raised, as the nation questions group them */
export enum OriginRegion {
  FromHuanglong = "from Huanglong",
  FromMengzhou = "from Mengzhou",
  FromTheBlackShores = "from the Black Shores",
  FromRinascita = "from Rinascita",
  FromSeptimont = "from Septimont",
  FromLahaiRoi = "from Lahai-Roi",
  FromAshinohara = "from Ashinohara",
  FromNightCity = "from Night City",
  FromTheNewFederation = "from the New Federation",
}

/** where a resonator lives now, its home or its work, in the same nations */
export enum LivingRegion {
  InHuanglong = "living in Huanglong",
  InMengzhou = "living in Mengzhou",
  InTheBlackShores = "living in the Black Shores",
  InRinascita = "living in Rinascita",
  InSeptimont = "living in Septimont",
  InLahaiRoi = "living in Lahai-Roi",
  InAshinohara = "living in Ashinohara",
  InNightCity = "living in Night City",
  InTheNewFederation = "living in the New Federation",
}

/** a limited 5★'s banners, its first included, through 4.0 (a banner table by version); standard ones have none */
export enum BannerCount {
  One = "1 banner",
  Two = "2 banners",
  Three = "3 banners",
  Four = "4 banners",
  Five = "5 banners",
}

/** the main regions: a place within one (a city, an area of its map) is tagged with it */
export enum MapRegion {
  Huanglong = "Huanglong",
  Rinascita = "Rinascita",
  RoyaFrostlands = "Roya Frostlands",
  TheBlackShores = "the Black Shores",
  ChronoriftMetropolis = "Chronorift Metropolis",
  TheNewFederation = "the New Federation",
  Ashinohara = "Ashinohara",
}

/** the game version something arrived in; an "x" one where only the major is known */
export enum Version {
  V1_0 = "1.0",
  V1_1 = "1.1",
  V1_2 = "1.2",
  V1_3 = "1.3",
  V1_4 = "1.4",
  V1_x = "1.x",
  V2_0 = "2.0",
  V2_1 = "2.1",
  V2_2 = "2.2",
  V2_3 = "2.3",
  V2_4 = "2.4",
  V2_5 = "2.5",
  V2_6 = "2.6",
  V2_7 = "2.7",
  V2_8 = "2.8",
  V2_x = "2.x",
  V3_0 = "3.0",
  V3_1 = "3.1",
  V3_2 = "3.2",
  V3_3 = "3.3",
  V3_4 = "3.4",
  V3_5 = "3.5",
  V3_6 = "3.6",
  V3_7 = "3.7",
  V3_8 = "3.8",
  V3_x = "3.x",
  V4_0 = "4.0",
}

export enum Year {
  Y2024 = "2024",
  Y2025 = "2025",
  Y2026 = "2026",
}

export enum Endgame {
  TowerOfAdversity = "Tower of Adversity",
  TacticalHologram = "Tactical Hologram",
}

/** endgame seasons (Whimpering Wastes, Tower of Adversity), made for 1-99: Season.Only8 reads "S8", Season.Range10_12
 *  "S10-S12", Season.Since14 "S14+"; an answer that ran in several takes a tag for each run */
type Upto<N extends number, A extends number[] = []> = A["length"] extends N ? A[number] : Upto<N, [...A, A["length"]]>;
type SeasonNo = Exclude<Upto<100>, 0>;
export type Season = `S${number}` | `S${number}-S${number}` | `S${number}+`;
export const Season = {} as Record<`Only${SeasonNo}` | `Range${SeasonNo}_${SeasonNo}` | `Since${SeasonNo}`, Season>;
for (let a = 1 as SeasonNo; a <= 99; a++) {
  Season[`Only${a}`] = `S${a}`;
  Season[`Since${a}`] = `S${a}+`;
  for (let b = (a + 1) as SeasonNo; b <= 99; b++) Season[`Range${a}_${b}`] = `S${a}-S${b}`;
}

/** Endstate Matrix runs, a cycle a version: MatrixVersion.V3_2 reads "Matrix 3.2"; a run in several versions has a
 *  tag for each. In every run of a name it takes that name's one tag instead: Endstate from 3.2 on, DoubledPawns
 *  its 3.0-3.1 runs; the Endstate tag also stands where the run is unknown */
type RunVersion = Exclude<keyof typeof Version, `${string}_x`>;
export type MatrixVersion = `Matrix ${string}` | "Endstate Matrix" | "Doubled Pawns Matrix";
export const MatrixVersion = { Endstate: "Endstate Matrix", DoubledPawns: "Doubled Pawns Matrix" } as
  Record<RunVersion | "Endstate" | "DoubledPawns", MatrixVersion>;
for (const [k, v] of Object.entries(Version)) {
  if (!k.endsWith("_x")) MatrixVersion[k as RunVersion] = `Matrix ${v}`;
}

/** how long an event runs, and what it has you do */
export enum EventType {
  Permanent = "permanent event",
  Limited = "limited event",
  Login = "login event",
  Commission = "commission event",
  Combat = "combat event",
  Leisure = "leisure event",
  Platforming = "platforming event",
  Exploration = "exploration event",
  Newcomer = "newcomer event",
  Roguelike = "roguelike event",
  EchoDuel = "echo duel",
}

/** a quest: a main one by its chapter and act, or its kind */
export enum Quest {
  /** a main quest whose act is unknown: one whose act is known takes only the act */
  Main = "main quest",
  PrologueAct1 = "Prologue Act 1",
  PrologueAct2 = "Prologue Act 2",
  Ch1Act1 = "Ch.1 Act 1",
  Ch1Act2 = "Ch.1 Act 2",
  Ch1Act3 = "Ch.1 Act 3",
  Ch1Act4 = "Ch.1 Act 4",
  Ch1Act5 = "Ch.1 Act 5",
  Ch1Act6 = "Ch.1 Act 6",
  Ch1Act7 = "Ch.1 Act 7",
  Ch1Act8 = "Ch.1 Act 8",
  Ch1Interlude = "Ch.1 interlude",
  Ch2Prologue = "Ch.2 Prologue",
  Ch2Act1 = "Ch.2 Act 1",
  Ch2Act2 = "Ch.2 Act 2",
  Ch2Act3 = "Ch.2 Act 3",
  Ch2Act4 = "Ch.2 Act 4",
  Ch2Act5 = "Ch.2 Act 5",
  Ch2Act6 = "Ch.2 Act 6",
  Ch2Act7 = "Ch.2 Act 7",
  Ch2Act8 = "Ch.2 Act 8",
  Ch2Act9 = "Ch.2 Act 9",
  Ch2Act10 = "Ch.2 Act 10",
  Ch2Act11 = "Ch.2 Act 11",
  Ch2Act12 = "Ch.2 Act 12",
  Ch2Afterstory = "Ch.2 afterstory",
  Ch2Segue = "Ch.2 segue",
  Ch3Prologue = "Ch.3 Prologue",
  Ch3Act1 = "Ch.3 Act 1",
  Ch3Act2 = "Ch.3 Act 2",
  Ch3Act3 = "Ch.3 Act 3",
  Ch3Act4 = "Ch.3 Act 4",
  Ch3Act5 = "Ch.3 Act 5",
  Ch3Afterstory = "Ch.3 afterstory",
  Ch3Segue = "Ch.3 segue",
  Ch4Act1 = "Ch.4 Act 1",
  Ch4Act2 = "Ch.4 Act 2",
  Ch4Act3 = "Ch.4 Act 3",
  Ch4Act4 = "Ch.4 Act 4",
  Ch4Act5 = "Ch.4 Act 5",
  Ch4Segue = "Ch.4 segue",
  Ch5Act1 = "Ch.5 Act 1",
  Companion = "companion quest",
  Daily = "daily quest",
}

export enum MusicType {
  Ep = "EP",
  Ost = "OST album",
  Single = "single",
  Remix = "remix album",
  Track = "track",
  Radio = "radio song",
}

/** an album a track is on */
export enum Album {
  BeneathFrostlands = "Beneath Frostlands, the Startorch Burns",
  CiacconaSSong = "Ciaccona's Song",
  DawnBreaks = "Dawn Breaks",
  DawnOverTheRuins = "Dawn over the Ruins",
  DuplicitousTower = "Duplicitous Tower",
  Ego = "Ego",
  FlyTowardSpring = "Fly Toward Spring",
  IntoTheDepths = "Into the Depths",
  OdeToHsinAndMoon = "Ode to Hsin and Moon",
  SheWhoDefiesAllMeasures = "She Who Defies All Measures",
  SleeplessJubilation = "Sleepless Jubilation",
  StarsIntertwinedMusicCollection = "Stars Intertwined Music Collection, Vol.1",
  ThawOfEons = "Thaw of Eons",
  TheNightTheStarsLeftNoTrail = "The Night the Stars Left No Trail",
  ToTheNewWorld = "To the New World",
  UnendingVerses = "Unending Verses",
}

export enum ExploreType {
  Collectable = "collectable",
  Critter = "critter",
  Puzzle = "puzzle",
  Minigame = "minigame",
}

export enum MaterialType {
  EnemyDrop = "enemy drop",
  BossDrop = "boss drop",
  WeeklyBossDrop = "weekly boss",
  Specialty = "specialty",
  ForgeryDrop = "Forgery",
  SynthesisMaterial = "Synthesis",
  ResonatorExp = "Resonator EXP",
  WeaponExp = "weapon EXP",
  EchoExp = "Echo EXP",
  EchoModding = "Echo modding",
  EchoTuning = "Echo tuning",
}

export enum CraftType {
  Dish = "dish",
  Medicine = "medicine",
  BuffItem = "buff item",
  Gadget = "gadget",
  Processed = "processed",
}

export enum StatType {
  Panel = "panel",
  BuffStat = "buff",
  Niche = "niche",
  Bar = "bar",
  TargetSide = "target-side",
}

export enum MechanicType {
  Tune = "Tune",
  TuneBreakResponse = "Tune Break response",
  Combat = "combat",
  CombatTech = "combat tech",
  Gauge = "gauge",
  Kit = "kit",
}

export enum CollabType {
  AnimeCrossover = "anime crossover",
  GameCrossover = "game crossover",
  Food = "food",
  Phones = "phones",
  Fashion = "fashion",
  Cinema = "cinema",
  Earphones = "earphones",
  Music = "music",
  Peripherals = "peripherals",
  Trains = "trains",
}

/** what part of the look a cosmetic changes */
export enum CosmeticType {
  Outfit = "outfit",
  Accessory = "accessory",
  WeaponProjection = "weapon projection",
  Glider = "glider",
  BikeLivery = "bike livery",
  ChassisMod = "chassis mod",
  BikeAccessory = "bike accessory",
  GarageTheme = "garage theme",
  Sticker = "sticker",
  Avatar = "avatar",
  ChatTheme = "chat theme",
  SelfiePose = "selfie pose",
  SelfieExpression = "selfie expression",
  PhotoFrame = "photo frame",
  Instrument = "instrument",
}

/** a collab run in one country only */
export enum Country {
  Cn = "CN exclusive",
  Jp = "JP exclusive",
  Kr = "KR exclusive",
}

/** where a currency comes from */
export enum Source {
  Convene = "Convene",
  ConveneExchange = "Convene exchange",
  Fishing = "fishing",
}

/** every family of tags, by name (the dev menu lists them) */
export const TAG_FAMILIES = {
  Kind, Element, WeaponType, Stars, WeaponClass, EchoClass, SkillType, EchoTrait, ResonatorTrait, SkillTrait,
  CharacterTrait, Misc, Body, Resonator, OriginRegion, LivingRegion, BannerCount, MapRegion, Version, Year, Endgame,
  Season, MatrixVersion, EventType, Quest, MusicType, Album, ExploreType, MaterialType, CraftType, StatType,
  MechanicType, CollabType, CosmeticType, Country, Source,
} as const;
const ENUMS = Object.values(TAG_FAMILIES);

export type Tag = Kind | Element | WeaponType | Stars | WeaponClass | EchoClass | SkillType | EchoTrait |
  ResonatorTrait | SkillTrait | CharacterTrait | Misc | Body | Resonator | OriginRegion | LivingRegion | BannerCount |
  MapRegion | Version | Year | Endgame | Season | MatrixVersion | EventType | Quest | MusicType | Album | ExploreType |
  MaterialType | CraftType | StatType | MechanicType | CollabType | CosmeticType | Country | Source;

/** each tag's enum, so a tag tells its kind by its value alone */
export const ENUM_OF = new Map<string, object>();
for (const e of ENUMS) {
  for (const tag of Object.values(e) as string[]) {
    if (ENUM_OF.has(tag)) throw new Error(`the tag "${tag}" is in two enums`);
    ENUM_OF.set(tag, e);
  }
}
