Always include a description for Bash and Python commands.

@README.md

Read the doc in `docs/` for an area before working in it, and update it when what it describes changes.

# general
- Do not read TODO.md
- DO NOT stage changes, commit changes, or push changes to git
- always ask before changing the core system or model
- no memories: never save any. What is worth keeping goes in `docs/`, or here if it is how to work
- keep systems general and simple: no workarounds, one-off fixes or special cases unless I specifically ask for one
- orchestrators and fable: use opus agents on medium for coding and parallelization unless directed otherwise.

# code
- LF newlines, not CRLF
- comments: 1-2 lines max
- `.ts`: no line over 120 columns (an import stays on one line, however long), no file over 2000 lines (unless it is a
  single enum), no cycle of value imports. Nothing tests these, so check them yourself
- after changing `web/src/data`, run `npm run check` in `web/`

# dev server
- never start it, or any other long-lived server, from Claude (a Claude task dies with the session, a separate window
  pops up): if it is down, tell me to run its VS Code task
- to restart a running one, end the python process on its port

# web pages
- read web pages as a human would; never screenshot them
- if a page cannot be fetched automatically (WebFetch or a web-fetch agent refused, a Cloudflare check), use the browse
  tool (`docs/tools.md`), which may run several at once. 
