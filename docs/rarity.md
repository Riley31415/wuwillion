# Rarity

`src/data/tiers.ts` holds the `Rarity` enum and each tier's stars, label, depth and colour.

| Rarity | Name               | Points |
|--------|--------------------|-------:|
| —      | Miss (time's up)   |      0 |
| 1★     | Common             |     10 |
| 2★     | Too Clever         |     30 |
| 3★     | Rare               |     50 |
| 4★     | Elusive            |     80 |
| 5★     | One in a Wuwillion |    100 |

A tier's stars are its place in the enum, so the colours follow the game's 1★ to 5★.

The old 4★ Epic has been merged into Elusive and is left commented out in the enum. If it comes back, the scale is
6★ again, and the 6★ convene reveal and cue (kept unused) play for a One in a Wuwillion.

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
only somewhat less named than the commons is Rare, not Too Clever. So a question usually has very few, and one made a
little rarer or more common goes between Common and Rare.

In a question of Resonators, short lists as they are, the One in a Wuwillion is usually a 4★ one (Danjin of the Swords,
Taoqi of Havoc), unless none fits.

The size of the list matters. A long one (regions, songs, materials) is mostly Elusive. A short one has less room for
rare answers, because the category itself is better known: an Elusive there needs a real reason.

Few echoes are Common: the launch and main slot bosses, and a handful of 1 and 3 Cost ones everyone remembers. The
other small ones start at Rare, launch ones too (players farm them without learning their names), bar a Too Clever or
two. A Nightmare form that shares a short name with its base ("Violet Heron") keeps its base's rarity, or that name
would be ambiguous.

Judge what an answer accepts, not only its full name. When a plain word alone gives it ("bread", "4-3"), it is not
Elusive.

## Limited 5★ Resonators

Their base comes from how much they are pulled, by WuWa Tracker's public page for each banner
(`python tools/pull_stats.py` prints the figures and ranks). What was found:

- A debut's demand foretells its reruns', though loosely. A rerun gives a small part of the debut's copies, and how
  long ago the debut was does not change it. So how many runs someone had says little: the debut says most, and how
  long ago each run was says the rest.
- Copies are counted against the players active then, not those who pulled on that banner: few turning up for a banner
  is itself a sign.
- How fast an old run should fade is a guess, so the tool ranks by three half-lives. A Resonator is Common in the top
  30 or so and Rare under it, and is moved only when all three agree; one they disagree on stays as it is.
- None is Elusive by this: even the least pulled is a name players know, as well as they know each other.

What the figures cannot say is set by hand: Xiangli Yao and Rebecca were given away, so hardly pulled; Jiyan ranks as
Rare but is Common as the launch banner's; and the newest banners are not all recorded yet. Run it again after a
version's banners, and rate anew what has crossed.

## Rarity through a link

`through(base, link)` in `src/data/model.ts` gives a thing's rarity in a question. It adds how far each of the two is
past Common:

- the thing's base: how well known it is that it exists (Common when its line is in no `rarity()` block)
- the rarity of the link the question asks it by: how well known it is that the thing belongs to that parent (Common
  when the link gives none)

What only a Sequence gives is rarer. A 5★'s link is Elusive (Hiyuki heals only at S4), as is an attack, effect or form
of its own; a 4★'s is Too Clever. A Rover's is Common: everyone has the Sequences, and plain "Rover" names them all.

Groups carry no rarity: a group says what a thing is, which everyone knows.

So a link can only make an answer rarer. A sum only reaches One in a Wuwillion when one of the two already is;
otherwise it stops at Elusive.

When an answer fits through several links, the first link of its clause that it has is used, so Verina naming
`[ResonatorArchetype.Shield, Rarity.Wuwillion, ...]` makes her the shield question's One in a Wuwillion. An `owns`
clause rates an answer through its link to that child.

Every question has exactly one One in a Wuwillion. It is the best of its rarest answers, so when no answer reaches
One in a Wuwillion, the best of the rarest is raised to it; any other One in a Wuwillion drops to Elusive. The best
is:

1. one whose link sets a rarity or made it rarer, over one at its base;
2. then, of those whose links did, the one through the earliest link the question asks by; of those at their base, the
   one with the fewest parents, the least told of;
3. then the other of those two, then the first of that parent's children, then the first in its group.

So each element and weapon type has one Resonator its link rates One in a Wuwillion, and a pair's is that of the one it
names first (Youhu in "Glacio or Aero"). `turns()` in `src/data/questions.ts` shares out who is first: each weapon type
twice, each element twice or three times.

A clause's `ease` is the one thing that makes answers commoner, by so many tiers. It is for a question that mixes kinds:
in "a Glacio Resonator or Tacet Discord", as in "a Sword Resonator or weapon", the Resonators are what comes to mind
first, so none is past Rare and the One in a Wuwillion is an enemy or weapon, or the Strider Mechsuit of Electro. A
link to an element can rate its thing for that question alone.

So a question asked by one link, such as the Resonators who heal, keeps a link-rated One in a Wuwillion over the base
ones, and among base ones the least linked.
