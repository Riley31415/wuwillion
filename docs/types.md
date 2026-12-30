# Type patterns

Many kinds of thing are split into an item group and a type group. Each type is a thing that is a parent of its items. A
question can then ask for "an item of type X" (a clause on the item group with `any: [type]`) or for "a type"
(a clause on the type group).

| Items | Types | Type file |
|-------|-------|-----------|
| Material | Item Type, what it is: Flower, Ore, Critter, Animal (a part of one); and what it is for, as the game sorts it: Ascension Material, Weapon and Skill Material, Resonator or Weapon EXP Material, Echo Development, Medicinal Material (what potions are brewed from), Processed Item, Ingredient (what Cooking takes) | `item-type.ts` |
| Material, Consumable, Weapon | Item Source, where it comes from: Enemy Drop, Boss Drop, Weekly Boss Material, Forgery Drop, Overworld Collection (picked up in the world, by the game's own list of an item's sources), Synthesizable, Forgeable | `item-source.ts` |
| Cosmetic | Cosmetic Type: Resonator Appearance, Resonator Accessory, Weapon Projection, Glider Skin, Phantom Echo, bike and mechsuit parts and others | `cosmetic-type.ts` |
| Quest | Quest Type: Main, Main Quest Part (a part of an act: the act is the Main Quest), Side, Companion, Daily, Exploration, Event, Tutorial, Tales, Episodic | `quest-type.ts` |
| Activity (events, game modes, domains) | Activity Type: Permanent, Limited, Game Mode (endgame's, and any event played in its own stages or by its own rules: a combat challenge, minigame or puzzle, but not a Resonator trial, open-world tasks, a story or a login), Endgame, Domain, and what an event has you do | `activity-type.ts` |
| Action | Action Type: Basic Attack, Heavy Attack, Resonance Skill, Liberation and the rest | `action-type.ts` |
| Resonator | Resonator Type: stars, body model, and traits such as an exploration mechanic | `resonator-type.ts` |
| Resonator | Resonator Archetype: Healing, Shielding, Coordinated Attack and team statuses, each link noted with why; Hypercarry, Quickswap and Dual DPS are names alone, with no Resonators | `resonator-archetype.ts` |
| Resonator, Enemy | Element: the six, and Physical for enemies alone; an enemy may be of several (see [Enemies](enemies.md)) | `element.ts` |
| Weapon | Weapon Type: weapon type (with its users), stars | `weapon-type.ts` |
| NPC | NPC Type: Companion (a being or machine that acts for a Resonator, by itself or at their command, never a mere projectile, field, prop or form; Soliskins, a collectable, count too), Resonator NPC (a Resonator you cannot play) | `npc-type.ts` |
| Exploration | Exploration Type: Collectable, Puzzle, Minigame (won by skill), Combat Challenge (won by defeating enemies), Obstacle, Scenic Spot, Utility (flowers and ores from Material count as collectables, Fishing as a minigame) | `exploration-type.ts` |
| Enemy | Enemy Type: echo cost, class, and what its echo does (see [Enemies](enemies.md)) | `enemy-type.ts` |
| Community Member | Community Type: Theorycrafter, Speedrunner, Content Creator, Kuro Employee, Tool Site | `community-type.ts` |

A type's `base` rarity says how readily players name the type itself. Its `aliases` hold the plain names players use
("Skin" for Resonator Appearance).

A type file is defined before its items' file, and each item names its types among its parents:

```ts
GliderSkin: ["Glider Skin", [], "Glider"],                        // cosmetic-type.ts, in a Rare block
WindTalker: ["Wind Talker", [CosmeticType.GliderSkin, Version.V2_3]], // cosmetic.ts
```

## Adding a new kind

To add a kind, add a type thing and name it among each item's parents. Avoid adding a new group for it, so the systems stay
general.
