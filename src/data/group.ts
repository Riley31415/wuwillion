// the groups things are asked among, each a section of the dev menu's Answers tab: a thing may be in several
export enum Group {
  Sonata = "Sonata",
  Action = "Action",
  ActionType = "Action Type",
  ResonatorArchetype = "Resonator Archetype",
  OutroEffect = "Outro Effect",
  OptimizationTechnique = "Optimization Technique",
  MapRegion = "Map Region",
  WastesToken = "Wastes Token",
  TowerSeason = "Tower Season",
  WastesSeason = "Wastes Season",
  MatrixSeason = "Matrix Season",
  Version = "Version",
  DamageType = "Damage Type",
  Debuff = "Debuff",
  ResonatorStat = "Resonator Stat",
  EnemyStat = "Enemy Stat",
  Event = "Event",
  EventType = "Event Type",
  Quest = "Quest",
  QuestType = "Quest Type",
  Song = "Song",
  GameMode = "Game Mode",
  Subregion = "Subregion",
  Currency = "Currency",
  /** bought with real money in the shop: Lunite, passes, packs and paid cosmetics */
  MoneyPurchase = "Money Purchase",
  Utility = "Utility",
  Craftable = "Craftable",
  Synthesizable = "Synthesizable",
  Food = "Food",
  Collaboration = "Collaboration",
  Npc = "Npc",
  Faction = "Faction",
  Collectable = "Collectable",
  /** a box opened from the backpack: echo boxes, material boxes, weapon chests */
  SupplyPack = "Supply Pack",
  Puzzle = "Puzzle",
  Minigame = "Minigame",
  Material = "Material",
  Domain = "Domain",
  /** every look: skins, outfits, projections, phantoms, vehicle parts; its kind is its Cosmetic Type parent */
  Cosmetic = "Cosmetic",
  VisualForm = "Visual Form",
  Banner = "Banner",
  Passive = "Weapon Passive",
  VersionTitle = "Version Title",
  Companion = "Companion",

  /** what a Resonator is, each a thing owning its Resonators: its element, stars, body model and traits
   *  (resonator-attributes.ts, resonator-rarities.ts, resonator-models.ts, resonator-traits.ts) */
  ResonatorType = "Resonator Type",
  /** what a weapon is, each a thing owning its weapons: its type (with the Resonators who use it), stars and
   *  banner (weapon-types.ts, weapon-rarities.ts) */
  WeaponType = "Weapon Type",

  // every Resonator, and every weapon
  Resonator = "Resonator",
  Weapon = "Weapon",

  // every enemy, its echo, Phantom and Nightmare forms
  Enemy = "Enemy",
  // Enemy Type: each cost, class and echo trait a thing owning its enemies (enemy-types.ts)
  EnemyType = "Enemy Type",

  // Material Type: where a material comes from, each a thing owning its materials (material-types.ts)
  MaterialType = "Material Type",
  // Cosmetic Type: what kind of look a cosmetic is, each a thing owning its cosmetics (cosmetic-types.ts)
  CosmeticType = "Cosmetic Type",
}
