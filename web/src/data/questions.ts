import { Difficulty, Family, QuestionVersion, ask, namesOf, pool, query, type Clause, type Question, type QuestionSpec, type Rated, type Thing } from "./model.js";
import { Group } from "./group.js";
import { Action } from "./items/action.js";
import { ActionType } from "./items/action-type.js";
import { Banner } from "./items/banner.js";
import { Bundle } from "./items/bundle.js";
import { Collaboration } from "./items/collaboration.js";
import { CommunityMember } from "./items/community-member.js";
import { CommunityType } from "./items/community-type.js";
import { Cosmetic } from "./items/cosmetic.js";
import { CosmeticType } from "./items/cosmetic-type.js";
import { Consumable } from "./items/consumable.js";
import { Currency } from "./items/currency.js";
import { DamageType } from "./items/damage-type.js";
import { Debuff } from "./items/debuff.js";
import { Element } from "./items/element.js";
import { Enemy } from "./items/enemy.js";
import { EnemyStat } from "./items/enemy-stat.js";
import { EnemyType } from "./items/enemy-type.js";
import { Activity } from "./items/activity.js";
import { ActivityType } from "./items/activity-type.js";
import { Exploration } from "./items/exploration.js";
import { ExplorationType } from "./items/exploration-type.js";
import { Faction } from "./items/faction.js";
import { Food } from "./items/food.js";
import { ForteResource } from "./items/forte-resource.js";
import { ItemSource } from "./items/item-source.js";
import { ItemType } from "./items/item-type.js";
import { MapRegion } from "./items/map-region.js";
import { MarketingMaterial } from "./items/marketing-material.js";
import { Material } from "./items/material.js";
import { MatrixSeason } from "./items/matrix-season.js";
import { MotionValue } from "./items/motion-value.js";
import { Npc } from "./items/npc.js";
import { NpcType } from "./items/npc-type.js";
import { OptimizationTechnique } from "./items/optimization-technique.js";
import { OutroEffect } from "./items/outro-effect.js";
import { Passive } from "./items/passive.js";
import { Quest } from "./items/quest.js";
import { QuestType } from "./items/quest-type.js";
import { Resonator } from "./items/resonator.js";
import { ResonatorArchetype } from "./items/resonator-archetype.js";
import { ResonatorStat } from "./items/resonator-stat.js";
import { ResonatorType } from "./items/resonator-type.js";
import { Sonata } from "./items/sonata.js";
import { Song } from "./items/song.js";
import { Subregion } from "./items/subregion.js";
import { SupplyPack } from "./items/supply-pack.js";
import { TowerSeason } from "./items/tower-season.js";
import { Version } from "./items/version.js";
import { VersionTitle } from "./items/version-title.js";
import { VisualForm } from "./items/visual-form.js";
import { WastesSeason } from "./items/wastes-season.js";
import { WastesToken } from "./items/wastes-token.js";
import { Weapon } from "./items/weapon.js";
import { WeaponType } from "./items/weapon-type.js";
import { Rarity, TIERS } from "./tiers.js";

// rarity everywhere is how readily players name it: Dec 2026 popularity, launch and free units, signatures;
// the One in a Wuwillion: known of but rarely named (see docs/rarity.md); a meme only where asked indirectly.
// An answer's rarity in a question is its own through the link the question asks it by (model.ts's through())
// every Resonator, and every weapon, is one group; their stars are things owning them
const RESONATOR = [Group.Resonator];
/** a clause of the Resonators */
const resonators = (c: Omit<Clause, "group">): Clause[] => RESONATOR.map((group) => ({ group, ...c }));
/** clauses of the Resonators and of the NPCs who are Resonators, every other NPC refused: an NPC is rated by how well
 * known it is that they are one */
const resonatorsAndNpcs = ({ any, all = [], ...c }: Omit<Clause, "group">): Clause[] => [
  ...resonators({ any, all, ...c }),
  { group: Group.Npc, all: [NpcType.ResonatorNpc, ...any ? [any] : [], ...all], ...c },
];
const WEAPON = [Group.Weapon];
const weapons = (c: Omit<Clause, "group">): Clause[] => WEAPON.map((group) => ({ group, ...c }));
const ENEMY = [Group.Enemy];
const enemies = (c: Omit<Clause, "group">): Clause[] => ENEMY.map((group) => ({ group, ...c }));

export const POOL = pool([Resonator, ResonatorType, Element, Weapon, WeaponType, Sonata, Action, WastesToken,
  DamageType, ActionType, MotionValue, ResonatorArchetype, Debuff, ForteResource, ResonatorStat, EnemyStat, Activity,
  ActivityType, QuestType, Song, Quest, Subregion, Currency, Bundle, Exploration, ExplorationType, Consumable, Food,
  Collaboration, Npc, NpcType, Faction, SupplyPack, Material, OutroEffect, Cosmetic, CosmeticType, VisualForm, Passive,
  VersionTitle, Banner, Enemy, EnemyType, MapRegion, CommunityMember, MatrixSeason, TowerSeason, WastesSeason,
  OptimizationTechnique, Version, ItemType, ItemSource, CommunityType, MarketingMaterial]);

// a Resonator ran in each version of every banner featuring it, a selector's too; a pick of Resonators released in
// different versions (the newcomers' New Voyage) is no run
const ENTRY = new Map(POOL.entries.map((e) => [e.thing, e]));
/** a thing's name, as it reads */
const named = (t: Thing): string => ENTRY.get(t)!.name;
const VERSIONS = new Set<Thing>(Object.values(Version));
const versionsOf = (t: Thing): Thing[] => ENTRY.get(t)!.parents.map(([p]) => p).filter((p) => VERSIONS.has(p));
const RESONATORS = new Set<Thing>(Object.values(Resonator));
for (const banner of Object.values(Banner)) {
  const featured = POOL.entries.filter((e) => RESONATORS.has(e.thing) && e.parents.some(([p]) => p === banner));
  if (new Set(featured.map((e) => versionsOf(e.thing)[0])).size > 1) continue;
  for (const e of featured) {
    for (const v of versionsOf(banner)) if (!e.parents.some(([p]) => p === v)) e.parents.push([v]);
  }
}

// a buff's names with its value taken out: "Basic Amp" alone is refused where the answer is "Basic Amp 38%"
const withoutNumbers = (items: Rated[]): string[] =>
  items.flatMap(namesOf).filter((n) => /\d/.test(n)).map((n) => n.replace(/\s*\+?\d[\d.]*%?/g, ""));

const article = (word: string): string => (/^[AEIOU]/.test(word) ? "an" : "a");
// every pair of the items, in their order
const pairs = <T>(items: T[]): [T, T][] => items.flatMap((a, i) => items.slice(i + 1).map((b): [T, T] => [a, b]));
// every pair, ordered round a circle of the items so each comes first about as often (twice each, of five): the first
// asked gives the pair's One in a Wuwillion
const turns = <T>(items: T[], circle = items): [T, T][] => pairs(items).map(([a, b]): [T, T] => {
  const ahead = (circle.indexOf(b) - circle.indexOf(a) + circle.length) % circle.length;
  return ahead * 2 < circle.length || (ahead * 2 === circle.length && circle.indexOf(a) < circle.indexOf(b))
    ? [a, b] : [b, a];
});

// a cosmetic of any of these kinds, every other cosmetic refused; the vehicles' kinds
const cosmetic = (...types: Thing[]): Clause => ({ group: Group.Cosmetic, any: types });
const VEHICLE = [CosmeticType.BikeLivery, CosmeticType.BikeSticker, CosmeticType.BikeAccessory,
  CosmeticType.BikeChassis, CosmeticType.BikeModelSet, CosmeticType.GarageTheme, CosmeticType.MechsuitLivery,
  CosmeticType.MechsuitAppearance];

// the weapon types, each owning its weapons and its users, and the elements
const WEAPON_TYPES = [WeaponType.Broadblade, WeaponType.Sword, WeaponType.Pistols,
  WeaponType.Gauntlets, WeaponType.Rectifier];
const ELEMENTS = [Element.Havoc, Element.Fusion, Element.Aero, Element.Electro, Element.Glacio, Element.Spectro];
// the elements' turns: Glacio before Aero, as Youhu is rarer than Jianxin
const ELEMENT_CIRCLE = [Element.Havoc, Element.Fusion, Element.Glacio, Element.Electro, Element.Aero, Element.Spectro];

// an echo has a cost, a class or an echo trait
const ECHO: Thing[] = [EnemyType.OneCost, EnemyType.ThreeCost, EnemyType.FourCost, EnemyType.EchoTransforms,
  EnemyType.EchoSummons, EnemyType.TeamBuff, EnemyType.OverlordClass, EnemyType.CalamityClass,
  EnemyType.NightmareEcho, CosmeticType.PhantomEcho];
// a mode's bosses are whatever is fought in it; of all three (deprecated), rated by the first of those it has
const BOSSES: [string, Clause[]][] = [
  ["Hologram", enemies({ any: [Activity.TacticalHologram] })],
  ["ToA", enemies({ count: [[Group.TowerSeason, 1]] })],
  ["Endstate Matrix", enemies({ count: [[Group.MatrixSeason, 1]] })],
];
const BOSS = BOSSES.flatMap(([, from]) => from);

// a Resonator or enemy of an element (or whatever else has it, the Strider Mechsuit), a Resonator or weapon of a weapon
// type: the Resonators come to mind first
const RESONATOR_EASE = 2;
function ofElement(element: Thing): QuestionSpec {
  return {
    prompt: `Name ${article(named(element))} ${named(element)} Resonator or Tacet Discord`, family: Family.Element,
    from: [...resonators({ any: [element], ease: RESONATOR_EASE }), ...enemies({ any: [element] }),
      { any: [element] }],
  };
}
function ofWeaponType(type: Thing): QuestionSpec {
  const one = named(type).replace(/s$/, "");
  return {
    prompt: `Name ${article(one)} ${one} Resonator or weapon`, family: Family.Weapon,
    from: [...resonators({ any: [type], ease: RESONATOR_EASE }), ...weapons({ any: [type] })],
  };
}

// deprecated, the three pairs: the element and the resonator weapon ones one family, the weapon type ones another
function elementPair(one: Thing, other: Thing): QuestionSpec {
  return {
    prompt: `Name ${article(named(one))} ${named(one)} or ${named(other)} Resonator`, family: Family.ResonatorPair,
    added: QuestionVersion.Launch,
    from: resonators({ any: [one, other] }), deprecated: QuestionVersion.Day7,
  };
}

// a weapon of either of two types
function weaponPair(a: Thing, b: Thing): QuestionSpec {
  // one weapon: "a Pistol or Gauntlet weapon", not the type names' plurals
  const [one, other] = [a, b].map((t) => named(t).replace(/s$/, ""));
  return {
    prompt: `Name ${article(one!)} ${one} or ${other} weapon`, family: Family.Weapon, added: QuestionVersion.Launch,
    from: weapons({ any: [a, b] }), deprecated: QuestionVersion.Day7,
  };
}

// a resonator who uses either of two weapon types
function wielderPair(a: Thing, b: Thing): QuestionSpec {
  // one weapon: "uses a Pistol or Gauntlet", not the type names' plurals
  const [one, other] = [a, b].map((t) => named(t).replace(/s$/, ""));
  return {
    prompt: `Name a Resonator who uses ${article(one!)} ${one} or ${other}`, family: Family.ResonatorPair,
    added: QuestionVersion.Launch,
    from: resonators({ any: [a, b] }), deprecated: QuestionVersion.Day7,
  };
}

const SPECS: QuestionSpec[] = [
  // every other skill is a wrong answer, less a skill that holds one (its tab title is the same attack)
  ...[ActionType.ResonanceLiberation, ActionType.ResonanceSkill, ActionType.BasicAttack, ActionType.HeavyAttack]
    .map((type): QuestionSpec => ({
      prompt: `Name any ${named(type)}`, family: Family.Attack, added: QuestionVersion.Launch,
      from: [{ group: Group.Action, any: [type] }], difficulty: Difficulty.Hard,
    })),
  // a Forte Circuit move, or one elsewhere in the kit that spends or needs its resource (Scarlet Coda's 6 Notes)
  {
    prompt: "Name a Forte Circuit Attack", family: Family.Attack, added: QuestionVersion.Launch,
    from: [{ group: Group.Action, any: [ActionType.ForteCircuit] }],
    difficulty: Difficulty.Hard,
  },
  // at skill Lv 10, every hit of one press summed (phrololab's kits), its sub-move the answer; a kit's own
  // buffs count, teammates' don't; here alone a limited 5★ is at Sequence 0 (Rovers, 4★ and standard 5★ at S6)
  {
    prompt: "Name an attack with at least 500% total Motion Value", family: Family.Attack, difficulty: Difficulty.Hard,
    added: QuestionVersion.Launch,
    from: [{ group: Group.Action, any: [MotionValue.Over500] }],
  },
  // a resonator, an Outro's own name, a Shield (no Outro gives one) or a buff without its value is refused
  {
    prompt: "Name an Outro buff or effect", family: Family.ResonatorFact, from: [{ group: Group.OutroEffect }],
    added: QuestionVersion.Launch,
    refuse: [...RESONATOR, ActionType.OutroSkill],
    decoys: ["Shielding", "Shield", ...withoutNumbers(query(POOL, [{ group: Group.OutroEffect }]))],
  },
  ...turns(ELEMENTS, ELEMENT_CIRCLE).map(([a, b]) => elementPair(a, b)),
  ...ELEMENTS.map(ofElement),
  {
    prompt: "Name a 4★ weapon in Wuthering Waves", family: Family.Weapon, added: QuestionVersion.Launch,
    from: weapons({ any: [WeaponType.FourStarWeapon] }), tell: WEAPON_TYPES,
  },
  {
    prompt: "Name a 5★ signature weapon", family: Family.Weapon, added: QuestionVersion.Launch,
    from: weapons({ any: [WeaponType.SignatureFiveStarWeapon] }),
  },
  // a passive's title or a buff its text names, told by its weapon alone; the weapon's own name is refused
  {
    prompt: "Name a weapon's passive or buff", family: Family.Weapon, refuse: WEAPON, added: QuestionVersion.Launch,
    from: [{ group: Group.Passive }],
    difficulty: Difficulty.Hard,
  },
  ...turns(WEAPON_TYPES).map(([a, b]) => weaponPair(a, b)),
  ...turns(WEAPON_TYPES).map(([a, b]) => wielderPair(a, b)),
  ...WEAPON_TYPES.map(ofWeaponType),
  { prompt: "Name an Echo Sonata set", added: QuestionVersion.Launch, from: [{ group: Group.Sonata }] },
  {
    prompt: "Name a ToA, Hologram, or Endstate Matrix boss", family: Family.Activity, added: QuestionVersion.Launch,
    from: BOSS, deprecated: QuestionVersion.Day7,
  },
  ...BOSSES.map(([mode, from]): QuestionSpec => (
    { prompt: `Name ${article(mode)} ${mode} boss`, family: Family.Activity, from })),
  {
    prompt: "Name a past or present Whimpering Wastes token", family: Family.Activity, added: QuestionVersion.Launch,
    from: [{ group: Group.WastesToken }],
    difficulty: Difficulty.Hard,
  },
  // a boss of either class, echo or not; every other enemy is refused
  {
    prompt: "Name an Overlord or Calamity Class boss", family: Family.Echoes, added: QuestionVersion.Launch,
    from: enemies({ any: [EnemyType.OverlordClass, EnemyType.CalamityClass] }), refuse: ECHO,
  },
  {
    prompt: "Name a 1 Cost Tacet Discord", from: enemies({ any: [EnemyType.OneCost] }), added: QuestionVersion.Launch,
      family: Family.Echoes,
    difficulty: Difficulty.Hard, refuse: ECHO,
  },
  {
    prompt: "Name a 3 Cost Tacet Discord", from: enemies({ any: [EnemyType.ThreeCost] }), added: QuestionVersion.Launch,
    family: Family.Echoes, difficulty: Difficulty.Hard, refuse: ECHO,
  },
  // a "Nightmare: X" echo, its base echo's name an alias, each by the version it came in
  {
    prompt: "Name a Nightmare echo", family: Family.Echoes, difficulty: Difficulty.Hard, added: QuestionVersion.Launch,
    from: enemies({ any: [EnemyType.NightmareEcho] }), refuse: ECHO,
  },
  // a "Phantom: X" skin, its base echo's name an alias (a Nightmare form's Phantom under its base's), each by the
  // version it came in
  {
    prompt: "Name a Phantom echo", family: Family.Echoes, difficulty: Difficulty.Hard, added: QuestionVersion.Launch,
    from: [{ group: Group.Cosmetic, any: [CosmeticType.PhantomEcho] }], refuse: ECHO,
  },
  // its Echo Skill (encore.moe's kit) transforms you; every other echo summons, bar a few that do neither
  {
    prompt: "Name an echo that transforms you", family: Family.Echoes, added: QuestionVersion.Launch,
    from: enemies({ any: [EnemyType.EchoTransforms] }),
    refuse: ECHO,
  },
  {
    prompt: "Name a summoned echo (not transformation)", family: Family.Echoes, added: QuestionVersion.Launch,
    from: enemies({ any: [EnemyType.EchoSummons] }),
    refuse: ECHO,
  },
  {
    prompt: "Name a main slot echo with a team or Outro buff when pressed", family: Family.Echoes,
    added: QuestionVersion.Launch,
    from: enemies({ any: [EnemyType.TeamBuff] }),
    refuse: ECHO,
  },
  // the launch echoes, any cost; every later one is refused
  {
    prompt: "Name an echo from version 1.0", family: Family.Echoes, added: QuestionVersion.Launch,
    from: enemies({ all: [Version.V1_0, [EnemyType.OneCost, EnemyType.ThreeCost, EnemyType.FourCost]] }), refuse: ECHO,
  },
  {
    prompt: "Name a region in Wuthering Waves", from: [{ group: Group.MapRegion }, { group: Group.Subregion }],
    added: QuestionVersion.Launch,
  },
  {
    prompt: "Name a damage type in Wuthering Waves", family: Family.Mechanics, added: QuestionVersion.Launch,
    from: [{ group: Group.DamageType }],
    decoys: ["Havoc Bane", "Havoc Bane Damage", "Bane DMG", "Bane Damage"],
  },
  {
    prompt: "Name a type of combat action", family: Family.Mechanics, added: QuestionVersion.Launch,
    from: [{ group: Group.ActionType }],
  },
  // swaps, cancels and how a team shares its turns: what a rotation guide teaches past the casts themselves
  {
    prompt: "Name a rotation style or optimization technique", family: Family.Mechanics, difficulty: Difficulty.Hard,
    added: QuestionVersion.Launch,
    from: [{ group: Group.OptimizationTechnique }],
  },
  {
    prompt: "Name a Resonator team archetype", family: Family.Mechanics, added: QuestionVersion.Launch,
    from: [{ group: Group.ResonatorArchetype }],
  },
  {
    prompt: "Name a Resonator with a movement or exploration mechanic", family: Family.ResonatorFact,
    added: QuestionVersion.Launch,
    from: resonators({ any: [ResonatorType.ExplorationMechanic] }),
  },
  {
    prompt: "Name a limited 5★ Resonator whose banner ran four or more times", family: Family.ResonatorFact,
    added: QuestionVersion.Launch,
    from: resonators({ count: [[Group.Version, 4]] }), difficulty: Difficulty.Hard,
  },
  // every Resonator to S6: what only a Sequence gives is rarer through its link, its note saying which (rarity.md)
  {
    prompt: "Name a Resonator who heals", from: resonators({ any: [ResonatorArchetype.Healing] }),
    added: QuestionVersion.Launch,
    family: Family.ResonatorFact,
  },
  {
    prompt: "Name a Resonator who gives a shield", from: resonators({ any: [ResonatorArchetype.Shield] }),
    added: QuestionVersion.Launch,
    family: Family.ResonatorFact,
  },
  // its own Coordinated Attack, Sequences as for heals (Calcharo's S6), checked in both the EN and CN kit text
  {
    prompt: "Name a Resonator with a Coordinated Attack", family: Family.ResonatorFact, added: QuestionVersion.Launch,
    from: resonators({ any: [ResonatorArchetype.HasCoordinatedAttack] }),
  },
  // a visual form: their body or look visibly changed, even a little; a weapon or summon alone is not one; any outfit
  // but the default one counts
  {
    prompt: "Name any Resonator's alternate visual form", family: Family.Cosmetic, added: QuestionVersion.Launch,
    from: [{ group: Group.VisualForm }, cosmetic(CosmeticType.ResonatorAppearance)],
  },
  // a being or machine that acts for its Resonator (npc-type.ts); a form (the transform question's) is not one
  {
    prompt: "Name a Resonator's companion or summon", family: Family.ResonatorFact, added: QuestionVersion.Launch,
    from: [{ any: [NpcType.Companion] }], refuse: [Group.VisualForm, ...RESONATOR],
  },
  // by the game's own word, in a profile or the main story's text (encore.moe), as its note tells: an NPC is asked by
  // that link, for its note
  {
    prompt: "Name a Resonator who is at least 100 years old", family: Family.ResonatorFact, difficulty: Difficulty.Hard,
    added: QuestionVersion.Launch,
    from: [...resonators({ any: [ResonatorType.Centenarian] }),
      { group: Group.Npc, any: [ResonatorType.Centenarian], all: [NpcType.ResonatorNpc] }],
  },
  // a Resonator who speaks in the quest (encore.moe's story text; aza.gg's for Thaw of Eons' parts); an act's parts
  // count as the act
  {
    prompt: "Name a Resonator who has appeared in 3 or more main quests", family: Family.ResonatorFact,
    added: QuestionVersion.Launch,
    difficulty: Difficulty.Hard,
    from: resonatorsAndNpcs({ count: [[QuestType.MainQuest, 3]] }),
  },
  // the wiki's Companion Story list: Zani's (2.3) is the last
  {
    prompt: "Name a Resonator with a Companion Story", family: Family.ResonatorFact, added: QuestionVersion.Launch,
    from: resonators({ count: [[QuestType.CompanionQuest, 1]] }),
  },
  {
    prompt: "Name a Resonator who has more than 1 Resonance Liberation", family: Family.ResonatorFact,
    added: QuestionVersion.Launch,
    from: resonators({ owns: [[ActionType.ResonanceLiberation, 2]] }),
  },
  {
    prompt: "Name a faction in Wuthering Waves", family: Family.Story, from: [{ group: Group.Faction }],
    added: QuestionVersion.Launch,
  },
  {
    prompt: "Name a Resonator outfit or accessory", family: Family.Cosmetic, added: QuestionVersion.Launch,
    from: [cosmetic(CosmeticType.ResonatorAppearance, CosmeticType.DefaultOutfit, CosmeticType.ResonatorAccessory)],
  },
  {
    prompt: "Name a weapon projection (skin)", family: Family.Cosmetic, difficulty: Difficulty.Hard,
    added: QuestionVersion.Launch,
    from: [cosmetic(CosmeticType.WeaponProjection)],
  },
  {
    prompt: "Name a type of cosmetic in Wuthering Waves", family: Family.Cosmetic, added: QuestionVersion.Launch,
    from: [{ group: Group.CosmeticType }],
  },
  // the other kinds of cosmetic: gliders and vehicles; the first question's are refused
  {
    prompt: "Name a glider skin or vehicle cosmetic", family: Family.Cosmetic, difficulty: Difficulty.Hard,
    added: QuestionVersion.Launch,
    from: [cosmetic(CosmeticType.GliderSkin, ...VEHICLE)],
    refuse: [Group.CosmeticType],
  },
  // what real money buys, Lunite's top-ups and paid liveries too; a free skin (Perpetual Spark), a free livery, a
  // currency or the money itself is a wrong answer
  {
    prompt: "Name an item or bundle sold for real money 🐋", added: QuestionVersion.Launch,
    from: [{ any: [Currency.RealMoney] }],
    difficulty: Difficulty.Hard, family: Family.Purchase,
    refuse: [Group.Bundle, Group.Cosmetic, Group.CosmeticType, Group.Currency],
  },
  // an outfit or bundle the shop sells for Lunite, or Astrite; an outfit it never sold, another currency or real
  // money is a wrong answer
  {
    prompt: "Name something you can buy with Lunite", family: Family.Purchase, added: QuestionVersion.Launch,
    from: [{ any: [Currency.Lunite] }],
    refuse: [Group.Cosmetic, Group.CosmeticType, Group.Currency, Group.Bundle, ...Object.values(Currency)],
  },
  {
    prompt: "Name a Resonator combat or menu stat", family: Family.Mechanics, added: QuestionVersion.Launch,
    from: [{ group: Group.ResonatorStat }],
  },
  {
    prompt: "Name an Enemy combat stat", family: Family.Mechanics, added: QuestionVersion.Launch,
    from: [{ group: Group.EnemyStat }],
    // the target-side cuts, no stat of the enemy's own, are a letter or three from DMG Reduction
    decoys: ["DEF Reduction", "RES Reduction"],
  },
  {
    prompt: "Name a Wuthering Waves debuff", family: Family.Mechanics, added: QuestionVersion.Launch,
    from: [{ group: Group.Debuff }],
    // the general Tune names: each variant is the answer
    decoys: ["Tune Shifting", "Tune Interfered"],
  },
  // of every form a Resonator has; the energies and Stamina all have, and what marks an enemy, are refused
  {
    prompt: "Name a Resonator's forte gauge or resource", family: Family.Mechanics, difficulty: Difficulty.Hard,
    from: [{ group: Group.ForteResource }], refuse: [Group.Debuff],
    decoys: ["Resonance Energy", "Concerto Energy", "Concerto", "Stamina", "STA"],
  },
  {
    prompt: "Name an in-game currency", family: Family.Item, added: QuestionVersion.Launch,
    // each came in a version; real money (USD, cash), which did not, is refused
    from: [{ group: Group.Currency, count: [[Group.Version, 1]] }],
  },
  {
    prompt: "Name a Wuthering Waves game mode", family: Family.Activity, added: QuestionVersion.Launch,
    from: [{ group: Group.Activity, any: [ActivityType.GameMode] }],
  },
  // a reward claimed with Waveplates (the 4.0 data's claim costs); Nightmare Nests, Holograms and the Tower are free,
  // and the items that give Waveplates are refused
  {
    prompt: "Name a place you can spend Waveplates", family: Family.Activity, added: QuestionVersion.Launch,
    from: [{ group: Group.Activity, any: [Currency.Waveplate] }],
    decoys: ["Crystal Solvent", "Waveplate Crystal"],
  },
  {
    prompt: "Name an exploration tool or utility", family: Family.Exploration, added: QuestionVersion.Launch,
    from: [{ any: [ExplorationType.Utility] }],
  },
  {
    prompt: "Name an exploration minigame or collectable", family: Family.Exploration, added: QuestionVersion.Launch,
    from: [{ any: [ExplorationType.Collectable, ExplorationType.Puzzle, ExplorationType.Minigame,
      ExplorationType.CombatChallenge, ExplorationType.Obstacle, ExplorationType.ScenicSpot] }],
    refuse: [ExplorationType.Utility],
  },
  // an ingredient counts only if ascension or Synthesis takes it too: what Cooking alone takes is refused
  {
    prompt: "Name an ascension or synthesis material", family: Family.Item, difficulty: Difficulty.Hard,
    added: QuestionVersion.Launch,
    from: [
      { group: Group.Material, none: [ItemType.Ingredient] },
      { group: Group.Material, any: [ItemType.AscensionMaterial, ItemType.MedicinalMaterial] },
    ],
  },
  // Cooking's ingredients count, raw or processed (Tofu); the next question refuses them, bar the few that Synthesis
  // makes
  {
    prompt: "Name an ingredient or food you can cook", family: Family.Craft, added: QuestionVersion.Launch,
    from: [{ group: Group.Food }, { any: [ItemType.Ingredient] }],
    refuse: [ItemSource.Synthesizable, ItemSource.Forgeable],
  },
  {
    prompt: "Name an item you can craft that isn't food", family: Family.Craft, added: QuestionVersion.Launch,
    from: [{ any: [ItemSource.Synthesizable, ItemSource.Forgeable] }], refuse: [Group.Food, ItemType.Ingredient],
  },
  {
    prompt: "Name a supply pack or redeemable box item", family: Family.Item, from: [{ group: Group.SupplyPack }],
    added: QuestionVersion.Launch,
  },
  {
    prompt: "Name a company or IP Wuthering Waves has collabed with", from: [{ group: Group.Collaboration }],
    added: QuestionVersion.Launch,
  },
  {
    prompt: "Name a type of marketing material used by Wuthering Waves", difficulty: Difficulty.Hard,
    from: [{ group: Group.MarketingMaterial }],
  },
  { prompt: "Name a Wuthering Waves theorycrafter or dataminer", difficulty: Difficulty.Hard, family: Family.Community,
    added: QuestionVersion.Launch,
    from: [{ any: [CommunityType.Theorycrafter] }], refuse: [Group.CommunityMember] },
  { prompt: "Name a Wuthering Waves speedrunner or score pusher", difficulty: Difficulty.Hard, family: Family.Community,
    added: QuestionVersion.Launch,
    from: [{ any: [CommunityType.Speedrunner] }], refuse: [Group.CommunityMember] },
  { prompt: "Name a Wuthering Waves tool or calc website", family: Family.Community, added: QuestionVersion.Launch,
    from: [{ any: [CommunityType.ToolSite] }], refuse: [Group.CommunityMember] },
  { prompt: "Name a Kuro Games employee", difficulty: Difficulty.Hard, family: Family.Community,
    added: QuestionVersion.Launch,
    from: [{ any: [CommunityType.KuroEmployee] }], refuse: [Group.CommunityMember] },
  { prompt: "Name a Wuthering Waves content creator", family: Family.Community, added: QuestionVersion.Launch,
    from: [{ any: [CommunityType.ContentCreator] }], refuse: [Group.CommunityMember] },
  {
    prompt: "Name a Wuthering Waves version update's title", added: QuestionVersion.Launch,
    from: [{ group: Group.VersionTitle }],
    difficulty: Difficulty.Hard,
  },
  {
    prompt: "Name a Wuthering Waves radio song, EP, or OST", from: [{ group: Group.Song }],
    added: QuestionVersion.Launch,
    difficulty: Difficulty.Hard,
  },
  {
    prompt: "Name a permanent event in Wuthering Waves", family: Family.Event, added: QuestionVersion.Launch,
    from: [{ group: Group.Activity, any: [ActivityType.PermanentEvent] }],
  },
  // the standard and new players' Convenes count too; a resonator or weapon named alone is refused, and the
  // standard weapon one is a choice of banners, not one
  {
    prompt: "Name a banner in Wuthering Waves", added: QuestionVersion.Launch,
    from: [{ group: Group.Banner }], tell: [Group.Resonator, Group.Weapon],
    refuse: [...RESONATOR, ...WEAPON], decoys: ["Standard Weapon Convene"],
  },
  {
    prompt: "Name a past or present non-permanent event", family: Family.Event, added: QuestionVersion.Launch,
    from: [{ group: Group.Activity, any: [ActivityType.LimitedEvent] }],
    difficulty: Difficulty.Hard,
  },
  {
    prompt: "Name an NPC from the story or world", family: Family.Story, added: QuestionVersion.Launch,
    from: [{ group: Group.Npc }], refuse: [...RESONATOR],
  },
  // a size is the bodies a player would call it: short takes the MS one too
  ...([
    ["short", [ResonatorType.FemaleS, ResonatorType.FemaleMS, ResonatorType.MaleS]],
    ["medium", [ResonatorType.FemaleM, ResonatorType.MaleM]],
    ["tall", [ResonatorType.FemaleXL, ResonatorType.MaleXL, ResonatorType.FemaleZ, ResonatorType.FemaleZ2]],
  ] as const).map(([size, bodies]): QuestionSpec => ({
    prompt: `Name a Resonator with a ${size} model`, family: Family.ResonatorModel, added: QuestionVersion.Launch,
    from: [...resonatorsAndNpcs({ any: [...bodies] }), { group: Group.VisualForm, any: [...bodies] }],
  })),
  // an event's own quests are not story ones
  {
    prompt: "Name a main, side, daily, companion, or exploration quest", family: Family.Story, refuse: [Group.Activity],
    added: QuestionVersion.Launch,
    difficulty: Difficulty.Hard,
    from: [{
      group: Group.Quest,
      any: [QuestType.MainQuest, QuestType.MainQuestPart, QuestType.SideQuest, QuestType.DailyQuest,
        QuestType.CompanionQuest, QuestType.ExplorationQuest],
    }],
    tell: [Group.Resonator],
  },
  ...([
    ["Huanglong or Mengzhou", [MapRegion.Huanglong, MapRegion.Mengzhou]],
    ["the Black Shores", [MapRegion.TheBlackShores]],
    ["Rinascita or Septimont", [MapRegion.Rinascita, MapRegion.Septimont]],
    ["Lahai-Roi or Ashinohara", [MapRegion.LahaiRoi, MapRegion.Ashinohara]],
    ["the New Federation", [MapRegion.TheNewFederation]],
  ] as const).map(([nation, tags]): QuestionSpec => ({
    prompt: `Name a Resonator who lives in or originated from ${nation}`, added: QuestionVersion.Launch,
    from: resonatorsAndNpcs({ any: [...tags] }),
    family: Family.ResonatorNation,
  })),
];

export const QUESTIONS: Question[] = SPECS.map((spec) => ask(POOL, spec));

// a question has exactly one One in a Wuwillion answer, and at least one of every other rarity but the miss
for (const q of QUESTIONS) {
  const top = q.answers.filter((a) => a.rarity === Rarity.Wuwillion).length;
  if (top !== 1) throw new Error(`"${q.prompt}" has ${top} One in a Wuwillion answers, not 1`);
  const missing = Object.values(Rarity).filter((r) => r !== Rarity.Miss && !q.answers.some((a) => a.rarity === r));
  if (missing.length) {
    throw new Error(`"${q.prompt}" has no ${missing.map((r) => TIERS[r].label).join(", ")} answer`);
  }
}
