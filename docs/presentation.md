# Presentation

## The page (`src/main.ts`, `src/style.css`)

The layout follows Krillion's:

- a diamond per prompt, centred at the top
- the depth (the score) on the left, level with the peeb
- top left, the credits on the start screen alone, and while diving End dive, in red: back to the start screen, the
  dive saved to be resumed
- the prompt card above the peeb, and the answer row below it (timer ring, answer box, Dive)

Once answered, the peeb dives, after any convene reveal. The result then takes the card's place, and Next takes the
answer row's. The end screen shows over the dimmed sea until Surface brings back the start screen.

At the foot of the start screen are the last dive's results and the resonator chooser, with a small grey disclaimer
under them that Kuro Games has no part in it.

`src/style.css` is the look: dark glass panels, a warm gold accent, diamond markers, and tiers in the game's rarity
colours. `src/dom.ts` holds the small element helpers.

`src/credits.ts` is the credits' list: first that Wuwillion is based on Wuthering Waves, which is Kuro Games', then
who made the icons, sounds and font, and last where to report a bug. The peebs with an `artist` note are listed by it,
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

## The Christmas event (`src/winter.ts`)

`WINTER` puts the event on the site: the snow, the peebs' Santa hats, and a snowflake button left of the mute button that
hides them and swaps the tab's icon for the plain one. The choice is kept in localStorage; the embed image ignores it.

Snow lies on the title's letters, each letter's a picture of its own (`assets/snow/`, by its place in the title) that
moves with it, so no two are alike. It hangs from the letter's baseline, as devices set the font at different heights.
Flakes fall across the whole sky to the sea: three sheets of them in CSS alone, off while the sky is out of view.

## The sea (`src/sea/`)

- `ocean.ts`: the full-screen sea and the peeb's dive, with lanes of little peebs swimming across. A dive goes in 5 m
  steps paced as Minellion's dig: each quicker than the last, down to 55 ms, but for a slight ease out over the last
  three. 100 m takes 2.1 s.
- `surface.ts`: the waves, drawn from overlapping wave trains: each frame up to 90 Hz, fewer on a faster screen
  (`WAVES_MS` in `ocean.ts`), as they move too slowly to need more.
- In the water the peeb's own colours turn the near wave's blue (`turnBlue` in `ocean.ts`), the same at every depth. It
  is never dimmed, and only the near wave is drawn over it: a layer of water would make it look see-through, as
  would the specks and the grain, so both are drawn behind it.
- `shade.ts`: the dark closing in as the peeb dives, with a pool of light round it; how its edge and the dark are
  drawn are picked in two dropdowns beside Dev, and kept between visits.
- The sky is one picture, `assets/skies/night.webp`, set as a background in `src/style.css`.

The sea runs on the wall clock, and each school is drawn from its crossing's number. Every visitor sees the same sea
at the same moment.

## Peebs (`src/sea/peebs.ts`)

The peeb emotes in `assets/peebs/` are by @yumetheyumyum, copied from phrololab. Those with an `artist` note are by
someone else. The start screen's picker sets the peeb you dive as and keeps it in localStorage.

Everywhere a peeb shows, `peebNode` draws it: the emote, and over it the Santa hat (`assets/santa-hat.png`, artist
unknown) while `WINTER` is on. Each peeb's hat is flipped, tilted and shifted a little, drawn from its file name
(`hatOf`), so it is always the same. A peeb with its own `hat` uses that instead: Phoebe's is the usual place, and
Lupa's is scaled and turned for her head.

In the sea, about 30% of schools wear hats (`HATTED` in `ocean.ts`), every peeb of one or none. Each peeb there gets a
hat of its own at random (`randomHat`), not its emote's usual one.

Deeper down, items cross in place of some schools (`dress` in `ocean.ts`):

- **Items**, 20% of groups from 100 m: `ITEMS` gives the depth each starts at (Astrite 100 m, Lustrous Tide 200, Radiant
  Tide 300, Forging Tide 400, Lunite 500), and each is seen only down to the next one's. 30% of item groups are a full
  ten, bunched up. They never wear hats. The pictures are in `assets/items/`.
The emotes are all drawn facing left, so a school swimming right is mirrored: a new one must face left too.

The site's icon is Phoebe without the hat (`assets/peebs/1506.png`): `favicon.ico` at 16, 32 and 48 px, cropped in a
little so she reads larger on a tab, and `assets/touch-icon.png` on a night blue for phone home screens.
`favicon_christmas.ico` and `assets/touch-icon_christmas.png` are the same in the hat; `index.html` and `embed.html`
link the ones in use, now the Christmas ones.

## Convene reveal (`src/fx/convene.ts`)

A 4★ or 5★ hit plays a convene reveal before its dive. Its stars land on the game's traced gold line, then flare one
by one. A click skips it. The textures are built by `tools/convene_assets.py` into `assets/convene/`.

As the page loads, `preloadConvene` draws the reveal's moments (`WARM`) off screen. A browser prepares its GPU for each
kind of drawing the first time it meets it, which would otherwise freeze the first reveal, most of all at its burst. A
new kind of drawing in the reveal needs a moment there that shows it.

## Sound (`src/fx/sound.ts`)

One mute button covers all sound, and its state is kept in localStorage. It and winter's stay top right on every
screen, smaller on a small one so they fit beside the question diamonds and over the prompt card.

- **Effects**: the game's 5★ convene cue, glass bells for each tier, and a soft knock for an answer not accepted.
- **Dings**: a bubble and a short chirp, Krillion's, as each 5 m step of a dive ends, climbing the pentatonic scale from
  C4 as Minellion's do.
- **Water**: bubbles while the peeb moves, and a splash as it lands or surfaces: Wikimedia Commons recordings, named in
  the credits.

A hidden tab makes no sound. Each sound has a WAV fallback for browsers without an Opus decoder. The asset scripts are
`tools/sound_assets.py` and `tools/recording_assets.py`.
