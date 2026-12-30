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
  /** the gauges and counts a Resonator builds up and spends */
  ForteResource = "Forte Resource",
  ResonatorStat = "Resonator Stat",
  EnemyStat = "Enemy Stat",
  /** the events, game modes and domains; which it is, its Activity Type parent */
  Activity = "Activity",
  ActivityType = "Activity Type",
  Quest = "Quest",
  QuestType = "Quest Type",
  Song = "Song",
  Subregion = "Subregion",
  Currency = "Currency",
  /** the shop's passes, packs and Lunite top-ups */
  Bundle = "Bundle",
  /** what you find and do in the open world: collectables, puzzles, minigames, utilities; its kind is its Exploration
   *  Type parent */
  Exploration = "Exploration",
  /** what is made or bought to be used up: Synthesis's potions, sprays and tablets, a Resonator's Wavebands */
  Consumable = "Consumable",
  /** Cooking's dishes; the ingredients they take are Materials */
  Food = "Food",
  Collaboration = "Collaboration",
  Npc = "Npc",
  Faction = "Faction",
  /** the people and sites around the game: theorycrafters, speedrunners, content creators, Kuro's staff, tool sites;
   *  what each is known for is a Community Type parent */
  CommunityMember = "Community Member",
  /** the kinds of trailer, post, art and campaign that promote the game */
  MarketingMaterial = "Marketing Material",
  /** a box opened from the backpack: echo boxes, material boxes, weapon chests */
  SupplyPack = "Supply Pack",
  Material = "Material",
  /** every look: skins, outfits, projections, phantoms, vehicle parts; its kind is its Cosmetic Type parent */
  Cosmetic = "Cosmetic",
  VisualForm = "Visual Form",
  Banner = "Banner",
  Passive = "Weapon Passive",
  VersionTitle = "Version Title",

  /** what a Resonator is, each a parent of its Resonators: its stars, body model and traits */
  ResonatorType = "Resonator Type",
  /** each a parent of its Resonators and enemies */
  Element = "Element",
  /** what a weapon is, each a parent of its weapons: its type (with the Resonators who use it), stars and banner */
  WeaponType = "Weapon Type",

  // every Resonator, and every weapon
  Resonator = "Resonator",
  Weapon = "Weapon",

  // every enemy, its echo, Phantom and Nightmare forms
  Enemy = "Enemy",
  // Enemy Type: each cost, class and echo trait a parent of its enemies
  EnemyType = "Enemy Type",

  // Cosmetic Type: what kind of look a cosmetic is, each a parent of its cosmetics
  CosmeticType = "Cosmetic Type",
  // Item Type: what kind of item a thing is (a flower), each a parent of those things
  ItemType = "Item Type",
  // Item Source: where an item comes from (a boss, Synthesis), each a parent of its items
  ItemSource = "Item Source",
  // Exploration Type: what kind of exploration one is (a puzzle), each a parent of its things
  ExplorationType = "Exploration Type",
  // NPC Type: what kind of NPC one is (a companion), each a parent of its NPCs
  NpcType = "NPC Type",
  // Community Type: what a community member is known for, each a parent of them
  CommunityType = "Community Type",
}

/** groups whose things only say what a thing counts as, as a group does: never told in an explanation */
export const UNTOLD: Group[] = [Group.ItemSource];

/** whose a group's things are: an answer's explanation names its parents of these groups (a passive's weapon) */
export const OWNERS: Partial<Record<Group, Group[]>> = {
  [Group.Passive]: [Group.Weapon],
  [Group.Weapon]: [Group.Resonator],
  [Group.Action]: [Group.Resonator],
  [Group.Debuff]: [Group.Resonator],
  [Group.ForteResource]: [Group.Resonator],
  [Group.OutroEffect]: [Group.Resonator],
  [Group.VisualForm]: [Group.Resonator],
  [Group.Cosmetic]: [Group.Resonator, Group.Enemy, Group.WeaponType, Group.Collaboration, Group.Quest, Group.Activity,
    Group.Exploration, Group.MatrixSeason, Group.CosmeticType],
  [Group.Activity]: [Group.Version, Group.ActivityType],
  [Group.VersionTitle]: [Group.Version],
  // what it is for, then who upgrades with it and what drops it
  [Group.Material]: [Group.ItemType, Group.WeaponType, Group.Enemy],
  [Group.Quest]: [Group.MapRegion],
  [Group.Subregion]: [Group.MapRegion],
  [Group.Faction]: [Group.MapRegion],
  [Group.Exploration]: [Group.MapRegion],
  [Group.Npc]: [Group.Faction, Group.Resonator],
  [Group.Song]: [Group.Song],
};
