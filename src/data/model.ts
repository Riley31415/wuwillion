import { OWNERS, UNTOLD, type Group } from "./group.js";
import type { Thing } from "./thing.js";
import { Rarity } from "./tiers.js";

/** a thing another owns: the thing, how well known it is that the owner has it (Common when left out), and a fact
 * told where a question asks by it (an attack's Motion Value) */
export type Member = [thing: Thing, rarity?: Rarity, note?: string];

/** What is known of a thing, the same in every question that takes it: what it owns is written once, by the owner
 * (Sword its weapons and users), its parent; what it owns are its children. */
export interface Entry {
  thing: Thing;
  /** how it reads where that is not its thing's own string (Denia the enemy, "Denia (Enemy)" in thing.ts) */
  name?: string;
  /** how well known it is that it exists; a miss unless given, for what is never an answer (a weapon type, an
   *  element): a question rates it through the link it asks it by (through()) */
  base?: Rarity;
  /** a fact told wherever it is an answer */
  note?: string;
  /** what it owns, its children: a question asking by it picks these, and explanations are built from them */
  members?: Member[];
  /** other accepted spellings: sub-skill names, shortened forms */
  aliases?: string[];
}

/** a thing as a question takes it, an answer at the rarity it has there; its note the fact told for it there: the
 * link's it was asked by, else its group's, else its own */
export interface Rated extends Entry {
  name: string;
  rarity: Rarity;
  /** why it fits that the prompt does not already say: whose it is, then which way it fits (see explain()) */
  why?: string[];
}

/** A group's things: those its file defines. A group says what a thing is, so everyone knows its things are of it;
 * what else a thing counts as is a parent (item-types.ts). */
export interface GroupList {
  group: Group;
  entries: Entry[];
}
/** every thing and every group: what questions are asked of */
export interface Pool {
  entries: Entry[];
  groups: GroupList[];
}
/** a group of the things its file defines */
export const group = (group: Group, entries: Entry[]): GroupList => ({ group, entries });
/** the files' groups */
export function pool(files: GroupList[]): Pool {
  if (new Set(files.map((g) => g.group)).size < files.length) throw new Error("a group is gathered from two files");
  return { entries: files.flatMap((g) => g.entries), groups: files };
}

/** One part of a question: its group's things in or a child of any of `any`, all of `all` (a list there any of it),
 * none of `none`, in or a child of at least so many of each `count` list, and owning at least so many of each `owns`
 * list (a 4★ or 5★ Sword: all [Sword, [4★, 5★]]) */
export interface Clause {
  /** the group its answers are of, every other thing of it refused; without one, any thing (a currency's
   *  children) */
  group?: Group;
  any?: (Thing | Group)[];
  all?: (Thing | Group | (Thing | Group)[])[];
  none?: (Thing | Group)[];
  /** at least so many of each list, a group alone its things and a thing its children: [[Group.Version, 4]] is linked
   *  to 4 or more versions, [[Thing.MainQuest, 3]] to 3 or more main quests */
  count?: [of: Thing | Group | (Thing | Group)[], least: number][];
  /** at least so many of each list among its own children, a thing alone its children: [[Thing.ResonanceLiberation,
   *  2]] owns 2 or more Liberations */
  owns?: [of: Thing | Thing[], least: number][];
}

/** a question's family (the element pairs, say): a dive asks at most one of a family */
export enum Family {
  ResonatorPair = "resonator pair",
  ResonatorNation = "resonator nation",
  ResonatorModel = "resonator model",
  Echoes = "echoes",
  Event = "event",
  Cosmetic = "cosmetic",
  Purchase = "purchase",
  Craft = "craft",
  Attack = "attack",
  Weapon = "weapon",
  Mechanics = "mechanics",
  ResonatorFact = "resonator fact",
  Activity = "activity",
  Exploration = "exploration",
  Story = "story",
  Item = "item",
  Community = "community",
}

/** a dive asks its easy questions first, then its hard ones: hard where a player might not know a single answer */
export enum Difficulty {
  Easy = "easy",
  Hard = "hard",
}

/** A question as written: its prompt, the groups it answers from, and what it refuses past their other things. */
export interface QuestionSpec {
  prompt: string;
  from: Clause[];
  /** easy unless set */
  difficulty?: Difficulty;
  /** refused too: every thing in a group here, or a child of a thing here */
  refuse?: (Thing | Group)[];
  /** names refused that are no thing anywhere (a buff without its value) */
  decoys?: string[];
  /** the family it belongs to: a dive asks at most one of a family */
  family?: Family;
}

/** A question as played: its answers at their rarities here, and the names that are wrong here. */
export interface Question {
  prompt: string;
  difficulty?: Difficulty;
  answers: Rated[];
  /** real names that are wrong here: a guess nearer one of these is not accepted */
  decoys: string[];
  family?: Family;
  /** the clauses it answers from, as written (the dev menu shows them) */
  from?: readonly Clause[];
}

export const nameOf = (entry: Entry): string => entry.name ?? entry.thing;
export const namesOf = (entry: Entry): string[] => [nameOf(entry), ...(entry.aliases ?? [])];
export const baseOf = (entry: Entry): Rarity => entry.base ?? Rarity.Miss;
/** whether the entry itself owns the thing (not the other way) */
export const owns = (entry: Entry, thing: Thing): boolean => (entry.members ?? []).some(([m]) => m === thing);

/** the pool indexed: each thing's entry, its parents (each owner with its link), each group's things with their
 * memberships, and the groups holding each thing */
interface Index {
  entry: Map<Thing, Entry>;
  parents: Map<Thing, Map<Thing, Member>>;
  groups: Map<Group, Map<Thing, Member>>;
  groupsOf: Map<Thing, Group[]>;
}
const INDEXES = new WeakMap<Pool, Index>();
function index(pool: Pool): Index {
  const cached = INDEXES.get(pool);
  if (cached) return cached;
  const entry = new Map<Thing, Entry>();
  for (const e of pool.entries) {
    if (entry.has(e.thing)) throw new Error(`${e.thing} has two entries`);
    entry.set(e.thing, e);
  }
  const known = (m: Thing, by: string): void => {
    if (!entry.has(m)) throw new Error(`${by} lists ${m}, which has no entry`);
  };
  const parents = new Map(pool.entries.map((e) => [e.thing, new Map<Thing, Member>()]));
  for (const e of pool.entries) {
    for (const [m, rarity, note] of e.members ?? []) {
      known(m, e.thing);
      parents.get(m)!.set(e.thing, [e.thing, rarity, note]);
    }
  }
  const groups = new Map<Group, Map<Thing, Member>>();
  const groupsOf = new Map<Thing, Group[]>(pool.entries.map((e) => [e.thing, []]));
  for (const g of pool.groups) {
    if (groups.has(g.group)) throw new Error(`${g.group} is gathered twice`);
    if (entry.has(g.group as string as Thing)) throw new Error(`${g.group} is both a group and a thing`);
    groups.set(g.group, new Map(g.entries.map((e): [Thing, Member] => [e.thing, [e.thing]])));
    for (const e of g.entries) groupsOf.get(e.thing)!.push(g.group);
  }
  const built = { entry, parents, groups, groupsOf };
  INDEXES.set(pool, built);
  return built;
}
/** a group's things, in their order */
export const thingsOf = (pool: Pool, group: Group): Thing[] => [...index(pool).groups.get(group)?.keys() ?? []];
/** the groups a thing is in */
export const groupsOf = (pool: Pool, of: Thing): Group[] => index(pool).groupsOf.get(of) ?? [];
/** its parents: the things owning this one (a Tower season for its boss) */
export const parentsOf = (pool: Pool, thing: Thing): Member[] => [...index(pool).parents.get(thing)?.values() ?? []];

/** a thing's rarity through a link: the tiers each is past Common, added (Rare and Uncommon make Legendary), never a
 * One in a Wuwillion unless one of them is */
const TIERS: Rarity[] = Object.values(Rarity).filter((r) => r !== Rarity.Miss);
export function through(base: Rarity, link = Rarity.Common): Rarity {
  if (base === Rarity.Miss) return base;
  const sum = TIERS[Math.min(TIERS.length - 1, TIERS.indexOf(base) + TIERS.indexOf(link))]!;
  return sum === Rarity.Wuwillion && base !== sum && link !== sum ? Rarity.Legendary : sum;
}

/** what questions ask of the pool: a thing's link to a parent, or its place in a group, as a member */
function asker(pool: Pool) {
  const ix = index(pool);
  const isGroup = (x: Thing | Group): x is Group => ix.groups.has(x as Group);
  const via = (a: Thing, x: Thing | Group): Member | undefined =>
    (isGroup(x) ? ix.groups.get(x)!.get(a) : ix.parents.get(a)!.get(x));
  const has = (a: Thing, x: Thing | Group): boolean => via(a, x) !== undefined;
  const holds = (a: Thing, all: Thing | Group | (Thing | Group)[]): boolean =>
    (Array.isArray(all) ? all : [all]).some((x) => has(a, x));
  const listOf = (of: Thing | Group | (Thing | Group)[]): (Thing | Group)[] => (Array.isArray(of) ? of
    : isGroup(of) ? [...ix.groups.get(of)!.keys()] : (ix.entry.get(of)!.members ?? []).map(([t]) => t));
  /** what a clause asks by, in the order it rates */
  const askedBy = (c: Clause): (Thing | Group)[] =>
    [...c.any ?? [], ...(c.all ?? []).flat(), ...(c.count ?? []).flatMap(([of]) => listOf(of))];
  const fits = (a: Thing, c: Clause): boolean => (!c.group || ix.groups.get(c.group)!.has(a))
    && (!c.any?.length || c.any.some((x) => has(a, x)))
    && (c.all ?? []).every((x) => holds(a, x)) && !(c.none ?? []).some((x) => has(a, x))
    && (c.count ?? []).every(([of, least]) => listOf(of).filter((x) => has(a, x)).length >= least)
    && (c.owns ?? []).every(([of, least]) =>
      listOf(of).filter((x) => owns(ix.entry.get(a)!, x as Thing)).length >= least);
  return { ix, isGroup, via, has, listOf, askedBy, fits };
}

/** every thing of the clauses with the clause it is of, at its base through the first link of the clause it has (an
 * `owns` clause's link the answer's own member). One alone is a One in a Wuwillion, the best of the rarest: one its
 * link made rarer, then one with the fewest parents (the least told of), then the earliest link's */
function rate(pool: Pool, from: readonly Clause[]): { answer: Rated; clause: Clause }[] {
  const { ix, isGroup, via, has, listOf, askedBy, fits } = asker(pool);
  const ownedBy = (c: Clause): (Thing | Group)[] => (c.owns ?? []).flatMap(([of]) => listOf(of));
  const order = from.flatMap((c) => [...askedBy(c), ...ownedBy(c)]);
  const placeIn = (list: Iterable<Thing>, a: Thing): number => [...list].indexOf(a);
  const rated = pool.entries.flatMap((e, at) => {
    const clause = from.find((c) => fits(e.thing, c));
    if (!clause) return [];
    const by = askedBy(clause).find((x) => has(e.thing, x));
    const own = by ? undefined : (e.members ?? []).find(([m]) => ownedBy(clause).includes(m));
    const link = by ? via(e.thing, by) : own;
    const rarity = through(baseOf(e), link?.[1]);
    const asked = by ?? own?.[0];
    // its place in the link's list, then in its group's (or the pool's)
    const place = [
      !by ? -1 : isGroup(by) ? placeIn(ix.groups.get(by)!.keys(), e.thing)
        : placeIn((ix.entry.get(by)!.members ?? []).map(([m]) => m), e.thing),
      clause.group ? placeIn(ix.groups.get(clause.group)!.keys(), e.thing) : at,
    ];
    const rank = [rarity === baseOf(e) ? 1 : 0, ix.parents.get(e.thing)!.size,
      asked ? order.indexOf(asked) : order.length, ...place];
    // whose it is (OWNERS), then what its clause asks by that it has or owns
    const owners = (ix.groupsOf.get(e.thing) ?? []).flatMap((g) => OWNERS[g] ?? [])
      .flatMap((g) => [...ix.parents.get(e.thing)!.keys()].filter((p) => ix.groups.get(g)!.has(p)));
    const way = [...askedBy(clause).filter((x) => has(e.thing, x)),
      ...ownedBy(clause).filter((m) => owns(e, m as Thing))].filter((x) => !owners.includes(x as Thing));
    const facts = [owners, [...new Set(way)]];
    return [{ answer: { ...e, name: nameOf(e), rarity, note: link?.[2] ?? e.note }, clause, rank, facts }];
  });
  // a fact every answer gives restates the prompt (a Resonator question's Resonators all Resonators)
  const given = new Map<Thing | Group, number>();
  for (const r of rated) for (const x of new Set(r.facts.flat())) given.set(x, (given.get(x) ?? 0) + 1);
  const named = (x: Thing | Group): string => (isGroup(x) ? x : nameOf(ix.entry.get(x)!));
  const untold = (x: Thing | Group): boolean => !isGroup(x) && ix.groupsOf.get(x)!.some((g) => UNTOLD.includes(g));
  // nor what its own name says, letters and digits alone (Phantom: Gulpuff's Gulpuff)
  const plain = (s: string): string => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
  const why = (facts: (Thing | Group)[][], name: string): Pick<Rated, "why"> => {
    const tells = (x: Thing | Group): boolean => given.get(x)! < rated.length && !untold(x)
      && !plain(name).includes(plain(named(x)));
    const told = facts.map((f) => listed(f.filter(tells).map(named))).filter(Boolean);
    return told.length ? { why: told } : {};
  };
  const rarest = Math.max(...rated.map((r) => TIERS.indexOf(r.answer.rarity)));
  const top = rated.filter((r) => TIERS.indexOf(r.answer.rarity) === rarest)
    .reduce<(typeof rated)[number] | undefined>((a, b) => (!a || ahead(b.rank, a.rank) ? b : a), undefined);
  return rated.map((r) => {
    const answer = { ...r.answer, ...why(r.facts, r.answer.name) };
    return {
      answer: r === top ? { ...answer, rarity: Rarity.Wuwillion }
        : answer.rarity === Rarity.Wuwillion ? { ...answer, rarity: Rarity.Legendary } : answer,
      clause: r.clause,
    };
  });
}
// a list of names, the first few and how many more
const SHOWN = 3;
const listed = (names: string[]): string =>
  names.slice(0, SHOWN).join(", ") + (names.length > SHOWN ? ` +${names.length - SHOWN} more` : "");
/** an answer's explanation: why it fits, then the note on its link */
export const explain = (answer: Rated): string =>
  [...answer.why ?? [], ...answer.note ? [answer.note] : []].join(" · ");
// whether rank `a` comes before `b`: the first place they differ, lower first
function ahead(a: number[], b: number[]): boolean {
  const i = a.findIndex((x, j) => x !== b[j]);
  return i >= 0 && a[i]! < b[i]!;
}
export const query = (pool: Pool, from: readonly Clause[]): Rated[] => rate(pool, from).map((r) => r.answer);

// a question refuses every other thing of its groups and what its `refuse` names, less the names its own answers
// share (plain "Rover")
export function ask(pool: Pool, spec: QuestionSpec): Question {
  const { has } = asker(pool);
  const answers = query(pool, spec.from);
  const miss = answers.find((a) => baseOf(a) === Rarity.Miss);
  if (miss) throw new Error(`"${spec.prompt}" takes ${miss.name}, which has no base: a miss is never an answer`);
  const own = new Set(answers.flatMap(namesOf));
  const refusals = [...spec.from.flatMap((c) => (c.group ? [c.group] : [])), ...spec.refuse ?? []];
  const refused = pool.entries.filter((e) => refusals.some((r) => has(e.thing, r)));
  const decoys = [...new Set([...refused.flatMap(namesOf), ...(spec.decoys ?? [])])].filter((n) => !own.has(n));
  return {
    prompt: spec.prompt, difficulty: spec.difficulty, answers, decoys, family: spec.family, from: spec.from,
  };
}
