# Dev menu and tools

## Dev menu (`src/dev.ts`)

The Dev button opens a menu of every question and every answer. It and the commands below work only on the dev server
(`DEV` in `src/dev-save.ts`: the page is at 127.0.0.2). It is loaded only on its first opening, or at once
if it was left open.

- **Questions tab**: each prompt with its clauses and its answers by rarity.
- **Answers tab**: each group with its things.

Clear data, beside it, deletes everything the site has saved in the browser (dives, history, peeb, sound, the hidden
events and the dev menu) but the event picked, and reloads, as on a first visit. It does not ask first. To
play one day's dive again, use the Day box.

Then comes the **Event** dropdown (`dropdown` in `src/dom.ts`): `none`, `winter` or `new years`, showing the real one
until another is picked, which is kept in the dev menu's save (`src/dev-save.ts`). Picking reloads the page, and picking
the real one clears the pick, so the page follows the date again. Any other dropdown, there for a while to choose
between looks, goes to its right.

The **Day** box opens any daily by its number, those to come included, as it was left: on its arrows, or on leaving the
box. Enter begins the day anew, even if it was finished or half done. `?day=` in the address does the same as the arrows,
for any day but today's. Off the dev server it opens unfinished past days only: see [Saving](game.md#saving-srcmaints).

A click picks a box for Ctrl+C, and a double click opens what it names on the Answers tab. Folded sections are saved
by name.

Typing `-reset` as an answer starts the dive over. `-end3` (or another star count) scores the rest of the dive at that
rarity, and `-3` (or `-miss`) this prompt alone, for testing. A typo of one (`-rest`, `-en3`) is corrected into the box
as an answer's is, with the same leeway; its number is never changed.

## Link embeds' picture (`tools/embed_shot.py`, `embed.html`, `src/embed/`)

`/embed.html` is the scene it is drawn from: the start screen as the page lays it out, with the title and tagline in the
night sky and the default peeb afloat on the waves, every moving part held at the moment the script asks for.

Link embeds show a small looping GIF, 260×136: Discord shows a picture at its own size, up to 400 px wide, so a small
file keeps the embed small. There is one for each event: `assets/embed-small.gif`, `embed-small_christmas.gif` and
`embed-small_new-years.gif`. `python tools/embed_shot.py` draws them all (it needs ffmpeg, and the dev server up), each
in its event whatever the date, in a window short enough that the sea sits close under the title. The loop is 4.8 s, one
swing of the title's bob; its last 0.8 s fades into the moments before its first, as the waves and the snow never come
round. Where only a still is shown, it is the first frame.

The New Year's one places its own lanterns and shells (`src/embed/scene.ts`), as the page's lanterns cross too slowly
and its fireworks are over too soon to loop: these rise and rock, and go up, once a loop.

`og:image` in `index.html` links the one in use, now the New Year's one. `theme-color` is the bar beside it, the site's
`--gold`.

## Dev server (`tools/dev.py`)

```
python tools/dev.py               # http://127.0.0.2:8732/
python tools/dev.py 9000          # another port
python tools/dev.py --serve-only  # the server alone, no esbuild
```

It restarts itself in its own terminal when `dev.py` is saved or the process on its port ends.

It serves `web/`, and `assets/` as its `/assets/`: `esbuild --watch` and a no-cache static server with hot reload. It
uses 127.0.0.2 rather than localhost to avoid a slow IPv6 fallback on Windows. phrololab's server takes port 8731.

In VS Code it runs as the task `dev server` (`.vscode/tasks.json`): a terminal tab of its own in the panel, started
when the folder opens (once "Tasks: Manage Automatic Tasks" allows it), with no window and no focus taken.

## Asset scripts

| Script | Builds |
|--------|--------|
| `tools/sky_assets.py` | `assets/skies/`, from convene backdrops and loading screens |
| `tools/convene_assets.py` | `assets/convene/`, the reveal's textures |
| `tools/sound_assets.py` | The convene cue and fireworks in `assets/sound/`, repacked from the game's Wwise audio |
| `tools/recording_assets.py` | The bubbles and splash in `assets/sound/` |
| `tools/echo_assets.py` | `assets/echoes/`, dark full-body Echoes, from the game's models as wuwa_extract exports them; not used for now |
| `tools/item_assets.py` | `assets/items/`, the items that drift by in the sea, from encore.moe's item icons |
| `tools/peeb_assets.py` | `assets/peebs/webp/`, which the site loads, from the PNGs in `assets/peebs/png/`, with the same pixels |
| `tools/horn_assets.py` | `assets/peebs/webp/dragon-horns.webp`, from the horns' model as wuwa_extract exports it; not used for now |
| `tools/lantern_assets.py` | `assets/new-year/lantern.webp`, the New Year's lantern, from the game's picture as wuwa_extract exports it |
| `tools/firework_assets.py` | the other pictures in `assets/new-year/`, the fireworks' textures, from the game's as wuwa_extract exports them |
| `tools/snow_assets.py` | `assets/snow/`, the snow lying on each of the title's letters, by its place |

## Pull figures (`tools/pull_stats.py`)

It reads how much each limited Resonator was pulled from WuWa Tracker, for [their rarities](rarity.md#limited-5-resonators).
What it has fetched is kept outside the repo, so a later run asks only for the new banners and those still running.

## Browse tool (`tools/browse.py`)

```
python tools/browse.py URL [selector]
```

It reads a page that cannot be fetched automatically, such as one behind a Cloudflare check, and prints its text.
`#mw-content-text` gives a wiki article alone.

It opens the installed Chrome on a hidden Windows desktop of its own, so it never takes focus. It attaches with
Playwright over CDP and keeps a profile between runs.
