// the groups things are asked among, each a section of the dev menu's Answers tab: a thing is in one, its file's
export enum Group {
  Sonata = "Sonata",
  Action = "Action",
  ActionType = "Action Type",
  /** how much DMG Multiplier an attack deals, each a thing owning its attacks */
  MotionValue = "Motion Value",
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
  Food = "Food",
  Collaboration = "Collaboration",
  Npc = "Npc",
  Faction = "Faction",
  KuroEmployee = "Kuro Employee",
  /** theorycrafters, speedrunners and content creators: what each is known for, the Community Type things own */
  CommunityMember = "Community Member",
  ToolSite = "Tool Site",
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
  // Item Type: what a thing counts as past its own group, each a thing owning those things (item-types.ts)
  ItemType = "Item Type",
  // Community Type: what a community member is known for, each a thing owning them (community.ts)
  CommunityType = "Community Type",
}

/** groups whose things only say what a thing counts as, as a group does: never told in an explanation */
export const UNTOLD: Group[] = [Group.ItemType];

/** whose a group's things are: an answer's explanation names its parents of these groups (a passive's weapon) */
export const OWNERS: Partial<Record<Group, Group[]>> = {
  [Group.Passive]: [Group.Weapon],
  [Group.Weapon]: [Group.Resonator],
  [Group.Action]: [Group.Resonator],
  [Group.Debuff]: [Group.Resonator],
  [Group.OutroEffect]: [Group.Resonator],
  [Group.VisualForm]: [Group.Resonator],
  [Group.Companion]: [Group.Resonator],
  [Group.Cosmetic]: [Group.Resonator, Group.Enemy],
  [Group.Quest]: [Group.Resonator],
  [Group.Subregion]: [Group.MapRegion],
  [Group.Faction]: [Group.MapRegion],
  [Group.Puzzle]: [Group.MapRegion],
  [Group.Minigame]: [Group.MapRegion],
  [Group.Collectable]: [Group.MapRegion],
  [Group.Npc]: [Group.Faction],
  [Group.Song]: [Group.Song],
};
