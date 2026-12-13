import { ENUMS_OF, FAMILY_NAMES, type Tag, type TagFamily } from "./tags.js";
import { Rarity } from "./tiers.js";

/** a fact about an answer: its tag, its rarity in a question that asks by that tag (the answer's default when left
 * out), and a fact about the answer alone the tag cannot tell (an attack's Motion Value, under 500%+ Motion Value),
 * told only where a question asks by its tag */
export type Tagged = [tag: Tag, rarity?: Rarity, note?: string];

/** Something a player can name: the same in every question that takes it. One of a family is that family's value
 * (Carlotta is Resonator.Carlotta), which other answers tag as a relation. */
export interface Answer {
  name: string;
  /** the family it is a value of, set as ANSWERS gathers it */
  family?: TagFamily;
  /** its default rarity, a miss (no rarity) unless given: where no tag a question asks by rates it, and of each tag
   *  with none of its own; a question any answer of which rates a miss errors */
  base?: Rarity;
  /** a fact told wherever it is an answer */
  note?: string;
  /** what it is and what it belongs to: questions pick it by these, and its explanation is built from them */
  tags: Tagged[];
  /** other accepted spellings: sub-skill names, shortened forms */
  aliases?: string[];
}

/** an answer as a question takes it, at the rarity it has there */
export interface Rated extends Answer {
  rarity: Rarity;
}

/** One family's part of a question: its values with any of `any` (when given), all of `all`, none of `none` and at
 * least `count` tags of each family it names. A list in `all` holds where any of it does: a Sword or Broadblade weapon
 * that is 4★ or 5★ is any [Sword, Broadblade], all [[4★, 5★]]. In `none`, as in `refuse`, a family is its values
 * (none [Resonator] is no Resonator). */
export interface Clause {
  /** the family its answers are values of: every other value of it is refused */
  family?: TagFamily;
  any?: Tag[];
  all?: (Tag | Tag[])[];
  none?: (Tag | TagFamily)[];
  /** at least so many tags of each family: [[MainQuest, 3]] is in 3 or more main quests, [[Season, 1]] any season */
  count?: [family: TagFamily, least: number][];
  /** only values an answer of these families tags (a Resonator a skin names), each a tier commoner than the
   *  commonest such, which its explanation names */
  tagged?: TagFamily[];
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

/** A question as written: its prompt, the families it answers from, and what it refuses past their other values. */
export interface QuestionSpec {
  prompt: string;
  from: Clause[];
  /** easy unless set */
  difficulty?: Difficulty;
  /** answers refused too: those with a tag here, and those of a family here (an NPC question refuses Resonator) */
  refuse?: (Tag | TagFamily)[];
  /** names refused that are no answer anywhere (a buff without its value) */
  decoys?: string[];
  /** the family it belongs to: a dive asks at most one of a family */
  family?: Family;
  /** the enums whose tags its explanations tell: those it asks by unless set (a skill's resonator) */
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
  /** the clauses it answers from, as written (the dev menu shows them) */
  from?: readonly Clause[];
  /** each answer's explanation here, by name: only what bears on this question */
  explains: Record<string, string>;
}

export const namesOf = (answer: Answer): string[] => [answer.name, ...(answer.aliases ?? [])];
export const baseOf = (answer: Answer): Rarity => answer.base ?? Rarity.Miss;

export const has = (answer: Answer, tag: Tag): boolean => answer.tags.some(([t]) => t === tag);
/** a family's every tag, in its order */
export const tagsOf = (family: TagFamily): Tag[] => Object.values(family) as Tag[];
/** whether an answer has the tag, or is a value of the family */
const meets = (answer: Answer, refusal: Tag | TagFamily): boolean =>
  (typeof refusal === "string" ? has(answer, refusal) : answer.family === refusal);
const holds = (answer: Answer, all: Tag | Tag[]): boolean =>
  (Array.isArray(all) ? all : [all]).some((t) => has(answer, t));
/** the tags a clause asks by, in the order they rate */
const askedBy = (clause: Clause): Tag[] => [...clause.any ?? [], ...(clause.all ?? []).flat(),
  ...(clause.count ?? []).flatMap(([f]) => tagsOf(f))];
const fits = (answer: Answer, clause: Clause): boolean => (!clause.family || answer.family === clause.family)
  && (!clause.any?.length || clause.any.some((t) => has(answer, t)))
  && (clause.all ?? []).every((t) => holds(answer, t)) && !(clause.none ?? []).some((t) => meets(answer, t))
  && (clause.count ?? []).every(([f, least]) => tagsOf(f).filter((t) => has(answer, t)).length >= least);

const TIERS: Rarity[] = Object.values(Rarity).filter((r) => r !== Rarity.Miss);
/** the answers of a clause's `tagged` families that tag this one, each with its rarity there */
const taggers = (answers: readonly Answer[], answer: Answer, clause: Clause): [Answer, Rarity][] => answers
  .filter((b) => clause.tagged!.includes(b.family!))
  .flatMap((b) => b.tags.filter(([t]) => t === answer.name).map(([, r]): [Answer, Rarity] => [b, r ?? baseOf(b)]));

/** every answer of the clauses, each at the rarity of the first tag of its first clause it has, else its own; of
 * its Ones in a Wuwillion, only those of the earliest such tag stay one (by their own, last), the rest Legendary */
export function query(answers: readonly Answer[], from: readonly Clause[]): Rated[] {
  const order = from.flatMap(askedBy);
  const rated = answers.flatMap((a) => {
    const found = from.flatMap((c) => {
      const by = c.tagged ? taggers(answers, a, c) : [];
      return fits(a, c) && (!c.tagged || by.length) ? [{ clause: c, by }] : [];
    })[0];
    if (!found) return [];
    const { clause, by: taggedBy } = found;
    if (taggedBy.length) {
      const rarity = TIERS[Math.max(0, Math.min(...taggedBy.map(([, r]) => TIERS.indexOf(r))) - 1)]!;
      const note = [a.note, ...taggedBy.map(([b]) => b.name)].filter(Boolean).join(", ");
      return [{ answer: { ...a, rarity, note }, rank: order.length }];
    }
    const by = askedBy(clause).find((t) => has(a, t));
    const rarity = (by && a.tags.find(([t]) => t === by)![1]) || baseOf(a);
    return [{ answer: { ...a, rarity }, rank: by ? order.indexOf(by) : order.length }];
  });
  const first = Math.min(...rated.flatMap((r) => (r.answer.rarity === Rarity.Wuwillion ? [r.rank] : [])));
  return rated.map((r) => (r.answer.rarity === Rarity.Wuwillion && r.rank > first
    ? { ...r.answer, rarity: Rarity.Legendary } : r.answer));
}

// an answer explained for a question: its tags of the enums `shows`, less those all `taken` share (they restate the
// prompt) but for one of several `any` (it tells which way the answer fits), then its own note and those of the tags
// `asked` names
function explain(
  answer: Answer, taken: readonly Answer[], shows: readonly object[], asked: readonly Tag[], ways: readonly Tag[],
): string {
  const told = answer.tags.map(([t]) => t).filter((t) => ENUMS_OF.get(t)!.some((e) => shows.includes(e))
    && (ways.includes(t) || !taken.every((a) => has(a, t))));
  const notes = answer.tags.flatMap(([t, , note]) => (note && asked.includes(t) ? [note] : []));
  // where the answers are of more than one family, each says its own first
  const mixed = new Set(taken.map((a) => a.family)).size > 1;
  const family = mixed && answer.family ? [FAMILY_NAMES.get(answer.family)!] : [];
  return [...family, ...told, ...(answer.note ? [answer.note] : []), ...notes].join(", ");
}

// a question refuses every other value of its families and any answer `refuse` names, less the names its own answers
// share (plain "Rover")
export function ask(answers: readonly Answer[], spec: QuestionSpec): Question {
  const taken = query(answers, spec.from);
  const own = new Set(taken.flatMap(namesOf));
  const asked = spec.from.flatMap(askedBy);
  const families: (Tag | TagFamily)[] = spec.from.flatMap((c) => (c.family ? [c.family] : []));
  const refused = answers.filter((a) => families.concat(spec.refuse ?? []).some((r) => meets(a, r)));
  const decoys = [...new Set([...refused.flatMap(namesOf), ...(spec.decoys ?? [])])].filter((n) => !own.has(n));
  const shows = spec.shows ?? asked.flatMap((t) => ENUMS_OF.get(t)!);
  const anys = spec.from.flatMap((c) => c.any ?? []);
  const ways = anys.length > 1 ? anys : [];
  const explains = Object.fromEntries(taken.map((a) => [a.name, explain(a, taken, shows, asked, ways)]));
  return {
    prompt: spec.prompt, difficulty: spec.difficulty, answers: taken, decoys, family: spec.family, from: spec.from,
    explains,
  };
}

/** a family's answers, each marked as its value: every value has exactly one */
export function of(family: TagFamily, answers: readonly Answer[]): Answer[] {
  const values = Object.values(family) as string[];
  for (const a of answers) if (!values.includes(a.name)) throw new Error(`${a.name} is no value of its family`);
  for (const v of values) {
    const n = answers.filter((a) => a.name === v).length;
    if (n !== 1) throw new Error(`${v} has ${n} answers, not 1`);
  }
  return answers.map((a) => ({ ...a, family }));
}
