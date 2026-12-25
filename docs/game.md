# Game flow

## Dives (`src/game/dives.ts`)

A dive is seven questions: easy, easy, easy, hard, easy, easy, hard. At 100 m for a One in a Wuwillion, it goes down
700 m at most.

Each prompt draws a family evenly from those with a question of its difficulty left, then one of that family's
questions. A dive asks at most one question of a family, and the questions with no family count as one family together.

A seed's run deals its dives from one pool of questions and takes out each one asked. When its easy or its hard
questions cannot fill a dive's next prompt, those of that difficulty asked before the dive go back in, and the other
difficulty's are left alone. The pool never holds a question twice.

- **Daily Dive**: the same for everyone. Each day has its own seed in `DAILY_SEEDS`, from #1 on, picked for a good set
  that repeats none of the week's questions. Once the list ends, its last seed's run goes on, a dive a day, from a pool
  without the questions the days before asked. #1 is the release day, Dec 25 2026 UTC, and the day changes for everyone
  at once, at 00:00 UTC (6 PM US Central, 7 PM in summer).
- **Endless Dive**: the first dive of a new random seed, never the dailies' own, so it can ask anything. Its link is
  `?seed=` and the seed, in the page's address once it is begun and with its results, and in the text Copy and Share
  send. A seed asks the same questions only while `questions.ts` and the answers it draws from stay the same.

`src/game/random.ts` is the seeded generator (mulberry32).

## Matching answers (`src/game/match.ts`)

Typed answers are normalized before matching. Case, accents and punctuation are ignored, as are a leading
"Liberation -" or "the". "Amp" and "Deepen" are read as "Amplification", and "NM" as "Nightmare". What a guess has in
parentheses is read as typed first, so "Rover (Havoc)" is Rover: Havoc, then left out as a name's own is.

An exact name is taken as typed, then a name with its words in another order ("Swap Quick"). Next comes a name cut
short: a word or run of words from it ("Lioness", "Breaking Dawn"), or the first four or more letters of one ("Phro").
It is taken only when it fits exactly one answer and no decoy. Words like "of" and "the" don't count, and a cut-short
name is never corrected for typos.

Otherwise the closest answer within 40% of its letters is taken. Its words may be in another order ("Swap Quik") if each
is within 40% of its own letters and no decoy is as near; "the" may be left out. A tie goes to the words in order, then
to an answer's own name over another's alias, then to the lower scorer. A short form of several answers may only be a
typo of one of them: "Ode" names several songs, so it is not ONE.

Enter corrects the box, then submits. Tab only corrects it, and time running out does both at once.

A guess that matches nothing may be one word from a name: a word too many ("Moonlit set", "Cubie Derby event") or one
missing ("Formless" of Projection: Formless Sword). The rest must be exact but may be in any order, and the word is
never a number. If several answers fit, it gives the lower scorer; if a decoy is one word away too, nothing. With a word
too many at its end, the rest may also be a name cut short, if that comes to one answer.

No word is dropped from a guess near a decoy, or from one whose every word is in another name: "Crownless nightmare" is
Nightmare: Crownless, not Crownless.

A typed number is never corrected. A guess nearer one of the question's decoys than to an answer is not accepted.

A guess not accepted stays in the box, selected, to be typed over or put right, as in Minellion (Krillion keeps it
too).

What comes before a name's last colon only says which kind is meant ("Phantom" of "Phantom: Crownless"). A guess is
split where it fits best, and each side may be off by 40% of its own letters, so "Nitemare Kelpie" is Nightmare:
Kelpie but "Phantom: asdf" matches nothing. A guess that carries the part before the colon is cut short only after it,
so "Phantom: Cr" is no short form; one that doesn't may be any of the words, so "Bitterfrost" is Bitterfrost:
Foreclaimed Self. A name shared on purpose is an alias of each ("Originite" of every Originite type): typed whole, it
gives the lower scorer.

## Saving (`src/main.ts`)

Every dive begun and not finished is saved in localStorage: its seed and index, the answers so far, the time left and
text typed on an open prompt, and when it was begun and last saved. The clock stops while the page is closed.
End dive leaves one the same way for the start screen, which offers it as Resume Daily or Resume Endless. An
endless one with nothing answered is thrown away instead, its seed gone from the address, and what comes next (below)
comes up. The button is gone once the last prompt is answered.

What comes up, on opening the page and after each dive, is the first of these:

1. The endless dive of the seed in the page's link (`?seed=`), going on if begun. If this browser has finished it, its
   results open instead, over the next of these.
2. The last dive played, if it is unfinished: the newest `saved`, later than the last run's `finished`. This is how a
   daily can be finished after its day.
3. The day's daily until it is finished, going on if begun.
4. An endless dive on a new seed.

So an unfinished endless dive that another was played after comes up only by its own link. The page
opens straight into the last dive played, if that is what comes up; any other begun one waits on the start screen, as
Resume Daily or Resume Endless.

## History (`src/game/history.ts`)

Each finished dive is kept as a `Run`. It records the prompts, answers, rarities and metres as they stood then,
because wording and rarities can change later. A miss keeps what was left typed. It also has when the dive was begun
(`started`, missing from older runs) and `finished`; a dive left and resumed counts the time away between them.

## Visit counts (`src/stats.ts`)

GoatCounter (https://wuwillion.goatcounter.com) counts visits, through its script in `index.html`. Every `?seed=`
link counts as the one page, `/`. Its script skips the dev server, as it does any local address.

`count` adds an event each time one happens:

- `begin-daily`, `begin-endless`: a dive is begun, not resumed
- `finish-daily`, `finish-endless`: its last prompt is answered or runs out
- `share`: a result is copied or shared

## The end curve (`src/game/spread.ts`)

The end screen shows how a dive's total would spread if each answer fell by the tiers' shares, with your total marked.
Its axis ends at 600+, where any deeper total sits.
