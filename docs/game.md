# Game flow

## Dives (`src/game/dives.ts`)

A dive is four easy questions, then one hard one.

A seed's run asks every question once before any comes back. Each dive asks at most one question of a family. The
scarcer difficulty and the fuller families are dealt first, so the fewest questions are left over.

- **Daily Dive**: day N of one shared run, the same for everyone. Day 0 is Dec 12 2026 UTC.
- **Endless Dive**: the first dive of a new random seed, so it can ask anything.

`src/game/random.ts` is the seeded generator (mulberry32).

## Matching answers (`src/game/match.ts`)

Typed answers are normalized before matching. Case, accents and punctuation are ignored, as are a leading
"Liberation -" or "the" and anything in parentheses. "Amp" is read as "Amplification", and "NM" as "Nightmare".

An exact name is taken as typed. Otherwise the closest answer within 40% of its letters is taken; a tie goes to the
lower scorer. Enter corrects the box, then submits.

A typed number is never corrected. A guess nearer one of the question's decoys than to an answer is not accepted.

## Saving (`src/main.ts`)

The open dive is saved in localStorage: its seed and index, the answers so far, and the time left on an open prompt.
The clock stops while the page is closed, so a visit opens on the screen the last one left.

An unfinished dive is finished first. Then comes the UTC day's daily, then endless dives.

## History (`src/game/history.ts`)

Each finished dive is kept as a `Run`. It records the prompts, answers, rarities and metres as they stood then,
because wording and rarities can change later.

## The end curve (`src/game/spread.ts`)

The end screen shows how a dive's total would spread if each answer fell by the tiers' shares, with your total marked.
