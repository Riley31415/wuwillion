# Dev menu and tools

## Dev menu (`src/dev.ts`)

The Dev button opens a menu of every question and every answer. It is loaded only on its first opening, or at once
if it was left open.

- **Questions tab**: each prompt with its clauses and its answers by rarity.
- **Answers tab**: each group with its things.

A click picks a box for Ctrl+C, and a double click opens what it names on the Answers tab. Folded sections are saved
by name.

Typing `!reset` as an answer starts a new dive. `!end3` (or another star count) scores the rest of the dive at that
rarity, for testing.

## Dev server (`tools/dev.py`)

```
python tools/dev.py               # http://127.0.0.1:8732/
python tools/dev.py 9000          # another port
python tools/dev.py --serve-only  # the server alone, no esbuild
```

It runs `esbuild --watch` and a no-cache static server with hot reload. It uses 127.0.0.1 rather than localhost to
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
- `npm run check` type-checks.
