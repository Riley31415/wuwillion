# Type patterns

Many kinds of thing are split into an item group and a type group. Each type is a thing that owns its items. A
question can then ask for "an item of type X" (a clause on the item group with `any: [type]`) or for "a type"
(a clause on the type group).

| Items | Types | Type file |
|-------|-------|-----------|
| Material | Material Type: Enemy Drop, Flower, Ore, Critter, Animal, Ingredient, Waveband and others | `material-types.ts` |
| Cosmetic | Cosmetic Type: Resonator Appearance, Resonator Accessory, Weapon Projection, Glider Skin, Phantom Echo, bike and mechsuit parts | `cosmetic-types.ts` |
| Quest | Quest Type: Main, Side, Companion, Daily, Exploration, Event, Tutorial, Tales, Episodic | `quest-types.ts` |
| Event | Event Type | `event-types.ts` |
| Action | Action Type: Basic Attack, Heavy Attack, Resonance Skill, Liberation and the rest | `action-types.ts` |
| Resonator | Resonator Type: element, stars, body model | `resonator-attributes.ts`, `resonator-rarities.ts`, `resonator-models.ts` |
| Weapon | Weapon Type: weapon type (with its users), stars | `weapon-types.ts`, `weapon-rarities.ts` |

A type's `base` rarity says how readily players name the type itself. Its `aliases` hold the plain names players use
("Skin" for Resonator Appearance).

Type files often build their members straight from the item lists, so an item only needs to be added once:

```ts
const owns = (cosmetics: Entry[]) => cosmetics.map((e): [Thing] => [e.thing]);
{ thing: Thing.GliderSkin, base: Rarity.Rare, members: owns(GLIDER_SKINS), aliases: ["Glider"] },
```

## Adding a new kind

To add a kind, add a type thing and give it the items as members. Avoid adding a new group for it, so the systems stay
general.
