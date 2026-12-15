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
"Liberation -" or "the" and anything in parentheses. "Amp" and "Deepen" are read as "Amplification", and "NM" as
"Nightmare".

An exact name is taken as typed. Next comes a name cut short: a word or run of words from it ("Lioness",
"Breaking Dawn"), or the first four or more letters of one ("Phro"). It is taken only when it fits exactly one answer
and no decoy. Words like "of" and "the" don't count, and a cut-short name is never corrected for typos. Otherwise the
closest answer within 40% of its letters is taken; a tie goes to the lower scorer. A short form of several answers may
only be a typo of one of them: "Ode" names three answers, so it is none of them, nor ONE. Enter corrects the box, then
submits.

A typed number is never corrected. A guess nearer one of the question's decoys than to an answer is not accepted.

What comes before a name's last colon only says which kind is meant ("Phantom" of "Phantom: Crownless"). A guess is
split where it fits best, and each side may be off by 40% of its own letters, so "Nitemare Kelpie" is Nightmare:
Kelpie but "Phantom: asdf" matches nothing. A guess that carries the part before the colon is cut short only after it,
so "Phantom: Cr" is no short form; one that doesn't may be any of the words, so "Bitterfrost" is Bitterfrost:
Foreclaimed Self. A name shared on purpose is an alias of each ("Originite" of every Originite type): typed whole, it
gives the lower scorer.

## Saving (`src/main.ts`)

The open dive is saved in localStorage: its seed and index, the answers so far, and the time left on an open prompt.
The clock stops while the page is closed, so a visit opens on the screen the last one left.

An unfinished dive is finished first. Then comes the UTC day's daily, then endless dives.

## History (`src/game/history.ts`)

Each finished dive is kept as a `Run`. It records the prompts, answers, rarities and metres as they stood then,
because wording and rarities can change later.

## The end curve (`src/game/spread.ts`)

The end screen shows how a dive's total would spread if each answer fell by the tiers' shares, with your total marked.
