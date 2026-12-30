# Enemies, echoes and endgame

## Enemies and echoes

Every enemy is in `enemy.ts`: the 1 and 3 Cost echoes, the 4 Cost bosses, and the bosses without an echo. An enemy
that is also an NPC or Resonator is a thing in each group. One that is an NPC's or Resonator's form under another name
has theirs as an alias (Muyu of Calamity Effigy, Cartethyia of Fleurdelys), and so does Suhsin, Hsin's likeness; a
summon or creation does not.

Each enemy names its Enemy Types (`enemy-type.ts`), as many as fit:

- Its echo's cost: 1C, 3C or 4C echo. In the game a 1 Cost is always Common Class and a 3 Cost always Elite Class, so
  those two classes are not things.
- A boss's class: Overlord Class or Calamity Class.

It names its elements too (`element.ts`, the Resonators' own): those its data bank text says it has a higher RES to, or,
where the text names none, those of its `ElementIdArray` (`MonsterInfo`; both are in `monsters.tsv`, exported by
the data export's `export/content/content.py`). The text goes first because the list has mistakes: Nightmare: Feilian
Beringal's says Electro, against its Aero text and echo. One that resists no other element is Physical, which no Resonator is and no question
asks for. The Matrix's Mimic and Swarm have no row: Physical is our own choice for them.

It also names what its Echo Skill does (transforms, summons or buffs the team), and "Nightmare Echo" marks a Nightmare
form, which is a thing of its own. Phantom echoes are cosmetics (see [Type patterns](types.md)): each names the event or
quest it is from, and its note says any other way it is got and the version that added it.

An enemy's own note says what it is, from its in-game description. The Nightmare forms share one description, so theirs
says what the echo does instead.

A note on a transforms or summons link quotes the first few words of the echo's in-game skill text (encore.moe), in “ ”,
with "..." where it is cut short.

## Endgame seasons

Each boss names the seasons it is fought in:

- `tower-season.ts`: Tower of Adversity
- `matrix-season.ts`: Doubled Pawns Matrix, later the Endstate Matrix
- `wastes-season.ts`: Whimpering Wastes, with its tokens in `wastes-token.ts`

A run that spans several versions names each.

## Versions and banners

- `version.ts`: the version numbers. Each thing names the version that added it: Resonators, bosses, events, banners
  and purchases.
- `version-title.ts`: the version update titles.
- `banner.ts`: the Convenes. Each featured Resonator names its banners. A rerun keeps its title, so a banner names
  each version it ran in.

## Supply packs

`supply-pack.ts` holds the boxes opened from the backpack: echo boxes (Morphable, Malleable, Molded, Unborn), material
boxes, the Pioneer Podcast's boxes and the weapon chests. A numbered or regional series is one thing, with each part as
an alias. A weapon names the chests that offer it. A box names what gives it (the Pioneer Podcast, a game mode, an
event, a coral) and each version a part of its series came out in. Store bundles are purchases, and the open world's
chests are collectables.
