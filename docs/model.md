# Data model

All game data lives in `src/data/`. The model itself is `src/data/model.ts`.

## Things

`src/data/thing.ts` is the single `Thing` enum. It holds every answer, keyed by the string it reads as.

When two things share a name, the most used one keeps it (`Thing.Denia`). The others are spelled with their group
(`Thing.DeniaEnemy = "Denia (Enemy)"`), and their entry's `name` is set back to "Denia". Other suffixes used this way
include "(Quest)" and "(Faction)".

## Groups

`src/data/group.ts` is the `Group` enum. A group is what a question asks among: Resonator, Weapon, Quest, Cosmetic and
so on. Each group is a section of the dev menu's Answers tab. A group is never a thing, so it is never an answer.

A group says what a thing is, and each thing is in one group: its file's. Everyone knows a Resonator is a Resonator,
so a group carries no rarity. Anything else a thing counts as is a parent. The Item Type group
(`src/data/items/item-types.ts`) holds those parents, such as "Counts as Material" for the critters and
"Synthesizable". The Community Type group does the same for community members: Content Creator, Theorycrafter and
Speedrunner each own everyone known for it, Maygi as both a theorycrafter and a content creator.

A few groups hold tags that no question asks for alone, such as "1C echo", "Overlord enemy" or
"500%+ Motion Value".

## Entries

An `Entry` is everything known about a thing. It is the same in every question.

| Field | Meaning |
|-------|---------|
| `thing` | The thing it describes |
| `name` | How it reads, when that differs from the thing's string |
| `base` | How well known it is that it exists. A miss when left out, only for what is never an answer |
| `note` | A fact shown wherever it is an answer |
| `members` | What it owns: its children |
| `aliases` | Other accepted spellings |

Each file in `src/data/items/` exports a list of entries. `src/data/questions.ts` puts each list into its group with
`group(Group.X, ENTRIES)`, and `pool()` joins them into the `POOL`.

Building a question throws if any of its answers has no base: a miss is never an answer.

## Ownership

A `Member` is `[thing, rarity?, note?]`. An owner lists its children in `members`. The link's rarity is how well
known it is that the owner has that child, and is Common when left out. Its note is a fact no thing fits, such as an attack's Motion Value.

Each link is written once, by the broader thing:

- a region owns its places, quests and people
- a season owns its bosses
- a main quest owns the Resonators in it
- a Resonator owns its signature weapon, Actions, skins, outfits, forms and companions
- a weapon owns its passive, and a banner its Resonators
- a type owns its items (see [Type patterns](types.md))

Questions read links both ways, so the child never repeats the link.

## Explanations

Each answer of a question is told with why it fits, past what the prompt already says (`rate()` in `model.ts`,
shown by `explain()`):

1. **Whose it is**: its parents in the groups `OWNERS` (`group.ts`) names for its group. A passive gives its weapon,
   an Action its Resonator.
2. **Which way it fits**: what its clause asks by that it has or owns. A Sword-or-Pistol weapon gives "Pistols", a
   Resonator in 3+ main quests gives those quests.
3. **The note**: the one on the link it was asked by, else its own.

A fact is left out when every answer of the question gives it (it restates the prompt), when it is in an `UNTOLD`
group (Item Type's "Counts as …", a group in all but name), or when the answer's own name already says it
(Phantom: Gulpuff's Gulpuff). A list past three names ends "+N more".

## Load-time checks

`src/data/questions.ts` refuses to load when:

- a thing has no entry, or has two
- something owned or listed has no entry
- a group is gathered from two files, or is also a thing

It also fills in versions. A Resonator joins the version of each banner that features it alone.
