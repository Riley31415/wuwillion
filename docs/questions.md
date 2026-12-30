# Questions

Every prompt is written in `src/data/questions.ts` as a `QuestionSpec`. `ask()` in `src/data/model.ts` turns each one
into a playable `Question`.

## Writing a question

A question asks for "a [group] that is or has [things or groups]":

```ts
{
  prompt: "Name a Glacio or Havoc Resonator",
  from: [{ group: Group.Resonator, any: [ResonatorType.Glacio, ResonatorType.Havoc] }],
}
```

`from` is a list of clauses. An answer fits a question when it fits any clause.

| Clause field | An answer must |
|--------------|----------------|
| `group` | Be in this group. Without one, any thing may fit |
| `any` | Be linked to at least one of these |
| `all` | Be linked to each of these. A nested list is satisfied by any one of it |
| `none` | Be linked to none of these |
| `count` | Be linked to at least N of a list: `[[Group.Version, 4]]` means 4 or more versions |
| `owns` | Be the parent of at least N of a list |

`ease` asks nothing: it makes the clause's answers that many tiers commoner (see [Rarity](rarity.md)).

In `any`, `all` and `none`, a group means being in it. In `count` and `owns`, a group, alone or in a list, is short for
its things, and a thing given alone for its children. `any`, `all`, `none` and `count` ask for an answer's parents; `owns`
asks for its children.

`from` only says what fits. What the answers are told by past that goes in `tell`, things or groups, and changes no
answer or rarity: the banner question has `tell: [Group.Resonator, Group.Weapon]`, so each banner names who and what it
features. See [Explanations](model.md#explanations).

## NPCs who are Resonators

A question about who a Resonator is (nation, age, model size, main quests) also takes the NPCs whose type is Resonator
NPC, and refuses every other NPC: `resonatorsAndNpcs()`. One about combat, kits, banners or another game mechanic takes
the Resonators you can play alone. The NPCs are rated by their Resonator NPC link, which is Elusive, so they are far
rarer there than in the NPC question. The age question asks by the age link instead, so that its note is told: also
Elusive, but the Grand Architect's, its One in a Wuwillion.

## Sequences

A question about what a kit does (heals, shields, Coordinated Attacks, attacks, Outro effects, debuffs, forms) counts
every Resonator's Sequences, limited ones included. What only a Sequence gives is rarer (see [Rarity](rarity.md)), and
its note starts with which ("S4: ..."). The 500% Motion Value question alone takes a limited 5★ at Sequence 0; a Rover,
4★ or standard 5★, whose Sequences come easily, is at S6 there too.

## Forte resources

A forte resource is what a Resonator builds up and spends: a gauge, or a count in points, stacks or segments, that a
move of theirs uses up or needs full, wherever in the kit that move is (Lucy's RAM is her Liberation's). Every form and
state counts, and the note says which one has it ("as Fleurdelys"). So does what the client draws on the forte bar
beside the gauge (`SpecialEnergyBarBuLing`'s Yin and Yang, `SpecialEnergyBarKaTiXiYa`'s stars).

Not one: a buff that only runs out (Sigrika's Innate Gift?), what one cast grants for a single later one (Hsin's Law of
Heaven, Lily's Sillage, Jinhsi's Unison), a mark on an enemy (a Debuff, refused), and the energies and Stamina everyone
has. Kinds of one resource are one answer, each kind an alias (Phrolova's Notes, Sigrika's Runes).

## Refusals and decoys

A question refuses every other thing of its clauses' groups. It also refuses what `refuse` names: a group's things, or
a thing's children. `decoys` adds names that are no thing at all, such as a buff without its value.

A refused name is not accepted as a close match for an answer. A refused name that is also one of the question's own
answers is not a decoy.

## Rarity in a question

An answer's rarity in a question starts from its base. The link the clause asks it by is then added on top. A
question over a group can also ask by an item type, such as `{ any: [ItemType.Ingredient] }` beside
`{ group: Group.Food }`, so the materials that Cooking takes are answers too, rated through that link. The
ascension and synthesis question does the reverse: it takes the materials with `none: [ItemType.Ingredient]`, then
adds back the ingredients that are an Ascension or Medicinal Material too. See [Rarity](rarity.md).

## Families and difficulty

- `difficulty` is easy unless set. A hard question is one where a player might not know a single answer.
- `family` groups variations of one question, such as the elements, the model sizes or the nations. A
  dive asks at most one question of each family. The questions with none count as one more family.

## Helpers

`questions.ts` has small helpers for common clauses: `resonators()`, `resonatorsAndNpcs()`, `weapons()`, `enemies()`,
`cosmetic(type)`. `ofElement()` asks for whatever is of one element (Resonators, enemies, the Strider Mechsuit),
`ofWeaponType()` for a Resonator or weapon of one weapon type. The deprecated pairs of these are built with `pairs()`
and `turns()`.

## Changing the pool

The dailies are drawn by seed from the questions in their order, so any change to the pool changes what every seed asks.
So that past dailies stay as they were played, each pool is a `QuestionVersion` (`src/data/model.ts`), named after the
first daily dealt from it.

- a new question needs no mark: it is in the latest version's pool, wherever it stands in the list, and in none before
- a question taken out stays where it is in the list and names the version that retires it: `deprecated:
  QuestionVersion.X`. Dailies before the version still ask it, and past results still open its answers. The dev menu
  lists these by version

This holds until the latest version's first day. After it, a change needs a new version, on a day not begun yet and with
time left to publish: first mark every question that names no version with the one that was the latest (`added:
QuestionVersion.Day7`), then add the new one to the enum.

A question that a past daily could have drawn is never deleted, moved, or given another family or difficulty: retire it
and add a new one. Its wording and its answers' rarities may change, and past dailies follow. How the seeds use the
versions is in [Game flow](game.md#dives-srcgamedivests).

## The One in a Wuwillion check

Each question has exactly one One in a Wuwillion answer (see [Rarity](rarity.md)), and at least one answer of every
other rarity. The end of `questions.ts` checks both and refuses to load when a question fails, so a re-rating or a new
question that empties a tier must fill it again.
