# Enemies, echoes and endgame

## Enemies and echoes

Enemies come from three files: `echoes.ts` (1 and 3 Cost), `overlords.ts` (4 Cost) and `endgame.ts` (endgame-only
bosses). An enemy that is also an NPC or Resonator is an item in each place.

They are split among the enemy-class groups by the first one each entry names:

| Enemy class | Echo cost |
|-------------|-----------|
| Common enemy | 1 |
| Elite enemy | 3 |
| Overlord enemy | 4 |
| Calamity enemy | 4 |

Echoes are also tagged with an echo class (1C, 3C, 4C) and with what their Echo Skill does: transforms or summons.
"Nightmare Echo" marks a Nightmare form and the echo it comes from. Phantom echoes are cosmetics (see
[Type patterns](types.md)).

## Endgame seasons

Each season is a thing that owns the bosses fought in it:

- `tower-seasons.ts`: Tower of Adversity
- `matrix-seasons.ts`: Doubled Pawns Matrix, later the Endstate Matrix
- `wastes-seasons.ts`: Whimpering Wastes, with its tokens in `wastes-tokens.ts`

A run that spans several versions has a link for each.

## Versions and banners

- `version-numbers.ts`: each version owns what it added, such as Resonators, bosses, events, banners and purchases.
- `versions.ts`: the version update titles.
- `banners.ts`: each Convene owns its featured Resonators. A rerun keeps its title, so a banner lists each version
  it ran in.

## Supply packs

`supply-packs.ts` (the Supply Pack group) holds the boxes opened from the backpack: echo boxes (Morphable, Malleable, Molded, Unborn),
material boxes, the Pioneer Podcast's boxes and the weapon chests. A numbered or regional series is one thing, with
each part as an alias. A weapon chest owns the weapons it offers. What gives a box owns it (the Pioneer Podcast, a
game mode, an event, a coral), and each version a part of its series came out in owns it too. Store bundles are
purchases, and the open world's chests are collectables.
