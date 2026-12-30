@README.md

# rules
- everything above `# Project Specific` is word for word the same in `../{bnb,sl,wuwa}_*/CLAUDE.md`: whoever changes a line
  there makes the same change in all of them. What holds for one repo only goes in its `# Project Specific`, which wins
  where the two differ
- main chats always include a description for Bash and Python commands
- do not read TODO.md
- never stage, commit or push to git; LF newlines, not CRLF
- no memories: never write to or rely on the auto-memory folder; anything worth keeping goes in `docs/`

# orchestrators and fable
- use opus agents on medium for coding and parallelization
- when managing several agents, watch the bash and python scratch scripts they write, and turn the patterns that recur
  into general use tools
- when agents run the same or slow tests again and again, have an agent streamline those tests
- agents clean up their own scratchpads once their entire task is complete

# documentation
- read the doc for an area (in `docs/`, or the folder's README) before working in it, and update it when what it
  describes changes
- docs hold what was found out and what follows from it: how a thing works, which asset, class or function says so, how
  to get its data, what was decided and why, what is open. Not what can be known by simply reading the code
- docs: no data tables, and no specific values from the game's data or the code that may change across versions (stats,
  ids, counts, sizes, offsets, rows of a table). Name the tool and command that exports them instead
- every tool starts with a comment or docstring: what it does, its commands, what it writes. Keep it current; usage goes
  there, not in the README
- otherwise code is self documenting: minimal or no comments except on very complex code blocks or functions

# source of truth
- game logic comes only from the game's own code and data, read fully: the decompiled code, the native client, the
  assets and config tables. Cite the class, struct or asset, nothing else
- never infer: a value or rule filled in from what is usual, similar or likely is not an answer. Dig deeper: decode,
  decompile or disassemble
- before calling anything unreadable or "server-side", say what was tried and what stopped it, and try another route (the
  calling code, an open source tool, the assets)
- when sources conflict (game data, kit text, other sites), dig until it is explained: decode rows, trace the code,
  compare similar cases
- values of our own, for what the game's files do not hold, are kept in the one place made for them and nowhere else
- game installs, clients and raw game files are read-only: look freely, but open or copy them only through the repo's own
  tools; never edit, mount or export in place. Every agent brief states this
- patches to a client change as little as possible and take the simplest route

# code
- general before specific: extend what covers every case rather than a one-off, or say why not
- before building new tooling, check whether an open source tool exists, and decide whether to integrate it or build our
  own after it
- new scripts go in the folder for their purpose. What a tool can easily make again stays out of git; what took long runs
  or work by hand is tracked
- run only the tests of the part that changed, as you work; no full run at the end
- a server started for a test never opens a window: run it in the background with its output in a file (`CREATE_NO_WINDOW`;
  not `DETACHED_PROCESS`, which gives its children windows)
- always optimize intense compute, in the browser too: use the GPU when possible (and check that its usage is high),
  vectorize, hash incrementally, run in parallel; review the code and profile a small trial slice before any large run
- an intensive task gets at most half the cores still free (the first 8 of 16, the next beside it 4, and so on)
- if a task runs longer than expected, find out why, cancel, and restart if necessary
- rust where possible for latency dependent and heavy CPU compute tasks (not tool scripts); rust wasm may be used in the
  browser
- a rust rebuild after a small change takes seconds: keep builds incremental, `lto = "off"` and many codegen units; if one
  takes a minute, find out why. Do not optimize a build further unless the program or its tests run too slow
- reuse one rust target folder for a task, never a fresh one for each build, and delete it at the end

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
