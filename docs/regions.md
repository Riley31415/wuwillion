# Regions

There are two region groups:

- **Map Region** (`map-region.ts`): the nations, such as Huanglong, the Black Shores or Rinascita.
- **Subregion** (`subregion.ts`): the areas on each map, such as Jinzhou or the Central Plains.

A map region is the parent of its subregions, places, factions, quests, enemies and people: each names its regions
among its parents.

Two map regions lie inside another: Mengzhou in Huanglong, Septimont in Rinascita. A thing there names the narrower one
alone, and both only when it is also found outside it. A national body, such as the Censorate, names Huanglong. The
Resonators from Mengzhou name both, the Huanglong link noted "from Mengzhou".

## Where a Resonator is from

A Resonator names each region it is from or lives in. When the two differ, the link's note says which:

```ts
[MapRegion.TheNewFederation, undefined, "from here; lives in Huanglong"],
```

A Resonator whose origin and home are the same region has no note there.

The nation questions ask for "a Resonator who lives in or originated from" one region or a pair of them. They all
share one family, so a dive asks at most one. A Resonator you cannot play (Geshu Lin) counts too, from the regions it
names (see [Questions](questions.md#npcs-who-are-resonators)).

Countries are not things: a release region such as "CN and JP only" is a note.
