# Dev menu and tools

## Dev menu (`src/dev.ts`)

The Dev button opens a menu of every question and every answer. It is loaded only on its first opening, or at once
if it was left open.

- **Questions tab**: each prompt with its clauses and its answers by rarity.
- **Answers tab**: each group with its things.

A click picks a box for Ctrl+C, and a double click opens what it names on the Answers tab. Folded sections are saved
by name.

Typing `-reset` as an answer starts a new dive. `-end3` (or another star count) scores the rest of the dive at that
rarity, and `-3` (or `-miss`) this prompt alone, for testing. A typo of one (`-rest`, `-en3`) is corrected into the box
as an answer's is, with the same leeway; its number is never changed.

## Embed image editor (`embed.html`, `src/embed/`)

`/embed.html` makes `res/embed.png`, the picture link embeds show. Its scene is the start screen as the page lays it
out in a window the size of the editor's own: the title and tagline in the night sky, and the default peeb afloat on
the waves. The preview shows it through a camera at the image's shape. The scene sits in a frame (`embed.html?scene`),
and the sliders under it hold every moving part at one moment:

- **Waves**: seconds on the waves' clock. The peeb sways, bobs and drifts on the same clock, as the page's does at
  rest.
- **Title**: milliseconds into the title's bob and tilt.
- **Float**: how much of the peeb sits above the waterline at rest, as the page has it (80%, `1 - BELOW` in `src/sea/ocean.ts`).
- **Waterline**: where the camera puts the waterline in the image. The camera stops at the page's top and bottom.
- **Zoom**: the camera's zoom. At 1 the image is as wide as the window, or as tall if the window is too short.
- **Glitch**: one slider for each tagline word, for milliseconds into its burst (0 for none). As on the page, a
  burst glitches a word's characters a little apart. Each character's delay is fixed, so a setting looks the same
  every time.

The sliders start at the settings the current `res/embed.png` was made with, and are kept between visits. Save PNG asks
the dev server for `/__embed.png`: `tools/embed_shot.py` opens the scene in Chrome at the editor's window size and that
moment. It screenshots the camera's part at twice the image's size and scales it down to 1200×630, so zoomed parts stay
sharp. It needs `tools/dev.py`, because a browser's own copy of the page (an SVG `foreignObject`) drops a letter of the
title's gradient now and then. Copy the saved file over `res/embed.png` to use it.

## Dev server (`tools/dev.py`)

```
python tools/dev.py               # http://127.0.0.2:8732/
python tools/dev.py 9000          # another port
python tools/dev.py --serve-only  # the server alone, no esbuild
```

It restarts itself in its own terminal when `dev.py` is saved or the process on its port ends.

It runs `esbuild --watch` and a no-cache static server with hot reload. It uses 127.0.0.2 rather than localhost to
avoid a slow IPv6 fallback on Windows. phrololab's server takes port 8731.

In VS Code it runs as the task `dev server` (`.vscode/tasks.json`): a terminal tab of its own in the panel, started
when the folder opens (once "Tasks: Manage Automatic Tasks" allows it), with no window and no focus taken.

## Asset scripts

| Script | Builds |
|--------|--------|
| `tools/sky_assets.py` | `res/skies/`, from convene backdrops and loading screens |
| `tools/convene_assets.py` | `res/convene/`, the reveal's textures |
| `tools/sound_assets.py` | `res/sound/convene.ogg`, repacked from the game's Wwise audio |
| `tools/recording_assets.py` | The ambience loops in `res/sound/` |

## Browse tool (`tools/browse.py`)

```
python tools/browse.py URL [selector]
```

It reads a page that cannot be fetched automatically, such as one behind a Cloudflare check, and prints its text.
`#mw-content-text` gives a wiki article alone.

It opens the installed Chrome on a hidden Windows desktop of its own, so it never takes focus. It attaches with
Playwright over CDP and keeps a profile between runs.

## Code rules

- LF line endings.
- Comments of one or two lines.
- No line over 120 columns (imports excepted), and no file over 2000 lines (unless it is a single enum).
- `npm run check` type-checks, then fails on answers that share a name or an ambiguous alias.
