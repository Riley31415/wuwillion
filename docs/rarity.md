# Rarity

`src/data/tiers.ts` holds the `Rarity` enum and each tier's stars, label, depth, colour and share.

| Rarity | Name               | Points |
|--------|--------------------|-------:|
| —      | Miss (time's up)   |      0 |
| 1★     | Common             |     10 |
| 2★     | Too Clever         |     30 |
| 3★     | Rare               |     50 |
| 4★     | Legendary          |     80 |
| 5★     | One in a Wuwillion |    100 |

A tier's stars are its place in the enum, so the colours follow the game's 1★ to 5★.

The old 4★ Epic has been merged into Legendary and is left commented out in the enum. If it comes back, the scale is
6★ again, and the 6★ convene reveal and cue (kept unused) play for a One in a Wuwillion.

Each tier's `share` is a model of how often divers end on it, since there are no real scores yet. The end screen's
curve uses it.

## Choosing rarities

A rarity is how readily players would name the answer. Popular, launch and free characters, and the signature
weapons of popular ones, are common. Newer and less-played things are rarer.

**One in a Wuwillion** is something players know of but almost never think to say. A meme character is too obvious to
be one when asked about directly, because the meme is what everyone remembers. Yuanwu, the useless-unit meme, is a
Too Clever Electro Resonator. A meme only works as the One in a Wuwillion through an indirect question: Yuanwu's
Liberation, Blazing Might, is the Liberations question's. Other examples are the Dream of the Lost set on every
Nightmare echo, and Mech Abomination, the launch boss whose echo no one equips.

**Too Clever** is the answer everyone expects to be rare, so everyone gives it. Examples are the famous unused
characters (Lingyang, Yuanwu, Jianxin) and trick answers (Aemeath as a tall model, for her Mech). An answer that is
only somewhat less named than the commons is Rare, not Too Clever.

## Rarity through a link

`through(base, link)` in `src/data/model.ts` gives a thing's rarity in a question. It adds how far each of the two is
past Common:

- the thing's base, or its rarity in the clause's group
- the rarity of the link the question asks it by (Common when the link gives none)

So a link can only make an answer rarer. A sum only reaches One in a Wuwillion when one of the two already is;
otherwise it stops at Legendary. A miss stays a miss.

When an answer fits through several links, the first link of its clause that it has is used. Of a question's
One in a Wuwillion answers, only those through the earliest link keep it; the rest drop to Legendary.
