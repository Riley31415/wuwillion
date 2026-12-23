# general
- Do not read TODO.md
- DO NOT stage changes, commit changes, or push changes to git
- use LF for newlines not CRLF
- avoid making workarounds, one off fixes, and always ask before changing the core system and model
- comments: 1-2 lines max
- `.ts` code: no line over 120 columns (an import stays on one line, however long), no file over 2000 lines (unless the file is a single enum), no cycle of value imports — `npm run check` tests all three, `npm run wrap` breaks long lines
- read web pages as a human would; never screenshot them. If a page cannot be fetched automatically (WebFetch or a
  web-fetch agent refused, a Cloudflare check), get its data with
  `python C:/Users/Riley/Documents/python/wuwa_krillion/tools/browse.py URL [selector]`: it opens the installed Chrome
  on a hidden desktop of its own, so it never takes focus (Playwright, a kept profile), and prints the page's text;
  `#mw-content-text` gives a wiki article alone. Runs may overlap (each locks its own profile); it waits out bot
  checks and scrolls until the text stops growing. Reddit asks a human to prove itself, so it cannot be read.
  The wiki is https://wutheringwaves.wiki.gg/
- avoid creating special cases unless I specifically tell you to. Systems should be generalized and simple.

# layout
- `python tools/dev.py` serves at 127.0.0.2:8732 with `esbuild --watch` and hot reload (phrololab's takes 8731). It
  runs as the VS Code task `dev server` (`.vscode/tasks.json`, started when the folder opens); never start it, or any
  other long-lived server, from Claude (a Claude task dies with the session, a separate window pops up): if it is down,
  tell me to run the task. To restart a running one, end the python process listening on 8732: the task starts it
  again in its own terminal
- prompts and answers live in `src/data/questions.ts`, rarities in `src/data/tiers.ts`
