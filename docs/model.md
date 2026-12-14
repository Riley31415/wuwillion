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

A few groups hold tags that no question asks for alone, such as "1C echo", "Overlord enemy" or
"500%+ Motion Value".

## Entries

An `Entry` is everything known about a thing. It is the same in every question.

| Field | Meaning |
|-------|---------|
| `thing` | The thing it describes |
| `name` | How it reads, when that differs from the thing's string |
| `base` | Its base rarity: how hard it is to name among its groups. A miss when left out |
| `note` | A fact shown wherever it is an answer |
| `groups` | Groups it is in besides its file's own |
| `members` | What it owns: its children |
| `aliases` | Other accepted spellings |

Each file in `src/data/items/` exports a list of entries. `src/data/questions.ts` puts each list into its group with
`group(Group.X, ENTRIES)`, and `pool()` joins them into the `POOL`.

An entry can also join other groups itself. It may give the group alone, or a tuple with a rarity and a note:

```ts
groups: [Group.Havoc, [Group.ExplorationMechanic, "glides"]]
```

`pool()` can also take loose entries that sit in no group; the dev menu lists them under "No group".

## Ownership

A `Member` is `[thing, rarity?, note?]`. An owner lists its children in `members`. The link's rarity is Common when
left out. Its note is a fact no thing fits, such as an attack's Motion Value.

Each link is written once, by the broader thing:

- a region owns its places, quests and people
- a season owns its bosses
- a main quest owns the Resonators in it
- a Resonator owns its signature weapon, Actions, skins, outfits, forms and companions
- a weapon owns its passive, and a banner its Resonators
- a type owns its items (see [Type patterns](types.md))

Questions read links both ways, so the child never repeats the link.

## Load-time checks

`src/data/questions.ts` refuses to load when:

- a thing has no entry, or has two
- something owned or listed has no entry
- a group is gathered from two files, or is also a thing

It also fills in versions. A Resonator joins the version of each banner that features it alone.
