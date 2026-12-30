@README.md

# Project Specific
- always ask before changing the core system or model
- keep systems simple: no workarounds, one-off fixes or special cases unless I specifically ask for one
- a lasting rule on how to work goes in this file, not in `docs/`
- comments: 1-2 lines max
- `.ts`: no line over 120 columns (an import stays on one line, however long), no file over 2000 lines (unless it is a
  single enum), no cycle of value imports. Nothing tests these, so check them yourself
- after changing `web/src/data`, run `npm run check` in `web/`
- never start the dev server, or any other long-lived server, from Claude (a Claude task dies with the session, a separate
  window pops up): if it is down, tell me to run its VS Code task. To restart a running one, end the python process on
  its port
- read web pages as a human would; never screenshot them
- if a page cannot be fetched automatically (WebFetch or a web-fetch agent refused, a Cloudflare check), use the browse
  tool (`docs/tools.md`), which may run several at once
