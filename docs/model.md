# Data model

All game data lives in `src/data/`. The model itself is `src/data/model.ts`.

## Things

Each group has its own file in `src/data/items/`, named after it (`resonator.ts`, `weapon-type.ts`). The file exports
one object of the group's things, made by `things()`: `Weapon.Persevere`, `Resonator.Lupa`. A thing's id is its key
in that object, so keys are unique across every group. What it reads as is written on its line, so two things can
read the same (Denia the Resonator, Denia the enemy).

```ts
export const Weapon = things(Group.Weapon, {
  Variation: ["Variation", [WeaponType.Rectifier, WeaponType.FourStarWeapon, Version.V1_0]],
  ...rarity(Rarity.Rare, {
    TrainingSword: ["Training Sword", [WeaponType.Sword, WeaponType.OneStarWeapon, Version.V1_0], "Training"],
  }),
});
```

A line is `[name, parents, ...aliases]`, with an optional `{ note }` last. A parent is the parent alone, or
`[parent, linkRarity, note]`. A thing is Common unless it sits in a `rarity()` block.

## Groups

`src/data/group.ts` is the `Group` enum. A group is what a question asks among: Resonator, Weapon, Quest, Cosmetic and
so on. Each group is a section of the dev menu's Answers tab. A group is never a thing, so it is never an answer.

A group says what a thing is, and each thing is in one group: its file's. Everyone knows a Resonator is a Resonator,
so a group carries no rarity. Anything else a thing counts as is a parent. The Item Type group
(`src/data/items/item-type.ts`) holds such parents for items, whatever group they are in; Item Source does so for where
an item comes from: what drops it, what makes it, or the overworld. Ingredient is a parent of the materials that
Cooking takes, raw or processed, so the cooking question asks by it beside the Food group, which holds the dishes
alone. The Community Type group does the same for the community: Content Creator, Theorycrafter, Speedrunner, Kuro
Employee and Tool Site are each a parent of everyone known for it, Maygi of both Theorycrafter and Content Creator.
Every Speedrunner is also a Content Creator.

A few groups hold tags that are never answers themselves, such as "1C echo", "Overlord Class" or
"500%+ Motion Value".

## Entries

An `Entry` is everything known about a thing, the same in every question. `things()` builds one from each line.

| Field | Meaning |
|-------|---------|
| `thing` | The thing it describes: its key |
| `name` | How it reads |
| `base` | How well known it is that it exists. Common when left out |
| `note` | A fact shown wherever it is an answer |
| `parents` | What it is a child of |
| `aliases` | Other accepted spellings |

`src/data/questions.ts` builds the `POOL` with `pool([Resonator, ResonatorType, ...])`, from every group's object.

## Links

A `Member` is `[thing, rarity?, note?]`. A thing lists its parents; the things listing it are its children. The link's
rarity is how well known it is that the thing is the parent's, Common when left out. Its note is a fact no thing fits,
such as an attack's Motion Value.

A parent is defined before its children, so files import their parents' files and never the other way. A link is
written once, by the narrower thing:

- a place, quest or person names its region
- a boss names its seasons
- a Resonator names the main quests it is in, and its Companion Story; an NPC who is one names its main quests too, and
  its body model where known
- a signature weapon, Action, skin, outfit, form or companion names its Resonator
- a passive names its weapon, and a Resonator its banners
- an item names its types (see [Type patterns](types.md))
- an event (game modes included) or region names its currencies, and a game mode its region

Where a group links within itself (an album and its songs, Lunite and Astrite), its file defines its things in layers:
the parents first, each later layer given the one before.

Questions read links both ways, so the parent never repeats the link.

## Explanations

Each answer of a question is told with why it fits, past what the prompt already says (`rate()` in `model.ts`,
shown by `explain()`):

1. **Whose it is**: its parents in the groups `OWNERS` (`group.ts`) names for its group. A passive gives its weapon,
   an Action its Resonator, a material what it is for, who upgrades with it and what drops it.
2. **Which way it fits**: what its clause asks by that it has or owns. A Sword-or-Pistol weapon gives "Pistols", a
   Resonator in 3+ main quests gives those quests.
3. **What the question tells**: the things its `tell` names, or those of its groups, that the answer has or owns. A
   banner gives who and what it features.
4. **The note**: its own, then the one on the link it was asked by.

A fact is left out when every answer of the question gives it (it restates the prompt), when it is in an `UNTOLD`
group (Item Source, whose things only say how an item is got), or when the answer's own name already says it
(Phantom: Gulpuff's Gulpuff). A list past three names ends "+N more".

## Load-time checks

`src/data/questions.ts` refuses to load when:

- two things share a key
- a parent has no entry
- a group is gathered twice, or is also a thing

It also fills in versions. A Resonator joins the versions of each banner that features it, unless the banner is a pick
of Resonators first released in different versions.
