# Questions

Every prompt is written in `src/data/questions.ts` as a `QuestionSpec`. `ask()` in `src/data/model.ts` turns each one
into a playable `Question`.

## Writing a question

A question asks for "a [group] that is or has [things or groups]":

```ts
{ prompt: "Name a Glacio or Havoc Resonator", from: [{ group: Group.Resonator, any: [Thing.Glacio, Thing.Havoc] }] }
```

`from` is a list of clauses. An answer fits a question when it fits any clause.

| Clause field | An answer must |
|--------------|----------------|
| `group` | Be in this group. Without one, any thing may fit |
| `any` | Be linked to at least one of these |
| `all` | Be linked to each of these. A nested list is satisfied by any one of it |
| `none` | Be linked to none of these |
| `count` | Be linked to at least N of a list: `[[Group.Version, 4]]` means 4 or more versions |
| `owns` | Own at least N of a list among its own children |

In these lists, a group means its things, and a thing means the things linked to it. A link counts in either
direction: an owner and its child are linked both ways.

## Refusals and decoys

A question refuses every other thing of its clauses' groups. It also refuses what `refuse` names: a group's things, or
a thing's children. `decoys` adds names that are no thing at all, such as a buff without its value.

A refused name is not accepted as a close match for an answer. A refused name that is also one of the question's own
answers is not a decoy.

## Rarity in a question

An answer's rarity in a question starts from its rarity in the clause's group (its base when not given). The link the
clause asks it by is then added on top. See [Rarity](rarity.md).

## Families and difficulty

- `difficulty` is easy unless set. A hard question is one where a player might not know a single answer.
- `family` groups variations of one question, such as the element pairs, the weapon-type pairs or the nations. A
  dive asks at most one question of each family.

## Helpers

`questions.ts` has small helpers for common clauses: `resonators()`, `weapons()`, `enemies()`, `cosmetic(type)`. It
also builds every pair of elements or weapon types with `pairs()` and `turns()`.

## The One in a Wuwillion check

Each question should have exactly one One in a Wuwillion answer and at least one answer of every other rarity. The
check is at the end of `questions.ts`. It is commented out while links are being re-rated.
