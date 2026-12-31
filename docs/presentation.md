# Presentation

## The page (`src/main.ts`, `src/style.css`)

The layout follows Krillion's:

- a diamond per prompt, centred at the top
- the depth (the score) on the left, level with the peeb
- top left, the credits, on every screen: over the results, pressing it closes them first, and a question's clock
  runs on while they are open
- the prompt card above the peeb, and the answer row below it (timer ring, answer box, Dive), and beside it
  Skip in red, a miss at once; no Skip on phones or in a window under 860 px

Once answered, the peeb dives, after any convene reveal. The result then takes the card's place, and Next takes the
answer row's. The end screen shows over the dimmed sea until Surface brings back the start screen.
Its depth, graph and the lines round them are left aligned, as Krillion's are.

Once the day's dive is finished, the start screen's button is a grayed out countdown to the next one, with no line
under it but a Replay button of the same size, while a past daily is left to finish.

On the start screen's slogan, a random word but "the" glitches now and then, and a clicked one at once.

At the foot of the start screen are the last dive's results and the resonator chooser, with a small grey disclaimer
under them that Kuro Games has no part in it.

`src/style.css` is the look: dark glass panels, a warm gold accent, diamond markers, and tiers in the game's rarity
colours. `src/dom.ts` holds the small element helpers.

`src/credits.ts` is the credits' list: first that Wuwillion is based on Wuthering Waves, which is Kuro Games', then
who made the icons, sounds and font, and last where to report a bug and Ko-fi's own
button, whose script is fetched from Ko-fi once the credits are opened. The peebs with an `artist` note are listed by it,
with their pictures. Anything new that someone else made goes in it, and in `LICENSE.md`.

Small screens keep the same layout, with these differences:

- The page is placed by the part of the screen in view (`--vh`, kept by `src/viewport.ts`), as the sea is: less a
  phone browser's bars, and its keyboard while it is up. Android shrinks the page for the keyboard itself
  (`interactive-widget` in `index.html`); an iPhone lays it over the page, and may move the view (`--view-top`).
- With the keyboard up, the answer row sits just over it, a refused answer's message over the row, and the peeb and its
  depth midway between the prompt card and the row. The keyboard is up when the view is well short of the tallest it
  has been at its width. On a phone on its side that leaves room for the prompt and the row alone. The sea follows
  `--waterline`, wherever `style.css` puts it.
- The answer box is a one-line `textarea`: over an input's keyboard, Chrome on Android shows a bar of passwords,
  cards and addresses.
- A result's row too narrow for its question beside its answer puts the answer under it.
- On a screen too short to leave the rows room, the whole end screen scrolls, not the rows alone.
- An explanation too long for the room over the peeb lifts the result above it.

## Events (`src/events.ts`)

One event is on at a time: `winter` until 00:00 UTC on Jan 1 2027, `new years` until 00:00 UTC on Jan 8, then `none`
(`ENDS`). A page already open changes with them. The dev server can show another (the dropdown in
[tools.md](tools.md)).

A button left of the mute button hides the event that is on: a snowflake for Christmas, a firework rocket for New
Year's. The choice is kept in localStorage as `wuwillion.winterOff`, named for the first event but the same for all, so
an event starts hidden for whoever hid the one before. An event hidden or not on has its class (`no-winter`,
`no-new-years`) on the page, for `style.css` to hide it by.

### Christmas

`WINTER` builds the page with the snow and the peebs' Santa hats, and the tab's icon wears one too. The link embeds'
picture does not change by itself: `og:image` in `index.html` is changed by hand.

Snow lies on the title's letters, each letter's a picture of its own (`assets/snow/`, by its place in the title) that
moves with it, so no two are alike. It hangs from the letter's baseline, as devices set the font at different heights. A
click on a letter shakes it and knocks its snow off, till the page is loaded again or the event hidden and shown: its
picture is taken apart into grains, flung off by the letter's own shaking, that fall in clumps and powder, fading, and
are gone at the waves (`src/fx/crumble.ts`). A small letter gives fewer grains, to keep phones smooth. Flakes fall
across the whole sky to the sea: three sheets of them in CSS alone, off while the sky is out of view. Both snows fall in
front of the far waves and are gone at the near one, for depth.

### New Year's (`src/fx/fireworks.ts`)

Lanterns float across the sky (`src/sea/lanterns.ts`), in lanes of groups of 4 to 7 on the wall clock as the schools of
peebs are, but slower, upright and always rising, the nearer the larger, faster and brighter. They are on the page only
while the sky is in view, dimmed while a question is asked, and never with motion reduced. The lantern
(`assets/new-year/lantern.webp`) is Xiangli Yao's in the game, its glow drawn by `tools/lantern_assets.py`.

Fireworks go off as the peeb surfaces after a dive: eight, the last three together, in the sky (`Ocean.air`) before the
lanterns but behind the peeb, the results and the title, at random across it but never all in one place. Their pictures
and sounds are fetched as the page opens, while the event is on. A browser set to reduce motion neither plays nor
fetches them. On the dev server, `-end3` is the quick way there.

They are redrawn on a canvas from the firework of Jinhsi's Peach Blossom outfit, the Niagara system
`NS_Fx_Jinxi_R1s_04_Firework`. The outfit's dragon lets it off twice at the end of forte Basic Attack 4 (the notifies of
its `Skill_Attack04`, in `EJinxiLongMd20011/BaseAnim`), and in `AirSkill03`. The game's are its flare, streak and specks
(`assets/new-year/`), without its rainbow ring, and its colours, from cream through violet or peach to pink, deepened,
as they are added as light. The number, size, timing and movement are ours. The sparks move as the snow knocked off the
title does (`fallen` and `flung` in `crumble.ts`): thrown, stopped by drag, falling at their own speeds, fading on the
way down, and gone at the near waves, along which the canvas is cut off.

## The sea (`src/sea/`)

- `ocean.ts`: the full-screen sea and the peeb's dive, with lanes of little peebs swimming across. A dive goes in 5 m
  steps paced as Minellion's dig: each quicker than the last, down to 55 ms, but for a slight ease out over the last
  three. 100 m takes 2.1 s.
- `surface.ts`: the waves, drawn from overlapping wave trains: each frame up to 90 Hz, fewer on a faster screen
  (`WAVES_MS` in `ocean.ts`), as they move too slowly to need more.
- In the water the peeb's own colours turn the near wave's blue (`turnBlue` in `ocean.ts`), the same at every depth. It
  is never dimmed, and only the near wave is drawn over it: a layer of water would make it look see-through, as
  would the specks and the grain, so both are drawn behind it.
- `shade.ts`: the dark closing in as the peeb dives, with a pool of light round it.
- The sky is one picture, `assets/skies/night.webp`, set as a background in `src/style.css`.

The sea runs on the wall clock, and each school is drawn from its crossing's number. Every visitor sees the same sea
at the same moment.

## Peebs (`src/sea/peebs.ts`)

The peeb emotes in `assets/peebs/` are by @yumetheyumyum, copied from phrololab and named by who they show
(`xiangli-yao`). A new one goes in `png/`, and `tools/peeb_assets.py` packs it into `webp/`, which the site loads. Those
with an `artist` note are by someone else. The start screen's picker sets the peeb you dive as and keeps it in
localStorage.

Everywhere a peeb shows, `peebNode` draws it: the emote, and over it the Santa hat (`assets/peebs/webp/santa-hat.webp`,
artist unknown) while `WINTER` is on. Each peeb's hat is flipped, tilted and shifted a little, drawn from its file name
(`hatOf`), so it is always the same, and tilts down away from its pompom. A peeb with its own `hat` uses that instead:
Phoebe's is level, and Anna's and Yuanwu's cover the hats they are drawn in. The emote under a hat is
cut off along the brim (`.peeb-hatted`), so no hair or ears show behind it.

A peeb marked `christmas` has a picture drawn in a hat, shown for its emote wherever it would wear one: Lupa's is
`lupa_christmas.webp`, by ChemX32. The picture is 1.5 times the emote's size about its middle, to fit the hat, the peeb
in it the size and place it has in the emote.

In the sea, about 30% of schools and item groups wear hats (`HATTED` in `ocean.ts`), all of one or none. Each peeb or
item there gets a hat of its own at random (`randomHat`), not its emote's usual one; an item's is smaller (`itemNode`).

Deeper down, items cross in place of some schools (`dress` in `ocean.ts`):

- **Items**, 20% of groups from 100 m: `ITEMS` gives the depth each starts at (Astrite 100 m, Lustrous Tide 200, Radiant
  Tide 300, Forging Tide 400, Lunite 500), and each is seen only down to the next one's. 30% of item groups are a full
  ten, bunched up. The pictures are in `assets/items/`.
The emotes are all drawn facing left, so a school swimming right is mirrored: a new one must face left too.

The site's icon is Phoebe without the hat (`assets/peebs/webp/phoebe.webp`): `favicon.ico` at 16, 32 and 48 px, cropped
in a little so she reads larger on a tab, and `assets/touch-icon.png` on a night blue for phone home screens.
`favicon_christmas.ico` and `assets/touch-icon_christmas.png` are the same in the hat; the pages link the
plain ones, and `src/events.ts` turns them to these while the event is on.

## Convene reveal (`src/fx/convene.ts`)

A 4★ or 5★ hit plays a convene reveal during its dive. Its stars land on the game's traced gold line, then flare one
by one. A click skips it. The textures are built by `tools/convene_assets.py` into `assets/convene/`.

It is drawn over everything, the depth marker too, as tall as the window; on one too narrow for that, a phone's, the
line runs nearly edge to edge (`FIT_W`).

As the page loads, `preloadConvene` draws the reveal's moments (`WARM`) off screen. A browser prepares its GPU for each
kind of drawing the first time it meets it, which would otherwise freeze the first reveal, most of all at its burst. A
new kind of drawing in the reveal needs a moment there that shows it.

## Sound (`src/fx/sound.ts`)

One mute button covers all sound, and its state is kept in localStorage. It and the event's stay top right on every
screen, smaller on a small one so they fit beside the question diamonds and over the prompt card.

- **Effects**: the game's 5★ convene cue, glass bells for each tier, and a soft knock for an answer not accepted
  or left empty, and for the countdown pressed, which does nothing else.
- **Dings**: a bubble and a short chirp, Krillion's, as each 5 m step of a dive ends, climbing the pentatonic scale from
  C4 as Minellion's do.
- **Fireworks**: Jinhsi's forte form's Basic Attacks 1 and 2 in her Peach Blossom outfit, the first as each firework
  goes up and the second for its burst, started half a second early (`FIREWORK`), so its bang, after a whoosh, lands as
  the firework bursts.
- **Water**: bubbles while the peeb moves, and a splash as it lands or surfaces: Wikimedia Commons recordings, named in
  the credits.

A hidden tab makes no sound, and a muted page fetches none until it is first unmuted. Each sound is an Ogg (Opus) and a
WAV: a browser fetches only the one it can play, found by decoding a tiny Opus clip kept in the script. The asset
scripts are `tools/sound_assets.py` and `tools/recording_assets.py`.
