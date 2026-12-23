# general
- Do not read TODO.md
- DO NOT stage changes, commit changes, or push changes to git
- always ask before changing the core system or model
- keep systems general and simple: no workarounds, one-off fixes or special cases unless I specifically ask for one

# code
- LF newlines, not CRLF
- comments: 1-2 lines max
- `.ts`: no line over 120 columns (an import stays on one line, however long), no file over 2000 lines (unless it is a
  single enum), no cycle of value imports. Nothing tests these, so check them yourself
- after changing `src/data`, run `npm run check`: it type-checks, then fails on answers that share a name or an
  ambiguous alias

# dev server
- `python tools/dev.py` serves at 127.0.0.2:8732 with `esbuild --watch` and hot reload (phrololab's takes 8731). It runs
  as the VS Code task `dev server` (`.vscode/tasks.json`), started when the folder opens
- never start it, or any other long-lived server, from Claude (a Claude task dies with the session, a separate window
  pops up): if it is down, tell me to run the task
- to restart a running one, end the python process listening on 8732: the task starts it again in its own terminal

# web pages
- read web pages as a human would; never screenshot them
- if a page cannot be fetched automatically (WebFetch or a web-fetch agent refused, a Cloudflare check), use
  `python C:/Users/Riley/Documents/python/wuwa_krillion/tools/browse.py URL [selector]`: it prints the page's text
  from a hidden Chrome that never takes focus, and runs may overlap. `#mw-content-text` gives a wiki article alone
- the wiki is https://wutheringwaves.wiki.gg/. Reddit cannot be read

# layout
- questions: `src/data/questions.ts`; their answers: `src/data/items/`; the rarity tiers: `src/data/tiers.ts`
- the README's Docs table says which doc covers what: read an area's doc before working in it
