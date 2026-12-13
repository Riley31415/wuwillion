import { Difficulty, Family, ask, has, namesOf, of, query, tagsOf, type Answer, type Clause, type Question, type QuestionSpec } from "./answer.js";
import { Action } from "./answers/actions.js";
import { ACTION_TYPES, ActionType } from "./answers/action-types.js";
import { ATTACKS } from "./answers/attacks.js";
import { Banner, BANNERS } from "./answers/banners.js";
import { Companion, COMPANIONS } from "./answers/companions.js";
import { WeaponProjection, WEAPON_PROJECTIONS } from "./answers/weapon-projections.js";
import { GliderSkin, GLIDER_SKINS } from "./answers/glider-skins.js";
import { BikeChassis, BIKE_CHASSIS } from "./answers/bike-chassis.js";
import { BikeAccessory, BIKE_ACCESSORIES } from "./answers/bike-accessories.js";
import { GarageTheme, GARAGE_THEMES } from "./answers/garage-themes.js";
import { BikeLivery, BIKE_LIVERIES } from "./answers/bike-liveries.js";
import { Sticker, STICKERS } from "./answers/stickers.js";
import { Avatar, AVATARS } from "./answers/avatars.js";
import { PhotoMode, PHOTO_MODE } from "./answers/photo-mode.js";
import { Instrument, INSTRUMENTS } from "./answers/instruments.js";
import { DefaultOutfit, DEFAULT_OUTFITS } from "./answers/default-outfits.js";
import { ECHOES } from "./answers/echoes.js";
import { Enemy } from "./answers/enemies.js";
import { PHANTOMS } from "./answers/phantoms.js";
import { ENDGAME } from "./answers/endgame.js";
import { WastesToken, WASTES_TOKENS } from "./answers/wastes-tokens.js";
import { HEAVY_ATTACKS } from "./answers/heavy-attacks.js";
import { FORTE_CIRCUITS } from "./answers/forte-circuits.js";
import { INTROS } from "./answers/intros.js";
import { LIBERATIONS } from "./answers/liberations.js";
import { OutroEffect, OUTROS } from "./answers/outros.js";
import { OUTRO_SKILLS } from "./answers/outro-skills.js";
import { OVERLORDS } from "./answers/overlords.js";
import { Passive, PASSIVES } from "./answers/passives.js";
import { Purchase, PURCHASES } from "./answers/purchases.js";
import { Resonator, RESONATORS } from "./answers/resonators.js";
import { SKILLS } from "./answers/skills.js";
import { Skin, SKINS } from "./answers/skins.js";
import { Accessory, ACCESSORIES } from "./answers/accessories.js";
import { AlternateForm, ALTERNATE_FORMS } from "./answers/alternate-forms.js";
import { Sonata, SONATAS } from "./answers/sonatas.js";
import { VersionTitle, VERSIONS } from "./answers/versions.js";
import { Weapon, WEAPONS } from "./answers/weapons.js";
import { Faction, FACTIONS } from "./answers/affiliations.js";
import { CharacterTrait, CHARACTER_TRAITS } from "./answers/character-traits.js";
import { Country, COUNTRIES } from "./answers/countries.js";
import { EchoClass, ECHO_CLASSES } from "./answers/echo-classes.js";
import { EnemyClass, ENEMY_CLASSES } from "./answers/enemy-classes.js";
import { EchoTrait, ECHO_TRAITS } from "./answers/echo-traits.js";
import { Element, ELEMENTS } from "./answers/elements.js";
import { EventType, EVENT_TYPES } from "./answers/event-types.js";
import { LivingRegion, LIVING_REGIONS } from "./answers/living-regions.js";
import { MapRegion, MAP_REGIONS } from "./answers/map-regions.js";
import { MaterialType, MATERIAL_TYPES } from "./answers/material-types.js";
import { MatrixVersion, MATRIX_VERSIONS } from "./answers/matrix-versions.js";
import { Model, MODELS } from "./answers/models.js";
import { OriginRegion, ORIGIN_REGIONS } from "./answers/origin-regions.js";
import { ResonatorTrait, RESONATOR_TRAITS } from "./answers/resonator-traits.js";
import { TowerSeason, TOWER_SEASONS } from "./answers/tower-seasons.js";
import { WastesSeason, WASTES_SEASONS } from "./answers/wastes-seasons.js";
import { MotionValue, MOTION_VALUES } from "./answers/motion-values.js";
import { Version, VERSION_NUMBERS } from "./answers/version-numbers.js";
import { WeaponTag, WEAPON_TAGS } from "./answers/weapon-tags.js";
import { WeaponType, WEAPON_TYPES } from "./answers/weapon-types.js";
import { DamageType, DAMAGE_TYPES } from "./answers/damage-types.js";
import { KitRestriction, KIT_RESTRICTIONS } from "./answers/kit-restrictions.js";
import { Debuff, DEBUFFS } from "./answers/debuffs.js";
import { ResonatorStat, RESONATOR_STATS } from "./answers/resonator-stats.js";
import { EnemyStat, ENEMY_STATS } from "./answers/enemy-stats.js";
import { GameEvent, GAME_EVENTS } from "./answers/game-events.js";
import { CompanionQuest, COMPANION_QUESTS } from "./answers/companion-quests.js";
import { DailyQuest, DAILY_QUESTS } from "./answers/daily-quests.js";
import { MainQuest, MAIN_QUESTS } from "./answers/main-quests.js";
import { Album, ALBUMS } from "./answers/albums.js";
import { Song, SONGS } from "./answers/songs.js";
import { GameMode, GAME_MODES } from "./answers/game-modes.js";
import { Subregion, SUBREGIONS } from "./answers/subregions.js";
import { Currency, CURRENCIES } from "./answers/currencies.js";
import { Utility, UTILITIES } from "./answers/utilities.js";
import { Craftable, CRAFTABLES } from "./answers/craftables.js";
import { Food, FOODS } from "./answers/foods.js";
import { Ingredient, INGREDIENTS } from "./answers/ingredients.js";
import { Collab, COLLABS } from "./answers/collabs.js";
import { Npc, NPCS } from "./answers/npcs.js";
import { Organization, ORGANIZATIONS } from "./answers/organizations.js";
import { Collectable, COLLECTABLES } from "./answers/collectables.js";
import { Critter, CRITTERS } from "./answers/critters.js";
import { Minigame, MINIGAMES } from "./answers/minigames.js";
import { Puzzle, PUZZLES } from "./answers/puzzles.js";
import { Material, MATERIALS } from "./answers/materials.js";
import { Domain, DOMAINS } from "./answers/domains.js";
import { Cost, COSTS } from "./answers/costs.js";
import { FAMILY_NAMES, TAG_FAMILIES, type Tag } from "./tags.js";
import { Rarity, TIERS } from "./tiers.js";

// rarity everywhere is how readily players name it: Dec 2026 popularity, launch and free units, signatures;
// the One in a Wuwillion: known of but rarely named (see the README); a meme only where asked indirectly.
// An answer's rarity in a question is that of the tag the question asks it by, else its own
export const ANSWERS: Answer[] = [
  ...of(Resonator, RESONATORS), ...of(Weapon, WEAPONS), ...of(Sonata, SONATAS),
  ...of(Action, [...ATTACKS, ...HEAVY_ATTACKS, ...SKILLS, ...LIBERATIONS, ...FORTE_CIRCUITS, ...INTROS,
    ...OUTRO_SKILLS]), ...of(WastesToken, WASTES_TOKENS),
  ...of(DamageType, DAMAGE_TYPES), ...of(ActionType, ACTION_TYPES), ...of(KitRestriction, KIT_RESTRICTIONS),
  ...of(Debuff, DEBUFFS), ...of(ResonatorStat,
  RESONATOR_STATS), ...of(EnemyStat, ENEMY_STATS), ...of(GameEvent, GAME_EVENTS), ...of(MainQuest, MAIN_QUESTS),
  ...of(CompanionQuest, COMPANION_QUESTS), ...of(DailyQuest, DAILY_QUESTS),
  ...of(Song, SONGS), ...of(Album, ALBUMS), ...of(GameMode, GAME_MODES), ...of(Subregion, SUBREGIONS),
  ...of(Currency, CURRENCIES), ...of(Utility, UTILITIES),
  ...of(Craftable, CRAFTABLES), ...of(Food, FOODS), ...of(Ingredient, INGREDIENTS), ...of(Collab, COLLABS),
  ...of(Npc, NPCS), ...of(Organization, ORGANIZATIONS),
  ...of(Collectable, COLLECTABLES), ...of(Critter, CRITTERS), ...of(Puzzle, PUZZLES), ...of(Minigame, MINIGAMES),
  ...of(Material, MATERIALS), ...of(Domain, DOMAINS),
  ...of(OutroEffect, OUTROS), ...of(Skin, SKINS), ...of(Accessory, ACCESSORIES), ...of(AlternateForm, ALTERNATE_FORMS),
  ...of(Passive, PASSIVES),
  ...of(VersionTitle, VERSIONS), ...of(WeaponProjection, WEAPON_PROJECTIONS), ...of(GliderSkin, GLIDER_SKINS),
  ...of(BikeChassis, BIKE_CHASSIS), ...of(BikeAccessory, BIKE_ACCESSORIES), ...of(GarageTheme, GARAGE_THEMES),
  ...of(BikeLivery, BIKE_LIVERIES), ...of(Sticker, STICKERS), ...of(Avatar, AVATARS), ...of(PhotoMode, PHOTO_MODE),
  ...of(Instrument, INSTRUMENTS), ...of(DefaultOutfit, DEFAULT_OUTFITS),
  ...of(Companion, COMPANIONS), ...of(Purchase, PURCHASES), ...of(Banner, BANNERS),
  ...of(Enemy, [...ECHOES, ...OVERLORDS, ...ENDGAME, ...PHANTOMS]),
  ...of(Faction, FACTIONS), ...of(CharacterTrait, CHARACTER_TRAITS),
  ...of(Country, COUNTRIES), ...of(EchoClass, ECHO_CLASSES), ...of(EnemyClass, ENEMY_CLASSES),
  ...of(EchoTrait, ECHO_TRAITS), ...of(Element, ELEMENTS),
  ...of(EventType, EVENT_TYPES), ...of(LivingRegion, LIVING_REGIONS),
  ...of(MapRegion, MAP_REGIONS), ...of(MaterialType, MATERIAL_TYPES), ...of(MatrixVersion, MATRIX_VERSIONS),
  ...of(Model, MODELS), ...of(OriginRegion, ORIGIN_REGIONS),
  ...of(ResonatorTrait, RESONATOR_TRAITS), ...of(TowerSeason, TOWER_SEASONS), ...of(WastesSeason, WASTES_SEASONS),
  ...of(MotionValue, MOTION_VALUES),
  ...of(Version, VERSION_NUMBERS), ...of(WeaponTag, WEAPON_TAGS), ...of(WeaponType, WEAPON_TYPES), ...of(Cost, COSTS),
];

// every value of every family is an answer, with a default rarity of its own
const answered = new Set(ANSWERS.map((a) => `${FAMILY_NAMES.get(a.family!)}|${a.name}`));
const unanswered = Object.values(TAG_FAMILIES).flatMap((f) => (Object.values(f) as string[])
  .map((v) => `${FAMILY_NAMES.get(f)}|${v}`).filter((k) => !answered.has(k)));
if (unanswered.length) throw new Error(`no answer for ${unanswered.join(", ").replaceAll("|", ": ")}`);

// an answer is one thing wherever it is asked: one name, one answer of each family (each names its own Healing)
const named = new Map<string, unknown[]>();
for (const a of ANSWERS) {
  const families = named.get(a.name) ?? [];
  if (families.includes(a.family)) throw new Error(`two answers are named ${a.name}`);
  named.set(a.name, [...families, a.family]);
}

// a Resonator ran in each version of every banner featuring it, a selector's too; one of many Resonators over many
// versions (the newcomers' pick) is no run
const RESONATOR_NAMES: string[] = Object.values(Resonator);
const VERSIONS_RUN: string[] = Object.values(Version);
for (const banner of ANSWERS.filter((a) => a.family === Banner)) {
  const featured = banner.tags.filter(([t]) => RESONATOR_NAMES.includes(t));
  const versions = banner.tags.filter(([t]) => VERSIONS_RUN.includes(t));
  if (featured.length > 1 && versions.length > 1) continue;
  for (const [name] of featured) {
    const resonator = ANSWERS.find((a) => a.family === Resonator && a.name === name)!;
    for (const [t] of versions) if (!has(resonator, t)) resonator.tags.push([t]);
  }
}

// a buff's names with its value taken out: "Basic Amp" alone is refused where the answer is "Basic Amp 38%"
const withoutNumbers = (answers: Answer[]): string[] =>
  answers.flatMap(namesOf).filter((n) => /\d/.test(n)).map((n) => n.replace(/\s*\+?\d[\d.]*%?/g, ""));

const article = (word: string): string => (/^[AEIOU]/.test(word) ? "an" : "a");
// every pair of the items, in their order
const pairs = <T>(items: T[]): [T, T][] => items.flatMap((a, i) => items.slice(i + 1).map((b): [T, T] => [a, b]));
// every pair, ordered round the circle of the items so each comes first about as often (twice each, of five)
const turns = <T>(items: T[]): [T, T][] => pairs(items).map(([a, b]): [T, T] =>
  ((items.indexOf(b) - items.indexOf(a)) * 2 <= items.length ? [a, b] : [b, a]));

// the elements, ranked by how good a One in a Wuwillion theirs is: a pair keeps the better one's
const PAIRED_ELEMENTS = [Element.Havoc, Element.Fusion, Element.Aero, Element.Electro, Element.Glacio, Element.Spectro];

// an echo has a class or an echo trait (a Phantom skin has only that); a boss is whatever is fought in a Hologram,
// the Tower or a Matrix, rated by the first of those it has
const ECHO: Tag[] = [...Object.values(EchoClass), ...Object.values(EnemyClass), ...Object.values(EchoTrait)];
const BOSS: Clause[] = [{ family: Enemy, any: [GameMode.TacticalHologram] },
  ...[TowerSeason, MatrixVersion].map((f): Clause => ({ family: Enemy, count: [[f, 1]] }))];

// the element pairs and the resonator weapon pairs are one family, the weapon type pairs another: one of each a dive
const elementPair = (a: Element, b: Element): QuestionSpec => ({
  prompt: `Name ${article(a)} ${a} or ${b} Resonator`, family: Family.ResonatorPair,
  from: [{ family: Resonator, any: [a, b] }],
});

// a weapon of either of two types: the first type's One in a Wuwillion (each type's own: Beguiling Melody's for
// Broadblades)
function weaponPair(a: WeaponType, b: WeaponType): QuestionSpec {
  // one weapon: "a Pistol or Gauntlet weapon", not the type names' plurals
  const [one, other] = [a, b].map((type) => type.replace(/s$/, ""));
  return {
    prompt: `Name ${article(one!)} ${one} or ${other} weapon`, family: Family.WeaponPair,
    from: [{ family: Weapon, any: [a, b] }],
  };
}

// a resonator who uses either of two weapon types: the first type's One in a Wuwillion, as the weapons'
function wielderPair(a: WeaponType, b: WeaponType): QuestionSpec {
  // "Pistols" and "Gauntlets" are plural already
  const [one, other] = [a, b].map((type) => type.replace(/([^s])$/, "$1s"));
  return {
    prompt: `Name a Resonator who uses ${one} or ${other}`, family: Family.ResonatorPair,
    from: [{ family: Resonator, any: [a, b] }],
  };
}

const SPECS: QuestionSpec[] = [
  // every other skill is a wrong answer, less a skill that holds one (its tab title is the same attack)
  ...[ActionType.ResonanceLiberation, ActionType.ResonanceSkill, ActionType.BasicAttack, ActionType.HeavyAttack]
    .map((type): QuestionSpec => ({
      prompt: `Name any ${type}`, from: [{ family: Action, any: [type] }], difficulty: Difficulty.Hard,
      shows: [Resonator],
    })),
  // at least 500% DMG Multiplier at skill Lv 10, every hit of one press summed (phrololab's kits), the sub-move that
  // carries it as the answer; a kit's own multiplier buffs count, Sequence nodes and teammates don't
  {
    prompt: "Name an attack with at least 500% total Motion Value", difficulty: Difficulty.Hard,
    from: [{ family: Action, any: [MotionValue.Over500] }], shows: [Resonator],
  },
  // a resonator, an Outro's own name, a Shield (no Outro gives one) or a buff without its value is refused
  {
    prompt: "Name an Outro buff or effect", from: [{ family: OutroEffect }], refuse: [Resonator, ActionType.OutroSkill],
    shows: [Resonator],
    decoys: ["Shield", ...withoutNumbers(query(ANSWERS, [{ family: OutroEffect }]))],
  },
  ...pairs(PAIRED_ELEMENTS).map(([a, b]) => elementPair(a, b)),
  {
    prompt: "Name a 4★ weapon in Wuthering Waves", from: [{ family: Weapon, any: [WeaponTag.FourStar] }],
    shows: [WeaponType],
  },
  {
    prompt: "Name a 5★ signature weapon", from: [{ family: Weapon, any: [WeaponTag.Signature] }],
    shows: [Resonator, WeaponType],
  },
  // a passive's title or a buff its text names, told by its weapon alone; the weapon's own name is refused
  {
    prompt: "Name a weapon's passive or buff", refuse: [Weapon],
    from: [{ family: Passive }],
    difficulty: Difficulty.Hard, shows: [Weapon],
  },
  ...turns(Object.values(WeaponType)).map(([a, b]) => weaponPair(a, b)),
  ...turns(Object.values(WeaponType)).map(([a, b]) => wielderPair(a, b)),
  { prompt: "Name an Echo Sonata set", from: [{ family: Sonata }] },
  {
    prompt: "Name a ToA, Hologram, or Endstate Matrix boss",
    from: BOSS, shows: [TowerSeason, GameMode, MatrixVersion],
  },
  {
    prompt: "Name a past or present Whimpering Wastes token", from: [{ family: WastesToken }],
    difficulty: Difficulty.Hard, shows: [WastesSeason],
  },
  // the echo questions refuse every other echo; its answers are bosses too, so a boss with no echo (Scar) is refused
  {
    prompt: "Name a 4 Cost Tacet Discord", family: Family.EchoCost,
    from: [{ family: Enemy, any: [EchoClass.FourCost] }],
    refuse: [...ECHO, GameMode.TacticalHologram, ...tagsOf(TowerSeason), ...tagsOf(MatrixVersion)],
  },
  {
    prompt: "Name a 1 Cost Tacet Discord", from: [{ family: Enemy, any: [EchoClass.OneCost] }], family: Family.EchoCost,
    difficulty: Difficulty.Hard, refuse: ECHO,
  },
  {
    prompt: "Name a 3 Cost Tacet Discord", from: [{ family: Enemy, any: [EchoClass.ThreeCost] }],
    family: Family.EchoCost, difficulty: Difficulty.Hard, refuse: ECHO,
  },
  // a "Nightmare: X" echo, its base echo's name an alias, each by the version it came in
  {
    prompt: "Name a Nightmare echo", family: Family.EchoCost, difficulty: Difficulty.Hard,
    from: [{ family: Enemy, any: [EchoTrait.Nightmare] }], shows: [Version], refuse: ECHO,
  },
  // a "Phantom: X" skin, its base echo's name an alias (a Nightmare form's Phantom under its base's), each by the
  // version it came in
  {
    prompt: "Name a Phantom echo", family: Family.EchoCost, difficulty: Difficulty.Hard,
    from: [{ family: Enemy, any: [EchoTrait.Phantom] }], shows: [Version], refuse: ECHO,
  },
  // its Echo Skill says "Transform into": a summon is not one, nor plain Hecate (only Nightmare: Hecate); every one
  // is 4 Cost
  {
    prompt: "Name a 4 Cost echo that transforms you", family: Family.EchoCost,
    from: [{ family: Enemy, any: [EchoClass.Transforms] }],
    shows: [], refuse: ECHO,
  },
  {
    prompt: "Name a region in Wuthering Waves", from: [{ family: MapRegion }, { family: Subregion }],
    shows: [MapRegion],
  },
  {
    prompt: "Name a damage type in Wuthering Waves", family: Family.Mechanic,
    from: [{ family: DamageType }],
  },
  { prompt: "Name a type of combat action", family: Family.Mechanic, from: [{ family: ActionType }] },
  { prompt: "Name a kit restriction", family: Family.Mechanic, from: [{ family: KitRestriction }] },
  {
    prompt: "Name a Resonator with a movement or exploration mechanic",
    from: [{ family: Resonator, any: [ResonatorTrait.Movement] }], shows: [],
  },
  {
    prompt: "Name a Resonator who has been on banner four or more times",
    from: [{ family: Resonator, count: [[Version, 4]] }], difficulty: Difficulty.Hard,
  },
  // a limited 5★ at Sequence 0; a Rover, 4★ or standard 5★ (Sequences come easily) to S6, its note saying which
  {
    prompt: "Name a Resonator who heals", from: [{ family: Resonator, any: [KitRestriction.Healing] }],
    family: Family.Support, shows: [],
  },
  {
    prompt: "Name a Resonator who gives a shield", from: [{ family: Resonator, any: [KitRestriction.Shield] }],
    family: Family.Support, shows: [],
  },
  // its own Coordinated Attack, Sequences as for heals (Calcharo's S6), checked in both the EN and CN kit text
  {
    prompt: "Name a Resonator with a Coordinated Attack", shows: [],
    from: [{ family: Resonator, any: [ResonatorTrait.CoordinatedAttack] }],
  },
  // a form their body or model visibly takes, even a small one; a mode, stance, weapon or summon is not one
  {
    prompt: "Name a Resonator who transforms or has an alternate form",
    from: [{ family: Resonator, tagged: [AlternateForm] }, { family: AlternateForm }], shows: [Resonator],
  },
  // a being the kit names that acts on its own; a form (the transform question's) is not one
  {
    prompt: "Name a Resonator's companion or summon, or a Resonator with one",
    from: [{ family: Resonator, tagged: [Companion] }, { family: Companion }], shows: [Resonator],
  },
  // a named non-playable character the story gives a Forte, or a Resonator dead in the story
  {
    prompt: "Name an NPC Resonator or dead Resonator",
    from: [Npc, Resonator].map((family) => ({ family, any: [CharacterTrait.NpcResonator, CharacterTrait.Dead] })),
    shows: [CharacterTrait, Faction, MapRegion],
  },
  // by the game's own word, in a profile or the main story's text (encore.moe), as its note tells
  {
    prompt: "Name a Resonator who is at least 100 years old", difficulty: Difficulty.Hard,
    from: [{ family: Resonator, any: [CharacterTrait.Centenarian] }], shows: [],
  },
  // a Resonator who speaks in the quest (encore.moe's story text; aza.gg's for Thaw of Eons' parts)
  {
    prompt: "Name a Resonator who has appeared in 3 or more main quests", difficulty: Difficulty.Hard,
    from: [{ family: Resonator, count: [[MainQuest, 3]] }],
  },
  // two casts in one rotation: two variants of which only one is cast (Buling's) do not count
  {
    prompt: "Name a Resonator with multiple Liberations in a single rotation",
    from: [{ family: Resonator, any: [ResonatorTrait.MultiLiberation] }], shows: [],
  },
  {
    prompt: "Name a faction or organization", from: [{ family: Organization }],
    shows: [Resonator, Version],
  },
  {
    prompt: "Name a skin, accessory, or a Resonator who has one", family: Family.Cosmetic,
    from: [{ family: Resonator, tagged: [Skin, Accessory] }, { family: Skin }, { family: Accessory }],
    shows: [Resonator],
  },
  // every kind of cosmetic: outfits default ones included, phantoms, projections, bike parts, stickers, photo mode
  {
    prompt: "Name a cosmetic item", family: Family.Cosmetic, shows: [Resonator],
    from: [
      ...[Skin, Accessory, DefaultOutfit, WeaponProjection, GliderSkin, BikeLivery, BikeChassis, BikeAccessory,
        GarageTheme, Sticker, Avatar, PhotoMode, Instrument].map((family) => ({ family })),
      { family: Enemy, any: [EchoTrait.Phantom] },
    ],
  },
  // a free skin (Perpetual Spark) or another currency (Shell Credit) is a wrong answer
  {
    prompt: "Name a purchasable item or bundle 🐋", from: [{ family: Purchase }], difficulty: Difficulty.Hard,
    refuse: [Skin, Accessory, Currency], shows: [Resonator],
  },
  {
    prompt: "Name a Resonator combat or menu stat", family: Family.Stat,
    from: [{ family: ResonatorStat }], shows: [],
  },
  {
    prompt: "Name an Enemy combat stat", family: Family.Stat,
    from: [{ family: EnemyStat }], shows: [],
    // the target-side cuts, no stat of the enemy's own, are a letter or three from DMG Reduction
    decoys: ["DEF Reduction", "RES Reduction"],
  },
  {
    prompt: "Name a Wuthering Waves debuff", from: [{ family: Debuff }],
    shows: [Resonator],
    // the general Tune names: each variant is the answer
    decoys: ["Tune Shifting", "Tune Interfered"],
  },
  {
    prompt: "Name a Wuthering Waves currency", from: [{ family: Currency }],
    shows: [GameMode, MatrixVersion, MapRegion],
  },
  { prompt: "Name a Wuthering Waves game mode", from: [{ family: GameMode }], shows: [Version] },
  // a reward claimed with Waveplates (the 3.8 data's claim costs); Nightmare Nests, Holograms and the Tower are free,
  // and the items that give Waveplates are refused
  {
    prompt: "Name a place you can spend Waveplates", shows: [Version],
    from: [GameMode, GameEvent, Domain].map((family) => ({ family, any: [Cost.Waveplates] })),
    decoys: ["Crystal Solvent", "Waveplate Crystal"],
  },
  { prompt: "Name an exploration tool or utility", from: [{ family: Utility }], shows: [Version] },
  {
    prompt: "Name an exploration minigame or collectable", refuse: [Utility], shows: [MapRegion],
    from: [Collectable, Critter, Puzzle, Minigame].map((family) => ({ family })),
  },
  {
    prompt: "Name an ascension or synthesis material", from: [{ family: Material }], difficulty: Difficulty.Hard,
    shows: [MaterialType],
  },
  // Cooking's processed ingredients (Tofu) count as food; each refuses the other's answers
  {
    prompt: "Name an ingredient or food you can cook", family: Family.Craft,
    from: [{ family: Food }, { family: Ingredient }], refuse: [Craftable],
  },
  {
    prompt: "Name an item you can craft that isn't food", family: Family.Craft,
    from: [{ family: Craftable }], refuse: [Food, Ingredient],
  },
  {
    prompt: "Name a company or IP Wuthering Waves has collabed with", from: [{ family: Collab }],
    shows: [Country],
  },
  {
    prompt: "Name a Wuthering Waves version update's title",
    from: [{ family: VersionTitle }],
    difficulty: Difficulty.Hard, shows: [Version],
  },
  {
    prompt: "Name a Wuthering Waves radio song, EP, or OST", from: [{ family: Song }, { family: Album }],
    difficulty: Difficulty.Hard, shows: [Version],
  },
  {
    prompt: "Name a permanent event in Wuthering Waves", family: Family.Event,
    from: [{ family: GameEvent, any: [EventType.Permanent] }],
    shows: [EventType],
  },
  // the standard and new players' Convenes count too; a resonator or weapon named alone is refused, and the
  // standard weapon one is a choice of banners, not one
  {
    prompt: "Name a banner in Wuthering Waves", from: [{ family: Banner }], refuse: [Resonator, Weapon],
    decoys: ["Standard Weapon Convene"], shows: [Resonator, Weapon, Version],
  },
  {
    prompt: "Name a past or present non-permanent event", family: Family.Event,
    from: [{ family: GameEvent, any: [EventType.Limited] }],
    difficulty: Difficulty.Hard, shows: [EventType, Version],
  },
  {
    prompt: "Name an NPC from the story or world", from: [{ family: Npc }], refuse: [Resonator],
    shows: [CharacterTrait, Faction, MapRegion],
  },
  // a size is the bodies a player would call it: small takes the MS one too
  ...([
    ["short", [Model.FemaleS, Model.FemaleMS, Model.MaleS]],
    ["medium", [Model.FemaleM, Model.MaleM]],
    ["tall", [Model.FemaleXL, Model.MaleXL, Model.FemaleZ, Model.FemaleZ2]],
  ] as const).map(([size, bodies]): QuestionSpec => ({
    prompt: `Name a Resonator with a ${size} model`, from: [{ any: [...bodies] }], family: Family.Model,
    refuse: [Resonator],
  })),
  // an event's own quests are not story ones
  {
    prompt: "Name a main story, companion, or daily quest", refuse: [GameEvent], difficulty: Difficulty.Hard,
    from: [{ family: MainQuest }, { family: CompanionQuest }, { family: DailyQuest }], shows: [Resonator],
  },
  ...([
    ["Huanglong", [OriginRegion.FromHuanglong, LivingRegion.InHuanglong]],
    ["the Black Shores or Mengzhou", [
      OriginRegion.FromTheBlackShores, LivingRegion.InTheBlackShores,
      OriginRegion.FromMengzhou, LivingRegion.InMengzhou,
    ]],
    ["Rinascita or Septimont", [
      OriginRegion.FromRinascita, LivingRegion.InRinascita,
      OriginRegion.FromSeptimont, LivingRegion.InSeptimont,
    ]],
    ["Lahai-Roi or Ashinohara", [
      OriginRegion.FromLahaiRoi, LivingRegion.InLahaiRoi,
      OriginRegion.FromAshinohara, LivingRegion.InAshinohara,
    ]],
    ["the New Federation", [OriginRegion.FromTheNewFederation, LivingRegion.InTheNewFederation]],
  ] as const).map(([nation, tags]): QuestionSpec => ({
    prompt: `Name a Resonator who lives in or originated from ${nation}`,
    from: [{ family: Resonator, any: [...tags] }],
    family: Family.Nation,
    shows: [OriginRegion, LivingRegion],
  })),
];

export const QUESTIONS: Question[] = SPECS.map((spec) => ask(ANSWERS, spec));

// a question has no answer without a rarity, exactly one One in a Wuwillion answer, and at least one of every other
// rarity but the miss
for (const q of QUESTIONS) {
  const unrated = q.answers.filter((a) => a.rarity === Rarity.Miss).map((a) => a.name);
  if (unrated.length) throw new Error(`"${q.prompt}" has answers with no rarity: ${unrated.join(", ")}`);
  const top = q.answers.filter((a) => a.rarity === Rarity.Wuwillion).length;
  if (top !== 1) throw new Error(`"${q.prompt}" has ${top} One in a Wuwillion answers, not 1`);
  const missing = Object.values(Rarity).filter((r) => r !== Rarity.Miss && !q.answers.some((a) => a.rarity === r));
  if (missing.length) throw new Error(`"${q.prompt}" has no ${missing.map((r) => TIERS[r].label).join(", ")} answer`);
}
