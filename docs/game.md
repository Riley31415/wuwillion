# Game flow

## Dives (`src/game/dives.ts`)

A dive is seven questions, two of them hard (easy, easy, easy, hard, easy, easy, hard) or three (easy, easy, hard, easy,
hard, easy, hard), each as likely and drawn by the seed. Before `QuestionVersion.Day7` it was always two. Always three
needs more hard questions first: with too few, the same ones come back within the week. At 100 m for a One in a
Wuwillion, it goes down 700 m at most.

A dive asks at most one question of a family, and the questions with no family count as one family together.

The only dive is the day's **Daily Dive**, the same for everyone. Each day has its own seed in `DAILY_SEEDS`, from #1
on, picked for a good set that repeats none of the week's questions. Each prompt of such a day draws a family evenly,
then one of its questions.

Once the list ends, its last seed's run goes on, a dive a day. Each prompt is any question of its difficulty not asked
in the last `HELD_DAYS` days, each as likely. So a question may come back any day after those, on no regular beat. A
pool that is used up and refilled, as it was before, brought questions back the next day and dealt them in rounds.
Drawing by family here would bring back the questions of small families far more often. Rarely the hard questions not
held back are all of families the dive already has: then a day less is held back at a time, until one is left.

A daily is dealt only from the questions of its own time: those added by its day and not yet deprecated ([Changing the
pool](questions.md#changing-the-pool)). At a new `QuestionVersion` the run goes on with the new pool. A seed picked
by hand for a day at or past a new version was picked on the old pool, so take it off the list or pick it again.

#1 is the release day, Dec 25 2026 UTC, and the day changes for everyone at once, at 00:00 UTC (6 PM US Central, 7 PM in
summer).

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
never a number. If several answers fit, it gives the lower scorer; if a decoy is one word away too, nothing, unless the
decoy has all of a fitting answer's name in it ("Projection: Peach Blossom" does not stop "Peach" being Peach Blossom).

With a word too many at its end, the rest may also be a name cut short, if that comes to one answer. Or the last word
may be all wrong, if the rest starts a name one word longer: of several, it gives the nearest to the whole guess, then
the lower scorer ("Peach Peferete" is Peach Parfait, not Peach Blossom).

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

Every dive begun and not finished is saved in localStorage: its seed and number, the answers so far, the time left and
text typed on an open prompt, and when it was begun. The clock stops while the page is closed.

A dive is kept until it is finished, and has no button to leave it: closing the page is enough. A page the browser froze
and Back brings up again is reloaded, so it goes by what is saved now.

What comes up, on opening the page and after each dive, is the past day in the page's link (`?day=`), else the day's
daily, going on at once if begun. A link to a day that is finished, not past or not a day is ignored. Once the day's
daily is finished, the start screen's button is a grayed out countdown to the next one, which takes its place at 00:00
UTC without a reload.

**Replays**: under the countdown, a Replay button plays the latest past daily this browser has not finished, going on if
begun. When it is finished, the button offers the one before, down to #1. `?day=` and its number are in the page's
address while it is played, and gone once its last prompt is answered. An unfinished past daily comes up only by that
link or the button. The day's own daily gets the link too if its day ends while it is played.

## History (`src/game/history.ts`)

Each finished dive is kept as a `Run`. It records the prompts, answers, rarities and metres as they stood then,
because wording and rarities can change later. A miss keeps what was left typed. It also has when the dive was begun
(`started`, missing from older runs) and `finished`; a dive left and resumed counts the time away between them.

There were once endless dives, on random seeds. Their runs are still kept (`mode`), and the last dive's results can be
one's; an unfinished one is dropped.

## Visit counts (`src/stats.ts`)

GoatCounter (https://wuwillion.goatcounter.com) counts visits, through its script in `index.html`. Whatever
a link ends with, it counts as the one page, `/`. Its script skips the dev server, as it does any local address.

`count` adds an event each time one happens:

- `begin-daily-12`: daily #12 is begun, not resumed
- `score-daily-12-250`: its last prompt is answered or runs out, at a depth of 250 m
- `begin-replay-12`, `score-replay-12-250`: the same for a daily begun after its day
- `share`: a result is copied or shared

## The end curve (`src/game/spread.ts`)

The end screen shows how dives spread by total, with your total marked. It is a smooth curve with one peak (a beta
distribution), not the scores themselves, which are too few and would be lumpy. `MEAN` and `SPREAD` fit it to the average
and standard deviation of the `score-` events: 242 m and 110 m, from 107 dives, replays included, to Dec 29 2026. To
refit it, work both out again from a new GoatCounter export.

Its axis ends at the deepest total there is, 700 m. The line under it, "Deeper than 45% of divers", is in the shared
result too (`deeperThan`).
