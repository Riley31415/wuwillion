import { OWNERS, UNTOLD, type Group } from "./group.js";
import { Rarity } from "./tiers.js";

/** a thing: its key in its group's file (Weapon.Persevere is "Persevere") */
export type Thing = string & { readonly thing: unique symbol };
/** a link: the thing at its other end, how well known the link is (Common when left out), and a fact told where a
 * question asks by it (an attack's Motion Value) */
export type Member = [thing: Thing, rarity?: Rarity, note?: string];

/** What is known of a thing, the same in every question that takes it: each thing names its parents, which are
 * defined before it; the things naming it are its children. */
export interface Entry {
  thing: Thing;
  /** how it reads */
  name: string;
  /** how well known it is that it exists, Common when left out: a question rates it through the link it asks it by
   *  (through()) */
  base?: Rarity;
  /** a fact told wherever it is an answer */
  note?: string;
  /** what it is a child of: a question asking by a parent picks its children, and explanations are built from them */
  parents: Member[];
  /** other accepted spellings: shortened forms, alternate punctuation */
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
 * what else a thing counts as is a parent (item-type.ts). */
export interface GroupList {
  group: Group;
  entries: Entry[];
}
/** every thing and every group: what questions are asked of */
export interface Pool {
  entries: Entry[];
  groups: GroupList[];
}
/** a parent as a line writes it: the parent alone, or with the link's rarity and the fact it tells */
export type Parent = Thing | readonly [parent: Thing, rarity?: Rarity, note?: string];
/** a thing as its group's file writes it: its name, its parents, then its other spellings and a { note } */
export type Line = readonly [name: string, parents?: readonly Parent[], ...more: (string | { note: string })[]];
interface Based {
  base: Rarity;
  line: Line;
}
/** lines of things all of one rarity (Common when in none) */
export const rarity = <K extends string>(base: Rarity, lines: Record<K, Line>): Record<K, Based> =>
  Object.fromEntries(Object.entries<Line>(lines).map(([key, line]) => [key, { base, line }])) as Record<K, Based>;

// each group's things as its file defined them, by the object of them it exported
const DEFINED = new WeakMap<object, GroupList>();
/** a group's things, each by its key: those of `above` (its things that others of it name as parents), then these */
export function things<K extends string, A extends Record<string, Thing> = Record<never, Thing>>(
  group: Group, lines: Record<K, Line | Based>, above?: A,
): A & Record<K, Thing> {
  const entries = Object.entries<Line | Based>(lines).map(([key, l]): Entry => {
    const { base, line } = "line" in l ? l : { base: undefined, line: l };
    const [name, parents = [], ...more] = line;
    const note = more.find((m): m is { note: string } => typeof m !== "string")?.note;
    const aliases = more.filter((m): m is string => typeof m === "string");
    return {
      thing: key as Thing, name, parents: parents.map((p): Member => (typeof p === "string" ? [p] : [...p])),
      ...base && { base }, ...note !== undefined && { note }, ...aliases.length && { aliases },
    };
  });
  const own = Object.fromEntries(entries.map((e) => [e.thing, e.thing])) as Record<K, Thing>;
  const all = { ...above, ...own } as A & Record<K, Thing>;
  DEFINED.set(all, { group, entries: [...(above ? DEFINED.get(above)!.entries : []), ...entries] });
  return all;
}
/** every thing of the groups' objects things() made, a group once */
export function pool(defined: object[]): Pool {
  const files = defined.map((d) => DEFINED.get(d)!);
  if (new Set(files.map((g) => g.group)).size < files.length) throw new Error("a group is gathered twice");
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
  /** at least so many of each list, a group its things and a thing alone its children: [[Group.Version, 4]] is linked
   *  to 4 or more versions, [[QuestType.MainQuest, 3]] to 3 or more main quests */
  count?: Least[];
  /** at least so many of each list among its own children: [[ActionType.ResonanceLiberation, 2]] owns 2 or more
   *  Liberations */
  owns?: Least[];
  /** how many tiers commoner its answers are than their links make them, for the kind the question names first */
  ease?: number;
}
type Least = [of: Thing | Group | (Thing | Group)[], least: number];

/** a question's family (the element pairs, say): a dive asks at most one of a family */
export enum Family {
  ResonatorPair = "resonator pair",
  Element = "element",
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

/** the question pools, each its first daily's number: a daily is dealt from the pool of its own time, so past ones stay
 * as they were. Before adding one, name the last in every question that names none (docs/questions.md) */
export enum QuestionVersion {
  Launch = 1,
  /** out: the pairs of elements and of weapon types. In: one element or weapon type each, three hard questions in half
   *  the dives, forte resources and marketing material */
  Day7 = 7,
}
export const QUESTION_VERSIONS = Object.values(QuestionVersion).filter((v): v is QuestionVersion =>
  typeof v === "number");

/** A question as written: its prompt, the groups it answers from, and what it refuses past their other things. */
export interface QuestionSpec {
  prompt: string;
  from: Clause[];
  /** what its answers are told by past what fits them: those of these things, or of these groups' things, that each
   *  answer has or owns (a banner's Resonators). It changes no answer nor rarity */
  tell?: (Thing | Group)[];
  /** easy unless set */
  difficulty?: Difficulty;
  /** refused too: every thing in a group here, or a child of a thing here */
  refuse?: (Thing | Group)[];
  /** names refused that are no thing anywhere (a buff without its value) */
  decoys?: string[];
  /** the family it belongs to: a dive asks at most one of a family */
  family?: Family;
  /** the first pool it is in, the latest unless set */
  added?: QuestionVersion;
  /** no daily from this one on asks it; it stays for those before */
  deprecated?: QuestionVersion;
}

/** A question as played: its answers at their rarities here, and the names that are wrong here. */
export interface Question {
  prompt: string;
  difficulty?: Difficulty;
  answers: Rated[];
  /** real names that are wrong here: a guess nearer one of these is not accepted */
  decoys: string[];
  family?: Family;
  added: QuestionVersion;
  deprecated?: QuestionVersion;
  /** the clauses it answers from, as written (the dev menu shows them) */
  from?: readonly Clause[];
  tell?: readonly (Thing | Group)[];
}

export const nameOf = (entry: Entry): string => entry.name;
export const namesOf = (entry: Entry): string[] => [nameOf(entry), ...(entry.aliases ?? [])];
export const baseOf = (entry: Entry): Rarity => entry.base ?? Rarity.Common;

/** the pool indexed: each thing's entry, its parents and children (each with its link), each group's things with
 * their memberships, and the groups holding each thing */
interface Index {
  entry: Map<Thing, Entry>;
  parents: Map<Thing, Map<Thing, Member>>;
  children: Map<Thing, Member[]>;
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
  const children = new Map(pool.entries.map((e) => [e.thing, [] as Member[]]));
  for (const e of pool.entries) {
    for (const [p, rarity, note] of e.parents) {
      known(p, e.thing);
      parents.get(e.thing)!.set(p, [p, rarity, note]);
      children.get(p)!.push([e.thing, rarity, note]);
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
  const built = { entry, parents, children, groups, groupsOf };
  INDEXES.set(pool, built);
  return built;
}
/** the groups a thing is in */
export const groupsOf = (pool: Pool, of: Thing): Group[] => index(pool).groupsOf.get(of) ?? [];
/** its parents: the things owning this one (a Tower season for its boss) */
export const parentsOf = (pool: Pool, thing: Thing): Member[] => [...index(pool).parents.get(thing)?.values() ?? []];
/** its children: the things naming it as a parent */
export const childrenOf = (pool: Pool, thing: Thing): Member[] => index(pool).children.get(thing) ?? [];

/** a thing's rarity through a link: the tiers each is past Common, added (Rare and Uncommon make Elusive), never a
 * One in a Wuwillion unless one of them is */
const TIERS: Rarity[] = Object.values(Rarity).filter((r) => r !== Rarity.Miss);
export function through(base: Rarity, link = Rarity.Common): Rarity {
  if (base === Rarity.Miss) return base;
  const sum = TIERS[Math.min(TIERS.length - 1, TIERS.indexOf(base) + TIERS.indexOf(link))]!;
  return sum === Rarity.Wuwillion && base !== sum && link !== sum ? Rarity.Elusive : sum;
}
const eased = (rarity: Rarity, by = 0): Rarity => TIERS[Math.max(0, TIERS.indexOf(rarity) - by)]!;

/** what questions ask of the pool: a thing's link to a parent, or its place in a group, as a member */
function asker(pool: Pool) {
  const ix = index(pool);
  const isGroup = (x: Thing | Group): x is Group => ix.groups.has(x as Group);
  const via = (a: Thing, x: Thing | Group): Member | undefined =>
    (isGroup(x) ? ix.groups.get(x)!.get(a) : ix.parents.get(a)!.get(x));
  const has = (a: Thing, x: Thing | Group): boolean => via(a, x) !== undefined;
  const holds = (a: Thing, all: Thing | Group | (Thing | Group)[]): boolean =>
    (Array.isArray(all) ? all : [all]).some((x) => has(a, x));
  const listOf = (of: Least[0]): Thing[] => [of].flat().flatMap((x) => (isGroup(x) ? [...ix.groups.get(x)!.keys()]
    : Array.isArray(of) ? [x] : ix.children.get(x)!.map(([t]) => t)));
  /** what a clause asks by, in the order it rates */
  const askedBy = (c: Clause): (Thing | Group)[] =>
    [...c.any ?? [], ...(c.all ?? []).flat(), ...(c.count ?? []).flatMap(([of]) => listOf(of))];
  const fits = (a: Thing, c: Clause): boolean => (!c.group || ix.groups.get(c.group)!.has(a))
    && (!c.any?.length || c.any.some((x) => has(a, x)))
    && (c.all ?? []).every((x) => holds(a, x)) && !(c.none ?? []).some((x) => has(a, x))
    && (c.count ?? []).every(([of, least]) => listOf(of).filter((x) => has(a, x)).length >= least)
    && (c.owns ?? []).every(([of, least]) =>
      listOf(of).filter((x) => ix.parents.get(x)!.has(a)).length >= least);
  return { ix, isGroup, via, has, listOf, askedBy, fits };
}

/** every thing of the clauses with the clause it is of, at its base through the first link of the clause it has (an
 * `owns` clause's link the answer's own member). One alone is a One in a Wuwillion, the best of the rarest: of those
 * their links rated the earliest link's, else the one with the fewest parents (the least told of) */
function rate(
  pool: Pool, from: readonly Clause[], tell: readonly (Thing | Group)[] = [],
): { answer: Rated; clause: Clause }[] {
  const { ix, isGroup, via, has, listOf, askedBy, fits } = asker(pool);
  const ownedBy = (c: Clause): Thing[] => (c.owns ?? []).flatMap(([of]) => listOf(of));
  const order = from.flatMap((c) => [...askedBy(c), ...ownedBy(c)]);
  const placeIn = (list: Iterable<Thing>, a: Thing): number => [...list].indexOf(a);
  const rated = pool.entries.flatMap((e, at) => {
    const clause = from.find((c) => fits(e.thing, c));
    if (!clause) return [];
    const by = askedBy(clause).find((x) => has(e.thing, x));
    const own = by ? undefined : ix.children.get(e.thing)!.find(([m]) => ownedBy(clause).includes(m));
    const link = by ? via(e.thing, by) : own;
    const rarity = eased(through(baseOf(e), link?.[1]), clause.ease);
    const asked = by ?? own?.[0];
    // its place in the link's list, then in its group's (or the pool's)
    const place = [
      !by ? -1 : isGroup(by) ? placeIn(ix.groups.get(by)!.keys(), e.thing)
        : placeIn(ix.children.get(by)!.map(([m]) => m), e.thing),
      clause.group ? placeIn(ix.groups.get(clause.group)!.keys(), e.thing) : at,
    ];
    const [parents, asks] = [ix.parents.get(e.thing)!.size, asked ? order.indexOf(asked) : order.length];
    const rank = [...link?.[1] || rarity !== baseOf(e) ? [0, asks, parents] : [1, parents, asks], ...place];
    // whose it is (OWNERS), what its clause asks by that it has or owns, then what its question tells that it does
    const owners = (ix.groupsOf.get(e.thing) ?? []).flatMap((g) => OWNERS[g] ?? [])
      .flatMap((g) => [...ix.parents.get(e.thing)!.keys()].filter((p) => ix.groups.get(g)!.has(p)));
    const linked = [...ix.parents.get(e.thing)!.keys(), ...ix.children.get(e.thing)!.map(([m]) => m)];
    const way = [...askedBy(clause).filter((x) => has(e.thing, x)),
      ...ownedBy(clause).filter((m) => ix.parents.get(m)!.has(e.thing))]
      .filter((x) => !owners.includes(x as Thing));
    const told = tell.flatMap((t) => linked.filter((x) => (isGroup(t) ? ix.groups.get(t)!.has(x) : t === x)))
      .filter((x) => !owners.includes(x) && !way.includes(x));
    const facts = [owners, [...new Set(way)], [...new Set(told)]];
    // its own note, then the note on the link that made it an answer (a price on its currency)
    const note = [e.note, link?.[2]].filter(Boolean).join(", ") || undefined;
    return [{ answer: { ...e, name: nameOf(e), rarity, note }, clause, rank, facts }];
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
        : answer.rarity === Rarity.Wuwillion ? { ...answer, rarity: Rarity.Elusive } : answer,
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
export const query = (pool: Pool, from: readonly Clause[], tell?: readonly (Thing | Group)[]): Rated[] =>
  rate(pool, from, tell).map((r) => r.answer);

// a question refuses every other thing of its groups and what its `refuse` names, less the names its own answers
// share (plain "Rover")
export function ask(pool: Pool, spec: QuestionSpec): Question {
  const { has } = asker(pool);
  const answers = query(pool, spec.from, spec.tell);
  const own = new Set(answers.flatMap(namesOf));
  const refusals = [...spec.from.flatMap((c) => (c.group ? [c.group] : [])), ...spec.refuse ?? []];
  const refused = pool.entries.filter((e) => refusals.some((r) => has(e.thing, r)));
  const decoys = [...new Set([...refused.flatMap(namesOf), ...(spec.decoys ?? [])])].filter((n) => !own.has(n));
  return {
    prompt: spec.prompt, difficulty: spec.difficulty, answers, decoys, family: spec.family, from: spec.from,
    tell: spec.tell, added: spec.added ?? Math.max(...QUESTION_VERSIONS), deprecated: spec.deprecated,
  };
}
