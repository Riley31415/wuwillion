import { Difficulty, Family, ask, namesOf, query, type Answer, type Question, type QuestionSpec } from "./answer.js";
import { ATTACKS } from "./answers/attacks.js";
import { BANNERS } from "./answers/banners.js";
import { COMBAT } from "./answers/combat.js";
import { COMPANIONS } from "./answers/companions.js";
import { COSMETICS } from "./answers/cosmetics.js";
import { ECHOES } from "./answers/echoes.js";
import { ENDGAME } from "./answers/endgame.js";
import { EVENTS } from "./answers/events.js";
import { EXPLORATION } from "./answers/exploration.js";
import { FACTIONS } from "./answers/factions.js";
import { LIBERATIONS } from "./answers/liberations.js";
import { MATERIALS } from "./answers/materials.js";
import { MULTIPLIERS } from "./answers/multipliers.js";
import { MUSIC } from "./answers/music.js";
import { OUTROS, OUTRO_NAMES } from "./answers/outros.js";
import { OVERLORDS } from "./answers/overlords.js";
import { PASSIVES } from "./answers/passives.js";
import { PURCHASES } from "./answers/purchases.js";
import { QUESTS } from "./answers/quests.js";
import { RESONATORS } from "./answers/resonators.js";
import { SKILLS } from "./answers/skills.js";
import { SKINS } from "./answers/skins.js";
import { SONATAS } from "./answers/sonatas.js";
import { TOPICS } from "./answers/topics.js";
import { VERSIONS } from "./answers/versions.js";
import { WEAPONS } from "./answers/weapons.js";
import { Album, BannerCount, Body, CharacterTrait, CollabType, CosmeticType, Country, CraftType, EchoClass, EchoTrait, Element, Endgame, EventType, ExploreType, Kind, LivingRegion, MapRegion, MaterialType, MatrixVersion, MechanicType, Misc, MusicType, OriginRegion, Quest, Rarity, Resonator, ResonatorTrait, Season, SkillTrait, SkillType, Source, Stars, Version, WeaponClass, WeaponType } from "./tags.js";
import { TIERS } from "./tiers.js";

// rarity everywhere is how readily players name it: Dec 2026 popularity, launch and free units, signatures;
// the One in a Wuwillion: known of but rarely named (see the README); a meme only where asked indirectly.
// An answer's rarity in a question is that of the tag the question asks it by
export const ANSWERS: Answer[] = [
  ...RESONATORS, ...SKINS, ...LIBERATIONS, ...SKILLS, ...ATTACKS, ...MULTIPLIERS, ...OUTROS, ...COMBAT, ...WEAPONS,
  ...ECHOES, ...OVERLORDS, ...SONATAS, ...ENDGAME, ...EVENTS, ...QUESTS, ...MUSIC, ...EXPLORATION, ...TOPICS,
  ...MATERIALS, ...FACTIONS, ...PASSIVES, ...VERSIONS, ...COMPANIONS, ...PURCHASES, ...COSMETICS, ...BANNERS,
];

// an answer is one thing wherever it is asked: one name, one answer
const named = new Set<string>();
for (const a of ANSWERS) {
  if (named.has(a.name)) throw new Error(`two answers are named ${a.name}`);
  named.add(a.name);
}

// a Resonator has a skin or accessory when a skin names it: a tier commoner than the commonest skin that does
const RARITIES: Rarity[] = Object.values(Rarity).filter((r) => r !== Rarity.Miss);
for (const resonator of ANSWERS.filter((a) => a.tags.some(([t]) => t === Kind.Resonator))) {
  const tiers = ANSWERS.filter((a) => a.tags.some(([t]) => t === Kind.Skin))
    .flatMap((skin) => skin.tags.filter(([t]) => t === resonator.name).map(([, r]) => RARITIES.indexOf(r)));
  if (tiers.length) resonator.tags.push([ResonatorTrait.Skinned, RARITIES[Math.max(0, Math.min(...tiers) - 1)]!]);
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
const ELEMENTS = [Element.Havoc, Element.Fusion, Element.Aero, Element.Electro, Element.Glacio, Element.Spectro];

// the element pairs and the resonator weapon pairs are one family, the weapon type pairs another: one of each a dive
const elementPair = (a: Element, b: Element): QuestionSpec => ({
  prompt: `Name ${article(a)} ${a} or ${b} Resonator`, family: Family.ResonatorPair,
  group: { any: [a, b], all: [Kind.Resonator] },
});

// a weapon of either of two types: the first type's One in a Wuwillion (each type's own: Beguiling Melody's for
// Broadblades)
function weaponPair(a: WeaponType, b: WeaponType): QuestionSpec {
  // one weapon: "a Pistol or Gauntlet weapon", not the type names' plurals
  const [one, other] = [a, b].map((type) => type.replace(/s$/, ""));
  return {
    prompt: `Name ${article(one!)} ${one} or ${other} weapon`, family: Family.WeaponPair,
    group: { any: [a, b], all: [Kind.Weapon] },
  };
}

// a resonator who uses either of two weapon types: the first type's One in a Wuwillion, as the weapons'
function wielderPair(a: WeaponType, b: WeaponType): QuestionSpec {
  // "Pistols" and "Gauntlets" are plural already
  const [one, other] = [a, b].map((type) => type.replace(/([^s])$/, "$1s"));
  return {
    prompt: `Name a Resonator who uses ${one} or ${other}`, family: Family.ResonatorPair,
    group: { any: [a, b], all: [Kind.Resonator] },
  };
}

const SPECS: QuestionSpec[] = [
  ...([
    ["Resonance Liberation", SkillType.Liberation],
    ["Resonance Skill", SkillType.ResonanceSkill],
    ["Basic Attack", SkillType.BasicAttack],
  ] as const).map(([name, tag]): QuestionSpec => ({
    prompt: `Name any ${name}`, group: { any: [tag] }, difficulty: Difficulty.Hard, shows: [Resonator],
  })),
  // every other skill is a wrong answer, less a skill that holds one (its tab title is the same attack)
  {
    prompt: "Name an attack with at least 500% total Motion Value", difficulty: Difficulty.Hard,
    group: { any: [SkillTrait.BigHit] }, shows: [Resonator],
  },
  // a resonator, an Outro's own name, a Shield (no Outro gives one) or a buff without its value is refused
  {
    prompt: "Name an Outro buff or effect", group: { any: [Kind.OutroEffect] }, refuse: [Kind.Resonator],
    shows: [Resonator],
    decoys: [...OUTRO_NAMES, "Shield", ...withoutNumbers(query(ANSWERS, { any: [Kind.OutroEffect] }))],
  },
  ...pairs(ELEMENTS).map(([a, b]) => elementPair(a, b)),
  {
    prompt: "Name a 4★ weapon in Wuthering Waves", group: { any: [Stars.Four], all: [Kind.Weapon] },
    shows: [WeaponType],
  },
  { prompt: "Name a 5★ signature weapon", group: { any: [WeaponClass.Signature] }, shows: [Resonator, WeaponType] },
  // a passive's title or a buff its text names, told by its weapon alone; the weapon's own name is refused
  {
    prompt: "Name a weapon's passive or buff", refuse: [Kind.Weapon],
    group: { any: [Kind.Passive] },
    difficulty: Difficulty.Hard, shows: [],
  },
  ...turns(Object.values(WeaponType)).map(([a, b]) => weaponPair(a, b)),
  ...turns(Object.values(WeaponType)).map(([a, b]) => wielderPair(a, b)),
  { prompt: "Name an Echo Sonata set", group: { any: [Kind.Sonata] } },
  {
    prompt: "Name a Tactical Hologram or endgame boss",
    group: { any: [Kind.Boss] }, shows: [Endgame, Season, MatrixVersion],
  },
  {
    prompt: "Name a past or present Whimpering Wastes token", group: { any: [Kind.Token] },
    difficulty: Difficulty.Hard, shows: [Season],
  },
  // its answers are bosses too, so a boss with no echo (Scar, Voidworm) is refused
  {
    prompt: "Name a Calamity or Overlord echo", family: Family.EchoCost,
    group: { any: [EchoClass.Overlord, EchoClass.Calamity] }, refuse: [Kind.Boss],
  },
  {
    prompt: "Name a 1 Cost Tacet Discord", group: { any: [EchoClass.Common] }, family: Family.EchoCost,
    difficulty: Difficulty.Hard,
  },
  {
    prompt: "Name a 3 Cost Tacet Discord", group: { any: [EchoClass.Elite] }, family: Family.EchoCost,
    difficulty: Difficulty.Hard,
  },
  // a "Nightmare: X" form or its base echo, each by the version the form came in; Kelpie and Adam Smasher are only
  // Nightmares
  {
    prompt: "Name an echo with a Nightmare form", family: Family.EchoCost, difficulty: Difficulty.Hard,
    group: { any: [EchoTrait.Nightmare] }, shows: [],
  },
  // the base echo of a "Phantom: X" skin, a Nightmare form's Phantom included
  {
    prompt: "Name an Echo with a Phantom skin", family: Family.EchoCost, difficulty: Difficulty.Hard,
    group: { any: [EchoTrait.Phantom] }, shows: [],
  },
  // its Echo Skill says "Transform into": a summon is not one, nor plain Hecate (only Nightmare: Hecate); every one
  // is 4 Cost
  {
    prompt: "Name a 4 Cost echo that transforms you", family: Family.EchoCost,
    group: { any: [EchoTrait.Transforms] },
    shows: [],
  },
  { prompt: "Name a region in Wuthering Waves", group: { any: [Kind.Place] }, shows: [MapRegion] },
  {
    prompt: "Name a damage type in Wuthering Waves", family: Family.Mechanic,
    group: { any: [Kind.DamageType] },
  },
  {
    prompt: "Name a combat or kit mechanic", family: Family.Mechanic,
    group: { any: [Kind.Mechanic] }, shows: [MechanicType],
  },
  {
    prompt: "Name a Resonator with a movement or exploration mechanic",
    group: { any: [ResonatorTrait.Movement] }, shows: [],
  },
  {
    prompt: "Name a Resonator who has been on banner four or more times",
    group: { any: [BannerCount.Four, BannerCount.Five] }, difficulty: Difficulty.Hard,
  },
  // a limited 5★ at Sequence 0; a Rover, 4★ or standard 5★ (Sequences come easily) to S6, its note saying which
  {
    prompt: "Name a Resonator who heals", group: { any: [ResonatorTrait.Heals] },
    family: Family.Support, shows: [],
  },
  {
    prompt: "Name a Resonator who gives a shield", group: { any: [ResonatorTrait.Shields] },
    family: Family.Support, shows: [],
  },
  // its own Coordinated Attack, Sequences as for heals (Calcharo's S6), checked in both the EN and CN kit text
  {
    prompt: "Name a Resonator with a Coordinated Attack", group: { any: [ResonatorTrait.CoordinatedAttack] }, shows: [],
  },
  // a form their body or model visibly takes, even a small one; a mode, stance, weapon or summon is not one
  {
    prompt: "Name a Resonator who transforms or has an alternate form",
    group: { any: [ResonatorTrait.Transforms] }, shows: [],
  },
  // a being the kit names that acts on its own; a form (the transform question's) is not one
  {
    prompt: "Name a Resonator's companion or summon, or a Resonator with one",
    group: { any: [ResonatorTrait.Companion, Kind.Companion] }, shows: [Resonator],
  },
  // a named non-playable character the story gives a Forte, or a Resonator dead in the story
  {
    prompt: "Name an NPC Resonator or dead Resonator",
    group: { any: [CharacterTrait.NpcResonator, CharacterTrait.Dead] }, shows: [CharacterTrait, MapRegion],
  },
  // two casts in one rotation: two variants of which only one is cast (Buling's) do not count
  {
    prompt: "Name a Resonator with multiple Liberations in a single rotation",
    group: { any: [ResonatorTrait.MultiLiberation] }, shows: [],
  },
  {
    prompt: "Name a faction or organization", group: { any: [Kind.Organization] },
    shows: [Resonator, Version],
  },
  {
    prompt: "Name a skin, accessory, or a Resonator who has one", family: Family.Cosmetic,
    group: { any: [ResonatorTrait.Skinned, Kind.Skin] }, shows: [Resonator, CosmeticType],
    refuse: [Kind.Resonator],
  },
  // outfits default ones included, weapon projections, bike parts and liveries, gliders, stickers, photo mode
  { prompt: "Name a cosmetic item", family: Family.Cosmetic, group: { any: [Kind.Cosmetic] },
    shows: [Resonator, CosmeticType],
  },
  // a free skin (Perpetual Spark) or another currency (Shell Credit) is a wrong answer
  {
    prompt: "Name a purchasable item or bundle 🐋", group: { any: [Kind.Purchase] }, difficulty: Difficulty.Hard,
    refuse: [Kind.Skin, Kind.Currency], shows: [Resonator, CosmeticType],
  },
  {
    prompt: "Name a Resonator combat or menu stat", family: Family.Stat,
    group: { any: [Kind.ResonatorStat] }, shows: [],
  },
  {
    prompt: "Name an Enemy combat stat", family: Family.Stat,
    group: { any: [Kind.EnemyStat] }, shows: [],
  },
  {
    prompt: "Name a Wuthering Waves debuff", group: { any: [Kind.Debuff] },
    shows: [Resonator],
    // the general names: each element's RES cut and each Tune variant are the answers
    decoys: ["RES Reduction", "Tune Shifting", "Tune Interfered"],
  },
  {
    prompt: "Name a Wuthering Waves currency", group: { any: [Kind.Currency] },
    shows: [Source, Endgame, MatrixVersion, MapRegion],
  },
  { prompt: "Name a Wuthering Waves game mode", group: { any: [Kind.GameMode] }, shows: [Version] },
  // a reward claimed with Waveplates (the 3.8 data's claim costs); Nightmare Nests, Holograms and the Tower are free,
  // and the items that give Waveplates are refused
  {
    prompt: "Name a place you can spend Waveplates", group: { any: [Misc.Waveplates] }, shows: [Version],
    decoys: ["Crystal Solvent", "Waveplate Crystal"],
  },
  { prompt: "Name an exploration tool or utility", group: { any: [Kind.Tool] }, shows: [Version] },
  {
    prompt: "Name an exploration minigame or collectable", group: { any: [Kind.Exploration] }, refuse: [Kind.Tool],
    shows: [ExploreType, MapRegion],
  },
  {
    prompt: "Name an ascension or synthesis material", group: { any: [Kind.Material] }, difficulty: Difficulty.Hard,
    shows: [MaterialType],
  },
  // Cooking's processed ingredients (Tofu) are food; the other kind of craftable is refused in each
  {
    prompt: "Name an ingredient or food you can cook", family: Family.Craft, shows: [CraftType],
    group: { any: [CraftType.Dish, CraftType.Processed] },
  },
  {
    prompt: "Name an item you can craft that isn't food", family: Family.Craft, shows: [CraftType],
    group: { any: [CraftType.Medicine, CraftType.BuffItem, CraftType.Gadget] },
  },
  {
    prompt: "Name a company or IP Wuthering Waves has collabed with", group: { any: [Kind.Collab] },
    shows: [CollabType, CosmeticType, Country],
  },
  {
    prompt: "Name a Wuthering Waves version update's title",
    group: { any: [Kind.VersionTitle] },
    difficulty: Difficulty.Hard, shows: [Version],
  },
  {
    prompt: "Name a Wuthering Waves radio song, EP, or OST", group: { any: [Kind.Music] },
    difficulty: Difficulty.Hard, shows: [MusicType, Album, Version],
  },
  {
    prompt: "Name a permanent event in Wuthering Waves", group: { any: [EventType.Permanent] }, family: Family.Event,
    shows: [EventType],
  },
  // the standard and new players' Convenes count too; a resonator or weapon named alone is refused, and the
  // standard weapon one is a choice of banners, not one
  {
    prompt: "Name a banner in Wuthering Waves", group: { any: [Kind.Banner] }, refuse: [Kind.Resonator, Kind.Weapon],
    decoys: ["Standard Weapon Convene"], shows: [Resonator, Version],
  },
  {
    prompt: "Name a past or present non-permanent event", group: { any: [EventType.Limited] }, family: Family.Event,
    difficulty: Difficulty.Hard, shows: [EventType, Version],
  },
  {
    prompt: "Name an NPC from the story or world", group: { any: [Kind.Npc] }, refuse: [Kind.Resonator],
    shows: [CharacterTrait, MapRegion],
  },
  // a size is the bodies a player would call it: small takes the MS one too
  ...([
    ["short", [Body.FemaleS, Body.FemaleMS, Body.MaleS]],
    ["medium", [Body.FemaleM, Body.MaleM]],
    ["tall", [Body.FemaleXL, Body.MaleXL, Body.FemaleZ, Body.FemaleZ2]],
  ] as const).map(([size, bodies]): QuestionSpec => ({
    prompt: `Name a Resonator with a ${size} model`, group: { any: [...bodies] }, family: Family.Model,
  })),
  // an event's own quests are not story ones
  {
    prompt: "Name a main story, companion, or daily quest", group: { any: [Kind.Quest] }, refuse: [Kind.Event],
    difficulty: Difficulty.Hard, shows: [Quest, Resonator],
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
    prompt: `Name a Resonator who lives in or originated from ${nation}`, group: { any: [...tags] },
    family: Family.Nation,
    shows: [OriginRegion, LivingRegion],
  })),
];

export const QUESTIONS: Question[] = SPECS.map((spec) => ask(ANSWERS, spec));

// a question has exactly one One in a Wuwillion answer, and at least one of every other rarity but the miss
for (const q of QUESTIONS) {
  const top = q.answers.filter((a) => a.rarity === Rarity.Wuwillion).length;
  if (top !== 1) throw new Error(`"${q.prompt}" has ${top} One in a Wuwillion answers, not 1`);
  const missing = Object.values(Rarity).filter((r) => r !== Rarity.Miss && !q.answers.some((a) => a.rarity === r));
  if (missing.length) throw new Error(`"${q.prompt}" has no ${missing.map((r) => TIERS[r].label).join(", ")} answer`);
}
