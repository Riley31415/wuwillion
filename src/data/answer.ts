import { ENUM_OF, Kind, Rarity, type Tag } from "./tags.js";

/** a fact about an answer: its tag, its rarity in a question that asks by that tag, and a fact about the answer
 * alone the tag cannot tell (an attack's Motion Value, under 500%+ Motion Value); the first tag's note is told
 * everywhere, any other's only where a question asks by its tag */
export type Tagged = [tag: Tag, rarity: Rarity, note?: string];

/** Something a player can name: the same in every question that takes it. */
export interface Answer {
  name: string;
  /** what it is and what it belongs to: groups pick it by these, and its explanation is built from them */
  tags: Tagged[];
  /** other accepted spellings: sub-skill names, shortened forms */
  aliases?: string[];
}

/** an answer as a question takes it, at the rarity it has there */
export interface Rated extends Answer {
  rarity: Rarity;
}

/** A question's answers: every answer with any of `any` and all of `all`, each rated by the first of `any` it has. */
export interface Group {
  any: Tag[];
  all?: Tag[];
}

/** a question's family (the element pairs, say): a dive asks at most one of a family */
export enum Family {
  ResonatorPair = "resonator pair",
  WeaponPair = "weapon pair",
  Nation = "nation",
  Model = "model",
  EchoCost = "echo cost",
  Stat = "stat",
  Support = "support",
  Mechanic = "mechanic",
  Event = "event",
  Cosmetic = "cosmetic",
  Craft = "craft",
}

/** a dive asks its easy questions first, then its hard ones: hard where a player might not know a single answer */
export enum Difficulty {
  Easy = "easy",
  Hard = "hard",
}

/** A question as written: its prompt, its one group, and what it refuses past its answers' own kinds. */
export interface QuestionSpec {
  prompt: string;
  group: Group;
  /** easy unless set */
  difficulty?: Difficulty;
  /** answers with any of these tags are refused too (an NPC question refuses the resonators) */
  refuse?: Tag[];
  /** names refused that are no answer anywhere (a buff without its value) */
  decoys?: string[];
  /** the family it belongs to: a dive asks at most one of a family */
  family?: Family;
  /** the enums whose tags its explanations tell: those its group asks by unless set (a skill's resonator) */
  shows?: object[];
}

/** A question as played: its answers at their rarities here, and the names that are wrong here. */
export interface Question {
  prompt: string;
  difficulty?: Difficulty;
  answers: Rated[];
  /** real names that are wrong here: a guess nearer one of these is not accepted */
  decoys: string[];
  family?: Family;
  /** each answer's explanation here, by name: only what bears on this question */
  explains: Record<string, string>;
}

export const namesOf = (answer: Answer): string[] => [answer.name, ...(answer.aliases ?? [])];

export const has = (answer: Answer, tag: Tag): boolean => answer.tags.some(([t]) => t === tag);

/** every answer in `group`, each at the rarity of the first of the group's `any` tags it has; of its One in a
 * Wuwillions, only those of its earliest such tag stay one, the rest are made Legendary */
export function query(answers: readonly Answer[], group: Group): Rated[] {
  const taken = answers.filter((a) => group.any.some((t) => has(a, t)) && (group.all ?? []).every((t) => has(a, t)));
  const by = taken.map((a) => group.any.findIndex((t) => has(a, t)));
  const rated = taken.map((a, i) => ({ ...a, rarity: a.tags.find(([t]) => t === group.any[by[i]!])![1] }));
  const first = Math.min(...rated.flatMap((a, i) => (a.rarity === Rarity.Wuwillion ? [by[i]!] : [])));
  return rated.map((a, i) => (a.rarity === Rarity.Wuwillion && by[i]! > first
    ? { ...a, rarity: Rarity.Legendary } : a));
}

// an answer explained for a question: its tags of the enums `shows`, less those all `taken` share (they restate the
// prompt) but for one of several `any` (it tells which way the answer fits), then its first tag's note and those
// of the tags `asked` names
function explain(
  answer: Answer, taken: readonly Answer[], shows: readonly object[], asked: readonly Tag[], ways: readonly Tag[],
): string {
  const told = answer.tags.map(([t]) => t)
    .filter((t) => shows.includes(ENUM_OF.get(t)!) && (ways.includes(t) || !taken.every((a) => has(a, t))));
  const notes = answer.tags.flatMap(([t, , note], i) => (note && (i === 0 || asked.includes(t)) ? [note] : []));
  return [...told, ...notes].join(", ");
}

// a question refuses every other answer of its kind and any with `refuse`'s tags, less the names its own answers
// share (plain "Rover"); its kind is the one its group asks by, else the one most of its answers are
export function ask(answers: readonly Answer[], spec: QuestionSpec): Question {
  const taken = query(answers, spec.group);
  const own = new Set(taken.flatMap(namesOf));
  const asked = [...spec.group.any, ...(spec.group.all ?? [])];
  const count = new Map<Tag, number>();
  for (const [t] of taken.flatMap((a) => a.tags.filter(([t]) => ENUM_OF.get(t) === Kind))) {
    count.set(t, (count.get(t) ?? 0) + 1);
  }
  const most = Math.max(...count.values());
  const kinds = asked.some((t) => ENUM_OF.get(t) === Kind) ? asked.filter((t) => ENUM_OF.get(t) === Kind)
    : [...count].filter(([, n]) => n === most).map(([t]) => t);
  const refused = answers.filter((a) => a.tags.some(([t]) => kinds.includes(t) || spec.refuse?.includes(t)));
  const decoys = [...new Set([...refused.flatMap(namesOf), ...(spec.decoys ?? [])])].filter((n) => !own.has(n));
  const shows = spec.shows ?? asked.map((t) => ENUM_OF.get(t)!).filter((e) => e !== Kind);
  const ways = spec.group.any.length > 1 ? spec.group.any : [];
  const explains = Object.fromEntries(taken.map((a) => [a.name, explain(a, taken, shows, asked, ways)]));
  return { prompt: spec.prompt, difficulty: spec.difficulty, answers: taken, decoys, family: spec.family, explains };
}
