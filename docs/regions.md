# Regions

There are two region groups:

- **Map Region** (`map-regions.ts`): the nations, such as Huanglong, the Black Shores or Rinascita.
- **Subregion** (`subregions.ts`): the areas on each map, such as Jinzhou or the Central Plains.

A map region owns its subregions, places, factions, quests, enemies and people. Its Resonators come last in its
members.

## Where a Resonator is from

A Resonator is a member of each region it is from or lives in. When the two differ, the link's note says which:

```ts
[Thing.Encore, undefined, "lives here; from the New Federation"],
[Thing.Buling, undefined, "from here; lives in the Black Shores"],
```

A Resonator whose origin and home are the same region has no note there.

The nation questions ask for "a Resonator who lives in or originated from" one region or a pair of them. They all
share one family, so a dive asks at most one.

Countries are not things: a release region such as "CN and JP only" is a note.
