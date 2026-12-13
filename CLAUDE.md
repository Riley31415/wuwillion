# general
- Do not read TODO.md
- DO NOT stage changes, commit changes, or push changes to git
- use LF for newlines not CRLF
- comments: 1-2 lines max
- `.ts` code: no line over 120 columns (an import stays on one line, however long), no file over 2000 lines (unless the file is a single enum), no cycle of value imports — `npm run check` tests all three, `npm run wrap` breaks long lines
- read web pages as a human would; never screenshot them
- avoid creating special cases unless I specifically tell you to. Systems should be generalized and simple.

# layout
- `python tools/dev.py` serves at 127.0.0.1:8732 with `esbuild --watch` and hot reload (phrololab's takes 8731)
- prompts and answers live in `src/data/questions.ts`, rarities in `src/data/tiers.ts`
