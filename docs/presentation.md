# Presentation

## The page (`src/main.ts`, `src/style.css`)

The layout follows Krillion's:

- a diamond per prompt, centred at the top
- the depth (the score) on the left, level with the peeb
- the prompt card above the peeb, and the answer row below it (timer ring, answer box, Dive)

Once answered, the peeb dives, after any convene reveal. The result then takes the card's place, and Next takes the
answer row's. The end screen shows over the dimmed sea until Surface brings back the start screen.

`src/style.css` is the look: dark glass panels, a warm gold accent, diamond markers, and tiers in the game's rarity
colours. `src/dom.ts` holds the small element helpers.

Small screens keep the same layout, with these differences:

- The page is placed by the screen as it is with a phone browser's bars showing (`--vh`), as `ocean.ts` measures it.
- A result's row too narrow for its question beside its answer puts the answer under it.
- On a screen too short to leave the rows room, the whole end screen scrolls, not the rows alone.
- An explanation too long for the room over the peeb lifts the result above it.

## The sea (`src/sea/`)

- `ocean.ts`: the full-screen sea and the peeb's dive, with lanes of little peebs swimming across.
- `surface.ts`: the waves, drawn each frame from overlapping wave trains.
- `shade.ts`: the dark closing in as the peeb dives, with a pool of light round it; how its edge and the dark are
  drawn are picked in two dropdowns beside Dev, and kept between visits.
- The sky is one picture, `res/skies/night.webp`, set as a background in `src/style.css`.

The sea runs on the wall clock, and each school is drawn from its crossing's number. Every visitor sees the same sea
at the same moment.

## Peebs (`src/sea/peebs.ts`)

The peeb emotes in `res/peebs/` are by @yumetheyumyum, copied from phrololab. Those with an `artist` note are by
someone else. The start screen's picker sets the peeb you dive as and keeps it in localStorage.

## Convene reveal (`src/fx/convene.ts`)

A 4★ or 5★ hit plays a convene reveal before its dive. Its stars land on the game's traced gold line, then flare one
by one. A click skips it. The textures are built by `tools/convene_assets.py` into `res/convene/`.

## Sound (`src/fx/sound.ts`)

One mute button covers all sound, and its state is kept in localStorage.

- **Effects**: the game's 5★ convene cue, glass bells for each tier, and a soft knock for an answer not accepted.
- **Ambience**: waves, bubbles while diving, and a splash. These are Wikimedia Commons recordings, credited in the mute
  button's tooltip.

Each sound has a WAV fallback for browsers without an Opus decoder. The asset scripts are `tools/sound_assets.py` and
`tools/recording_assets.py`.
