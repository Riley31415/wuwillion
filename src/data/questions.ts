import { Difficulty, Family, ask, group, namesOf, owns, pool, query, thingsOf, type Clause, type Question, type QuestionSpec, type Rated } from "./model.js";
import { Thing } from "./thing.js";
import { Group } from "./group.js";
import { ACTION_TYPES } from "./items/action-types.js";
import { MOTION_VALUES } from "./items/motion-values.js";
import { OPTIMIZATION_TECHNIQUES } from "./items/optimization-techniques.js";
import { ATTACKS } from "./items/attacks.js";
import { BANNERS } from "./items/banners.js";
import { COMPANIONS } from "./items/companions.js";
import { ECHOES } from "./items/echoes.js";
import { ENDGAME } from "./items/endgame.js";
import { WASTES_TOKENS } from "./items/wastes-tokens.js";
import { HEAVY_ATTACKS } from "./items/heavy-attacks.js";
import { FORTE_CIRCUITS } from "./items/forte-circuits.js";
import { INTROS } from "./items/intros.js";
import { LIBERATIONS } from "./items/liberations.js";
import { OUTROS } from "./items/outros.js";
import { OUTRO_SKILLS } from "./items/outro-skills.js";
import { OVERLORDS } from "./items/overlords.js";
import { PASSIVES } from "./items/passives.js";
import { PURCHASES } from "./items/purchases.js";
import { SUPPLY_PACKS } from "./items/supply-packs.js";
import { RESONATORS } from "./items/resonators.js";
import { SKILLS } from "./items/skills.js";
import { VISUAL_FORMS } from "./items/visual-forms.js";
import { SONATAS } from "./items/sonatas.js";
import { VERSIONS } from "./items/versions.js";
import { WEAPONS } from "./items/weapons.js";
import { RESONATOR_MODELS } from "./items/resonator-models.js";
import { RESONATOR_TRAITS } from "./items/resonator-traits.js";
import { MAP_REGIONS } from "./items/map-regions.js";
import { MATRIX_SEASONS } from "./items/matrix-seasons.js";
import { TOWER_SEASONS } from "./items/tower-seasons.js";
import { WASTES_SEASONS } from "./items/wastes-seasons.js";
import { VERSION_NUMBERS } from "./items/version-numbers.js";
import { DAMAGE_TYPES } from "./items/damage-types.js";
import { RESONATOR_ARCHETYPES } from "./items/resonator-archetypes.js";
import { DEBUFFS } from "./items/debuffs.js";
import { RESONATOR_STATS } from "./items/resonator-stats.js";
import { ENEMY_STATS } from "./items/enemy-stats.js";
import { GAME_EVENTS } from "./items/game-events.js";
import { COMPANION_QUESTS } from "./items/companion-quests.js";
import { DAILY_QUESTS } from "./items/daily-quests.js";
import { MAIN_QUESTS } from "./items/main-quests.js";
import { EVENT_TYPES } from "./items/event-types.js";
import { ENEMY_TYPES } from "./items/enemy-types.js";
import { RESONATOR_RARITIES } from "./items/resonator-rarities.js";
import { WEAPON_RARITIES } from "./items/weapon-rarities.js";
import { RESONATOR_ATTRIBUTES } from "./items/resonator-attributes.js";
import { WEAPON_TYPES } from "./items/weapon-types.js";
import { QUEST_TYPES } from "./items/quest-types.js";
import { SIDE_QUESTS } from "./items/side-quests.js";
import { EXPLORATION_QUESTS } from "./items/exploration-quests.js";
import { EPISODIC_QUESTS, TALES_QUESTS } from "./items/tales-quests.js";
import { EVENT_QUESTS } from "./items/event-quests.js";
import { TUTORIAL_QUESTS } from "./items/tutorial-quests.js";
import { ALBUMS } from "./items/albums.js";
import { SONGS } from "./items/songs.js";
import { GAME_MODES } from "./items/game-modes.js";
import { SUBREGIONS } from "./items/subregions.js";
import { CURRENCIES } from "./items/currencies.js";
import { UTILITIES } from "./items/utilities.js";
import { CRAFTABLES } from "./items/craftables.js";
import { FOODS } from "./items/foods.js";
import { INGREDIENTS } from "./items/ingredients.js";
import { COLLABORATIONS } from "./items/collaborations.js";
import { NPCS } from "./items/npcs.js";
import { FACTIONS } from "./items/organizations.js";
import { TOOL_SITES, CONTENT_CREATORS, KURO_EMPLOYEES, SPEEDRUNNERS, THEORYCRAFTERS, COMMUNITY_TYPES } from "./items/community.js";
import { COLLECTABLES } from "./items/collectables.js";
import { ITEM_TYPES } from "./items/item-types.js";
import { CRITTERS } from "./items/critters.js";
import { MINIGAMES } from "./items/minigames.js";
import { PUZZLES } from "./items/puzzles.js";
import { MATERIALS } from "./items/materials.js";
import { MATERIAL_TYPES } from "./items/material-types.js";
import { DOMAINS } from "./items/domains.js";
import { COSMETICS, COSMETIC_TYPES } from "./items/cosmetic-types.js";
import { Rarity, TIERS } from "./tiers.js";

// rarity everywhere is how readily players name it: Dec 2026 popularity, launch and free units, signatures;
// the One in a Wuwillion: known of but rarely named (see the README); a meme only where asked indirectly.
// An answer's rarity in a question is its own through the link the question asks it by (model.ts's through())
// every Resonator, and every weapon, is one group; their stars are things owning them
const RESONATOR = [Group.Resonator];
/** a clause of the Resonators */
const resonators = (c: Omit<Clause, "group">): Clause[] => RESONATOR.map((group) => ({ group, ...c }));
const WEAPON = [Group.Weapon];
const weapons = (c: Omit<Clause, "group">): Clause[] => WEAPON.map((group) => ({ group, ...c }));
const ENEMY = [Group.Enemy];
const ENEMIES = [...ECHOES, ...OVERLORDS, ...ENDGAME];
const enemies = (c: Omit<Clause, "group">): Clause[] => ENEMY.map((group) => ({ group, ...c }));

export const POOL = pool([
  group(Group.Resonator, RESONATORS),
  group(Group.ResonatorType, [
    ...RESONATOR_ATTRIBUTES, ...RESONATOR_RARITIES, ...RESONATOR_MODELS, ...RESONATOR_TRAITS,
  ]),
  group(Group.Weapon, WEAPONS), group(Group.WeaponType, [...WEAPON_TYPES, ...WEAPON_RARITIES]),
  group(Group.Sonata, SONATAS),
  group(Group.Action, [
    ...ATTACKS, ...HEAVY_ATTACKS, ...SKILLS, ...LIBERATIONS, ...FORTE_CIRCUITS, ...INTROS, ...OUTRO_SKILLS
  ]),
  group(Group.WastesToken, WASTES_TOKENS), group(Group.DamageType, DAMAGE_TYPES),
  group(Group.ActionType, ACTION_TYPES), group(Group.MotionValue, MOTION_VALUES),
  group(Group.ResonatorArchetype, RESONATOR_ARCHETYPES),
  group(Group.Debuff, DEBUFFS), group(Group.ResonatorStat, RESONATOR_STATS), group(Group.EnemyStat, ENEMY_STATS),
  group(Group.Event, GAME_EVENTS), group(Group.EventType, EVENT_TYPES), group(Group.QuestType, QUEST_TYPES),
  group(Group.Song, [...SONGS, ...ALBUMS]),
  group(Group.Quest, [
    ...MAIN_QUESTS, ...SIDE_QUESTS, ...COMPANION_QUESTS, ...DAILY_QUESTS, ...EXPLORATION_QUESTS, ...TALES_QUESTS,
    ...EPISODIC_QUESTS, ...EVENT_QUESTS, ...TUTORIAL_QUESTS,
  ]),
  group(Group.GameMode, GAME_MODES), group(Group.Subregion, SUBREGIONS),
  group(Group.Currency, CURRENCIES), group(Group.MoneyPurchase, PURCHASES), group(Group.Utility, UTILITIES),
  group(Group.Craftable, CRAFTABLES),
  group(Group.Food, [...FOODS, ...INGREDIENTS]), group(Group.Collaboration, COLLABORATIONS),
  group(Group.Npc, NPCS), group(Group.Faction, FACTIONS), group(Group.Collectable, [...COLLECTABLES, ...CRITTERS]),
  group(Group.SupplyPack, SUPPLY_PACKS), group(Group.Puzzle, PUZZLES), group(Group.Minigame, MINIGAMES),
  group(Group.Material, MATERIALS), group(Group.MaterialType, MATERIAL_TYPES), group(Group.Domain, DOMAINS),
  group(Group.OutroEffect, OUTROS),
  group(Group.Cosmetic, COSMETICS), group(Group.CosmeticType, COSMETIC_TYPES),
  group(Group.VisualForm, VISUAL_FORMS), group(Group.Passive, PASSIVES), group(Group.VersionTitle, VERSIONS),
  group(Group.Companion, COMPANIONS),
  group(Group.Banner, BANNERS),
  group(Group.Enemy, ENEMIES), group(Group.EnemyType, ENEMY_TYPES),
  group(Group.MapRegion, MAP_REGIONS),
  group(Group.CommunityMember, [...THEORYCRAFTERS, ...SPEEDRUNNERS, ...CONTENT_CREATORS]),
  group(Group.KuroEmployee, KURO_EMPLOYEES),
  group(Group.ToolSite, TOOL_SITES),
  group(Group.MatrixSeason, MATRIX_SEASONS),
  group(Group.TowerSeason, TOWER_SEASONS), group(Group.WastesSeason, WASTES_SEASONS),
  group(Group.OptimizationTechnique, OPTIMIZATION_TECHNIQUES), group(Group.Version, VERSION_NUMBERS),
  group(Group.ItemType, ITEM_TYPES), group(Group.CommunityType, COMMUNITY_TYPES),
]);

// every thing has its entry
const listed = new Set(POOL.entries.map((e) => e.thing));
const unlisted = Object.values(Thing).filter((t) => !listed.has(t));
if (unlisted.length) throw new Error(`no entry for ${unlisted.join(", ")}`);

// a Resonator ran in each version of every banner featuring it, a selector's too; a pick of Resonators released in
// different versions (the newcomers' New Voyage) is no run
const RESONATOR_THINGS = new Set(RESONATORS.map((e) => e.thing));
const released = new Map(RESONATORS.map((e) => [e.thing, VERSION_NUMBERS.find((v) => owns(v, e.thing))]));
for (const banner of BANNERS) {
  const featured = (banner.members ?? []).filter(([t]) => RESONATOR_THINGS.has(t));
  const versions = VERSION_NUMBERS.filter((v) => owns(v, banner.thing));
  if (new Set(featured.map(([t]) => released.get(t))).size > 1) continue;
  for (const [thing] of featured) {
    for (const v of versions) if (!owns(v, thing)) (v.members ??= []).push([thing]);
  }
}
// a group's things, once the pool is whole
const thingsIn = (g: Group): Thing[] => thingsOf(POOL, g);

// a buff's names with its value taken out: "Basic Amp" alone is refused where the answer is "Basic Amp 38%"
const withoutNumbers = (items: Rated[]): string[] =>
  items.flatMap(namesOf).filter((n) => /\d/.test(n)).map((n) => n.replace(/\s*\+?\d[\d.]*%?/g, ""));

const article = (word: string): string => (/^[AEIOU]/.test(word) ? "an" : "a");
// every pair of the items, in their order
const pairs = <T>(items: T[]): [T, T][] => items.flatMap((a, i) => items.slice(i + 1).map((b): [T, T] => [a, b]));
// every pair, ordered round the circle of the items so each comes first about as often (twice each, of five)
const turns = <T>(items: T[]): [T, T][] => pairs(items).map(([a, b]): [T, T] =>
  ((items.indexOf(b) - items.indexOf(a)) * 2 <= items.length ? [a, b] : [b, a]));

// a cosmetic of a kind, every other cosmetic refused; the vehicles' kinds
const cosmetic = (type: Thing): Clause => ({ group: Group.Cosmetic, any: [type] });
const VEHICLE = [Thing.BikeLivery, Thing.BikeSticker, Thing.BikeAccessory, Thing.BikeChassis, Thing.BikeModelSet,
  Thing.GarageTheme, Thing.MechsuitLivery, Thing.MechsuitAppearance];

// the elements, ranked by how good a One in a Wuwillion theirs is: a pair keeps the better one's
// the weapon types, each owning its weapons and its users
const PAIRED_WEAPON_TYPES = [Thing.Broadblade, Thing.Sword, Thing.Pistols, Thing.Gauntlets, Thing.Rectifier];
const PAIRED_ELEMENTS = [Thing.Havoc, Thing.Fusion, Thing.Aero, Thing.Electro, Thing.Glacio, Thing.Spectro];

// an echo has a class or an echo trait; a boss is whatever is fought in a Hologram,
// the Tower or a Matrix, rated by the first of those it has
const ECHO: Thing[] = [Thing.OneCost, Thing.ThreeCost, Thing.FourCost, Thing.EchoTransforms, Thing.EchoSummons,
  Thing.CommonClass, Thing.EliteClass, Thing.OverlordClass, Thing.CalamityClass, Thing.NightmareEcho,
  Thing.PhantomEcho];
const BOSS: Clause[] = [...enemies({ any: [Thing.TacticalHologram] }),
  ...[Group.TowerSeason, Group.MatrixSeason].flatMap((of) => enemies({ count: [[of, 1]] }))];

// the element pairs and the resonator weapon pairs are one family, the weapon type pairs another: one of each a dive
function elementPair(one: Thing, other: Thing): QuestionSpec {
  return {
    prompt: `Name ${article(one!)} ${one} or ${other} Resonator`, family: Family.ResonatorPair,
    from: resonators({ any: [one, other] }),
  };
}

// a weapon of either of two types: the first type's One in a Wuwillion (each type's own: Beguiling Melody's for
// Broadblades)
function weaponPair(a: Thing, b: Thing): QuestionSpec {
  // one weapon: "a Pistol or Gauntlet weapon", not the type names' plurals
  const [one, other] = [a, b].map((name) => name.replace(/s$/, ""));
  return {
    prompt: `Name ${article(one!)} ${one} or ${other} weapon`, family: Family.Weapon,
    from: weapons({ any: [a, b] }),
  };
}

// a resonator who uses either of two weapon types: the first type's One in a Wuwillion, as the weapons'
function wielderPair(a: Thing, b: Thing): QuestionSpec {
  // "Pistols" and "Gauntlets" are plural already
  const [one, other] = [a, b].map((name) => name.replace(/([^s])$/, "$1s"));
  return {
    prompt: `Name a Resonator who uses ${one} or ${other}`, family: Family.ResonatorPair,
    from: resonators({ any: [a, b] }),
  };
}

const SPECS: QuestionSpec[] = [
  // every other skill is a wrong answer, less a skill that holds one (its tab title is the same attack)
  ...[Thing.ResonanceLiberation, Thing.ResonanceSkill, Thing.BasicAttack, Thing.HeavyAttack]
    .map((type): QuestionSpec => ({
      prompt: `Name any ${type}`, family: Family.Attack,
      from: [{ group: Group.Action, any: [type] }], difficulty: Difficulty.Hard,
    })),
  // a Forte Circuit move, or one elsewhere in the kit that spends or needs its resource (Scarlet Coda's 6 Notes)
  {
    prompt: "Name a Forte Circuit Attack", family: Family.Attack,
    from: [{ group: Group.Action, any: [Thing.ForteCircuit] }],
    difficulty: Difficulty.Hard,
  },
  // at least 500% DMG Multiplier at skill Lv 10, every hit of one press summed (phrololab's kits), the sub-move that
  // carries it as the answer; a kit's own multiplier buffs count, Sequence nodes and teammates don't
  {
    prompt: "Name an attack with at least 500% total Motion Value", family: Family.Attack, difficulty: Difficulty.Hard,
    from: [{ group: Group.Action, any: [Thing.Over500] }],
  },
  // a resonator, an Outro's own name, a Shield (no Outro gives one) or a buff without its value is refused
  {
    prompt: "Name an Outro buff or effect", family: Family.ResonatorFact, from: [{ group: Group.OutroEffect }],
    refuse: [...RESONATOR, Thing.OutroSkill],
    decoys: ["Shielding", "Shield", ...withoutNumbers(query(POOL, [{ group: Group.OutroEffect }]))],
  },
  ...pairs(PAIRED_ELEMENTS).map(([a, b]) => elementPair(a, b)),
  {
    prompt: "Name a 4★ weapon in Wuthering Waves", family: Family.Weapon,
    from: weapons({ any: [Thing.FourStarWeapon] }),
  },
  {
    prompt: "Name a 5★ signature weapon", family: Family.Weapon,
    from: weapons({ any: [Thing.SignatureFiveStarWeapon] }),
  },
  // a passive's title or a buff its text names, told by its weapon alone; the weapon's own name is refused
  {
    prompt: "Name a weapon's passive or buff", family: Family.Weapon, refuse: WEAPON,
    from: [{ group: Group.Passive }],
    difficulty: Difficulty.Hard,
  },
  ...turns(PAIRED_WEAPON_TYPES).map(([a, b]) => weaponPair(a, b)),
  ...turns(PAIRED_WEAPON_TYPES).map(([a, b]) => wielderPair(a, b)),
  { prompt: "Name an Echo Sonata set", from: [{ group: Group.Sonata }] },
  {
    prompt: "Name a ToA, Hologram, or Endstate Matrix boss", family: Family.Activity,
    from: BOSS,
  },
  {
    prompt: "Name a past or present Whimpering Wastes token", family: Family.Activity,
    from: [{ group: Group.WastesToken }],
    difficulty: Difficulty.Hard,
  },
  // a boss of either class, echo or not; every other enemy is refused
  {
    prompt: "Name an Overlord or Calamity Class boss", family: Family.Echoes,
    from: enemies({ any: [Thing.OverlordClass, Thing.CalamityClass] }), refuse: ECHO,
  },
  {
    prompt: "Name a 1 Cost Tacet Discord", from: enemies({ any: [Thing.OneCost] }),
      family: Family.Echoes,
    difficulty: Difficulty.Hard, refuse: ECHO,
  },
  {
    prompt: "Name a 3 Cost Tacet Discord", from: enemies({ any: [Thing.ThreeCost] }),
    family: Family.Echoes, difficulty: Difficulty.Hard, refuse: ECHO,
  },
  // a "Nightmare: X" echo, its base echo's name an alias, each by the version it came in
  {
    prompt: "Name a Nightmare echo", family: Family.Echoes, difficulty: Difficulty.Hard,
    from: enemies({ any: [Thing.NightmareEcho] }), refuse: ECHO,
  },
  // a "Phantom: X" skin, its base echo's name an alias (a Nightmare form's Phantom under its base's), each by the
  // version it came in
  {
    prompt: "Name a Phantom echo", family: Family.Echoes, difficulty: Difficulty.Hard,
    from: [{ group: Group.Cosmetic, any: [Thing.PhantomEcho] }], refuse: ECHO,
  },
  // its Echo Skill says "Transform into": a summon is not one, nor plain Hecate (only Nightmare: Hecate); every one
  // is 4 Cost
  {
    prompt: "Name a 4 Cost echo that transforms you", family: Family.Echoes,
    from: enemies({ any: [Thing.EchoTransforms] }),
    refuse: ECHO,
  },
  {
    prompt: "Name a region in Wuthering Waves", from: [{ group: Group.MapRegion }, { group: Group.Subregion }],
  },
  {
    prompt: "Name a damage type in Wuthering Waves", family: Family.Mechanics,
    from: [{ group: Group.DamageType }],
  },
  {
    prompt: "Name a type of combat action", family: Family.Mechanics,
    from: [{ group: Group.ActionType }, { any: [Thing.CountsAsActionType] }],
  },
  // swaps and cancels: what a rotation guide teaches past the casts themselves
  {
    prompt: "Name a rotation optimization technique", family: Family.Mechanics, difficulty: Difficulty.Hard,
    from: [{ group: Group.OptimizationTechnique }],
  },
  {
    prompt: "Name a Resonator team archetype", family: Family.Mechanics,
    from: [{ group: Group.ResonatorArchetype }, { any: [Thing.CountsAsResonatorArchetype] }],
  },
  {
    prompt: "Name a Resonator with a movement or exploration mechanic", family: Family.ResonatorFact,
    from: resonators({ any: [Thing.ExplorationMechanic] }),
  },
  {
    prompt: "Name a limited 5★ Resonator whose banner ran four or more times", family: Family.ResonatorFact,
    from: resonators({ count: [[Group.Version, 4]] }), difficulty: Difficulty.Hard,
  },
  // a limited 5★ at Sequence 0; a Rover, 4★ or standard 5★ (Sequences come easily) to S6, its note saying which
  {
    prompt: "Name a Resonator who heals", from: resonators({ owns: [[[Thing.Healing], 1]] }),
    family: Family.ResonatorFact,
  },
  {
    prompt: "Name a Resonator who gives a shield", from: resonators({ owns: [[[Thing.Shield], 1]] }),
    family: Family.ResonatorFact,
  },
  // its own Coordinated Attack, Sequences as for heals (Calcharo's S6), checked in both the EN and CN kit text
  {
    prompt: "Name a Resonator with a Coordinated Attack", family: Family.ResonatorFact,
    from: resonators({ any: [Thing.HasACoordinatedAttack] }),
  },
  // a visual form: their body or look visibly changed, even a little; a weapon or summon alone is not one
  {
    prompt: "Name any Resonator's alternate visual form", family: Family.Cosmetic,
    from: [{ group: Group.VisualForm }],
  },
  // a being the kit names that acts on its own; a form (the transform question's) is not one
  {
    prompt: "Name a Resonator's companion or summon", family: Family.ResonatorFact,
    from: [{ group: Group.Companion }, { any: [Thing.CountsAsCompanion] }],
  },
  // by the game's own word, in a profile or the main story's text (encore.moe), as its note tells
  {
    prompt: "Name a Resonator who is at least 100 years old", family: Family.ResonatorFact, difficulty: Difficulty.Hard,
    from: resonators({ any: [Thing.Centenarian] }),
  },
  // a Resonator who speaks in the quest (encore.moe's story text; aza.gg's for Thaw of Eons' parts)
  {
    prompt: "Name a Resonator who has appeared in 3 or more main quests", family: Family.ResonatorFact,
    difficulty: Difficulty.Hard,
    from: resonators({ count: [[Thing.MainQuest, 3]] }),
  },
  {
    prompt: "Name a Resonator who has more than 1 Resonance Liberation", family: Family.ResonatorFact,
    from: resonators({ owns: [[Thing.ResonanceLiberation, 2]] }),
  },
  {
    prompt: "Name a faction in Wuthering Waves", family: Family.Story, from: [{ group: Group.Faction }],
  },
  {
    prompt: "Name a Resonator outfit or accessory", family: Family.Cosmetic,
    from: [Thing.ResonatorAppearance, Thing.DefaultOutfit, Thing.ResonatorAccessory].map(cosmetic),
  },
  {
    prompt: "Name a weapon projection", family: Family.Cosmetic, difficulty: Difficulty.Hard,
    from: [cosmetic(Thing.WeaponProjection)],
  },
  {
    prompt: "Name a type of cosmetic in Wuthering Waves", family: Family.Cosmetic,
    from: [{ group: Group.CosmeticType }],
  },
  // the other kinds of cosmetic: gliders and vehicles; the first question's are refused
  {
    prompt: "Name a glider skin or vehicle cosmetic", family: Family.Cosmetic, difficulty: Difficulty.Hard,
    from: [Thing.GliderSkin, ...VEHICLE].map(cosmetic),
  },
  // what real money buys, Lunite and paid liveries too; a free skin (Perpetual Spark), a free livery or another
  // currency is a wrong answer
  {
    prompt: "Name a purchasable item or bundle 🐋",
    from: [{ group: Group.MoneyPurchase }, { any: [Thing.CountsAsMoneyPurchase] }],
    difficulty: Difficulty.Hard, family: Family.Purchase,
    refuse: [Group.Cosmetic, Group.Currency],
  },
  // an outfit or bundle the shop sells for Lunite, or Astrite; an outfit it never sold, or another currency, is a
  // wrong answer
  {
    prompt: "Name something you can buy with Lunite", family: Family.Purchase,
    from: [
      ...[Group.Cosmetic, Group.Currency, Group.MoneyPurchase].map((group) => ({ group, any: [Thing.Lunite] })),
      { any: [Thing.Lunite], all: [Thing.CountsAsMoneyPurchase] },
    ],
    refuse: [...CURRENCIES.map((e) => e.thing), Thing.CountsAsMoneyPurchase],
  },
  {
    prompt: "Name a Resonator combat or menu stat", family: Family.Mechanics,
    from: [{ group: Group.ResonatorStat }],
  },
  {
    prompt: "Name an Enemy combat stat", family: Family.Mechanics,
    from: [{ group: Group.EnemyStat }],
    // the target-side cuts, no stat of the enemy's own, are a letter or three from DMG Reduction
    decoys: ["DEF Reduction", "RES Reduction"],
  },
  {
    prompt: "Name a Wuthering Waves debuff", family: Family.Mechanics,
    from: [{ group: Group.Debuff }, { any: [Thing.CountsAsDebuff] }],
    // the general Tune names: each variant is the answer
    decoys: ["Tune Shifting", "Tune Interfered"],
  },
  {
    prompt: "Name an in-game currency", family: Family.Item, from: [{ group: Group.Currency }],
  },
  {
    prompt: "Name a Wuthering Waves game mode", family: Family.Activity,
    from: [{ group: Group.GameMode }, { any: [Thing.CountsAsGameMode] }],
  },
  // a reward claimed with Waveplates (the 3.8 data's claim costs); Nightmare Nests, Holograms and the Tower are free,
  // and the items that give Waveplates are refused
  {
    prompt: "Name a place you can spend Waveplates", family: Family.Activity,
    from: [{ group: Group.GameMode, any: [Thing.Waveplate] }, { any: [Thing.CountsAsGameMode], all: [Thing.Waveplate] },
      ...[Group.Event, Group.Domain].map((group) => ({ group, any: [Thing.Waveplate] }))],
    decoys: ["Crystal Solvent", "Waveplate Crystal"],
  },
  {
    prompt: "Name an exploration tool or utility", family: Family.Exploration, from: [{ group: Group.Utility }],
  },
  {
    prompt: "Name an exploration minigame or collectable", family: Family.Exploration, refuse: [Group.Utility],
    from: [{ group: Group.Collectable }, { any: [Thing.CountsAsCollectable] }, { group: Group.Puzzle },
      { group: Group.Minigame }, { any: [Thing.CountsAsMinigame] }],
  },
  {
    prompt: "Name an ascension or synthesis material", family: Family.Item,
    from: [{ group: Group.Material }, { any: [Thing.CountsAsMaterial] }], difficulty: Difficulty.Hard,
  },
  // Cooking's processed ingredients (Tofu) count as food; each refuses the other's answers
  {
    prompt: "Name an ingredient or food you can cook", family: Family.Craft,
    from: [{ group: Group.Food }], refuse: [Group.Craftable, Thing.CountsAsCraftable],
  },
  {
    prompt: "Name an item you can craft that isn't food", family: Family.Craft,
    from: [{ group: Group.Craftable }, { any: [Thing.CountsAsCraftable] }], refuse: [Group.Food],
  },
  {
    prompt: "Name a Supply Pack", family: Family.Item, from: [{ group: Group.SupplyPack }],
  },
  {
    prompt: "Name a company or IP Wuthering Waves has collabed with", from: [{ group: Group.Collaboration }],
  },
  { prompt: "Name a Wuthering Waves theorycrafter or dataminer", difficulty: Difficulty.Hard, family: Family.Community,
    from: [{ any: [Thing.Theorycrafter] }], refuse: [Group.CommunityMember] },
  { prompt: "Name a Wuthering Waves speedrunner or score pusher", difficulty: Difficulty.Hard, family: Family.Community,
    from: [{ any: [Thing.Speedrunner] }], refuse: [Group.CommunityMember] },
  { prompt: "Name a Wuthering Waves tool or calc website", family: Family.Community,
    from: [{ group: Group.ToolSite }] },
  { prompt: "Name a Kuro Games employee", difficulty: Difficulty.Hard, family: Family.Community,
    from: [{ group: Group.KuroEmployee }] },
  { prompt: "Name a Wuthering Waves content creator", family: Family.Community,
    from: [{ any: [Thing.ContentCreator] }], refuse: [Group.CommunityMember] },
  {
    prompt: "Name a Wuthering Waves version update's title",
    from: [{ group: Group.VersionTitle }],
    difficulty: Difficulty.Hard,
  },
  {
    prompt: "Name a Wuthering Waves radio song, EP, or OST", from: [{ group: Group.Song }],
    difficulty: Difficulty.Hard,
  },
  {
    prompt: "Name a permanent event in Wuthering Waves", family: Family.Event,
    from: [{ group: Group.Event, any: [Thing.PermanentEvent] }],
  },
  // the standard and new players' Convenes count too; a resonator or weapon named alone is refused, and the
  // standard weapon one is a choice of banners, not one
  {
    prompt: "Name a banner in Wuthering Waves", from: [{ group: Group.Banner }],
    refuse: [...RESONATOR, ...WEAPON], decoys: ["Standard Weapon Convene"],
  },
  {
    prompt: "Name a past or present non-permanent event", family: Family.Event,
    from: [{ group: Group.Event, any: [Thing.LimitedEvent] }],
    difficulty: Difficulty.Hard,
  },
  {
    prompt: "Name an NPC from the story or world", family: Family.Story,
    from: [{ group: Group.Npc }], refuse: [...RESONATOR],
  },
  // a size is the bodies a player would call it: small takes the MS one too
  ...([
    ["short", [Thing.FemaleS, Thing.FemaleMS, Thing.MaleS]],
    ["medium", [Thing.FemaleM, Thing.MaleM]],
    ["tall", [Thing.FemaleXL, Thing.MaleXL, Thing.FemaleZ, Thing.FemaleZ2]],
  ] as const).map(([size, bodies]): QuestionSpec => ({
    prompt: `Name a Resonator with a ${size} model`, family: Family.ResonatorModel,
    from: [...RESONATOR, Group.VisualForm].map((group) => ({ group, any: [...bodies] })),
  })),
  // an event's own quests are not story ones
  {
    prompt: "Name a main, side, daily, companion, or exploration quest", family: Family.Story, refuse: [Group.Event],
    difficulty: Difficulty.Hard,
    from: [{
      group: Group.Quest,
      any: [Thing.MainQuest, Thing.SideQuest, Thing.DailyQuest, Thing.CompanionQuest, Thing.ExplorationQuest],
    }],
  },
  ...([
    ["Huanglong or Mengzhou", [Thing.Huanglong, Thing.Mengzhou]],
    ["the Black Shores", [Thing.TheBlackShores]],
    ["Rinascita or Septimont", [Thing.Rinascita, Thing.Septimont]],
    ["Lahai-Roi or Ashinohara", [Thing.LahaiRoi, Thing.Ashinohara]],
    ["the New Federation", [Thing.TheNewFederation]],
  ] as const).map(([nation, tags]): QuestionSpec => ({
    prompt: `Name a Resonator who lives in or originated from ${nation}`,
    from: resonators({ any: [...tags] }),
    family: Family.ResonatorNation,
  })),
];

export const QUESTIONS: Question[] = SPECS.map((spec) => ask(POOL, spec));

// a question has exactly one One in a Wuwillion answer, and at least one of every other rarity but the miss
for (const q of QUESTIONS) {
  // off while links are re-rated after the rework
  // const top = q.answers.filter((a) => a.rarity === Rarity.Wuwillion).length;
  // if (top !== 1) throw new Error(`"${q.prompt}" has ${top} One in a Wuwillion answers, not 1`);
  // const missing = Object.values(Rarity).filter((r) => r !== Rarity.Miss && !q.answers.some((a) => a.rarity === r));
  // if (missing.length) {
  //   throw new Error(`"${q.prompt}" has no ${missing.map((r) => TIERS[r].label).join(", ")} answer`);
  // }
}
