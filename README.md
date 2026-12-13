# Wuwillion

A Wuthering Waves rare-answer trivia game, in the style of Krillion: five questions a dive (four easy, then one hard:
hard where a player might not know a single answer), drawn from `src/data/questions.ts` (99 now: Liberations, Resonance
Skills, Basic Attacks, Heavy Attacks, attacks of 500% total Motion Value or more, Outro effects, the 15 two-element resonator pairs,
4★ and 5★ signature weapons, weapon passives and their named buffs, the 10 two-weapon-type pairs, sonata sets,
ToA, Hologram and Endstate Matrix bosses, Whimpering Wastes tokens, 1, 3 and 4 Cost echoes,
Nightmare echoes, Phantom echoes, 4 Cost echoes that transform you, version update titles, regions,
damage types, kit and combat mechanics, skins and accessories and the resonators who have one, cosmetic items,
resonators with a movement or exploration mechanic, resonators who heal, who give a shield, who transform (or the form), and who
have a companion or summon (or the companion), and who cast more than one Liberation a rotation, resonators at least 100 years old, resonators in 3 or more main
quests, resonators on four
or more banners, factions and organizations, Resonator stats, Enemy stats, debuffs, currencies, game modes,
exploration tools, exploration minigames and collectables, ascension and synthesis materials, craftable items, foods, ingredients,
collaborations, Wuthering Waves EPs and OSTs, banners (standard and new players' included), permanent events,
limited-time events, story, companion and daily quests, story NPCs, resonators by short, medium and tall model, and
resonators from, or residing in, a nation (Huanglong; the Black Shores or Mengzhou; Rinascita or Septimont; Lahai-Roi
or Ashinohara; the New Federation: each resonator has one nation it is from and one it lives in); a dive asks at most
one of the element pairs, of the weapon-type pairs, of the nations, of the two stat questions, of the three echo
costs, of the three model sizes, of the two event questions, of the two skin and cosmetic questions and of damage
types and mechanics, which share answers), 25 seconds each, and the rarer the answer you name, the deeper the peeb
dives, and the depth is the score (10 m to 100 m a question, 500 m at most). Each question has exactly one 5★ answer
(in a pair, the first's: the better of the two elements' 5★s, or the first weapon type's: a weapon picked for that
type, such as Beguiling Melody for Broadblades) and at least one of every other rarity; the page refuses to load
otherwise. Released or officially announced content only, no beta: 4.0's (Anna, Lucielle, its title, sonata sets,
map, mech, events and first act) from Kuro's announcements as Noisy Pixel and wuwa.uk report them, until its datamine
replaces them. Weapons, sonata sets and bosses come from encore.moe's weapon, echo and monster lists; regions from
the 3.8 area table (a public datamine), banners from the fandom wiki's Convene list, skins and accessories from
encore.moe's character and item data and gamewith's accessory list, mechanics and stats from phrololab's kits and
encore.moe's stat names, nations from the fandom wiki's resonator list (Affiliation and Faction) and encore.moe's
character profiles (Country for origin, Influence for residence), currencies, tools and materials from its item list,
game modes from prydwen's, bluestacks' and game8's guides, craftable items and story NPCs from the 3.8 datamine's
cooking, Synthesis and dialogue tables, collaborations from the announcements and news coverage, skills, Outros and
movement kits from encore.moe's and nanoka's character text, events from the 3.8 datamine's activity table (its
Permanent tab marks the permanent ones) and the official news archive, quests from wuwa.aza.gg's quest list and
senseos.gg's story order checked against the official patch notes, 500% attacks from phrololab's kits, Overlord and
Calamity echoes from encore.moe's and nanoka's echo data, endgame bosses from encore.moe's monster list (which modes
each one appeared in is unsourced), Whimpering Wastes tokens from the datamine's token table and encore.moe's item
names (checked against nanoka's), exploration from wuthering.gg's map markers, model bodies from the datamine's asset
paths (FemaleS, FemaleMS, FemaleM, FemaleXL and the male ones, Cartethyia as Fleurdelys and Aemeath as her Mech on
photo mode's Z bodies; a size question asks for the bodies of that size, small taking FemaleMS) and music from the official label's
releases on MusicBrainz, checked against Apple Music.

| Rarity | Name                   | Points |
|--------|------------------------|-------:|
| —      | Miss (time's up)       |      0 |
| 1★     | Common                 |     10 |
| 2★     | Too Clever             |     30 |
| 3★     | Rare                   |     50 |
| 4★     | Legendary              |     80 |
| 5★     | One in a Wuwillion     |    100 |

A rarity's stars are its place in the enum, so the colours follow the game's 1★ to 5★. The old 4★ Epic is merged into
Legendary and left commented out in the enum; back in, the scale is 6★ again and the convene's 6★ reveal and cue,
kept unused until then, play for a One in a Wuwillion.

## Choosing rarities

A rarity is how readily players would name the answer: popular, launch and free characters, and the signature weapons
of popular ones, are common; the newer and the less played get rarer.

The One in a Wuwillion is something players know of but almost never think to say: known, but not used. A meme
character is too obvious to be one when asked about directly, since the meme is exactly what everyone remembers:
Yuanwu, the useless-unit meme, is a Too Clever Electro resonator. A meme only works as the One in a Wuwillion through an
indirect question, where players must recall something about it nobody bothers to learn: Yuanwu's Liberation,
Blazing Might, is the Liberations question's One in a Wuwillion. Likewise the Dream of the Lost set on every
Nightmare echo, and Mech Abomination, the launch boss whose echo no one equips.

Too Clever (2★) is the answer everyone expects to be rare, so everyone gives it: the famous unused characters (Lingyang,
Yuanwu, Jianxin), the trick answer (Aemeath as a tall model, for her Mech, Rebecca as living in Lahai-Roi). An answer that is
merely somewhat less named than the commons is Rare, not Too Clever.

## Running it

```
npm install
python tools/dev.py      # http://127.0.0.1:8732/ with esbuild --watch and hot reload
npm run build            # one-off build of dist/main.js
npm run check            # type-check
```

## Layout

- `src/data/answer.ts` holds the model: an Answer (a name, its default rarity, none (a miss) unless given, its note, its
  tags, its aliases) is the same in every question, and each of its tags is a tuple of the tag, its rarity (left out
  where it is the answer's default) and an optional note (a fact no tag fits); an answer of a family is that family's value (Carlotta is `Resonator.Carlotta`, gathered by `of`), which
  other answers tag as a relation. A question names its families, each with its own tags: "Name a [family] that
  is/has [tags]" is `from: [{ family, any, all, none, count }]` (an `all` list holding where any of it does; in `none` a
  family stands for its values; `count: [[MainQuest, 3]]` asks for at least 3 tags of a family, `[[Season, 1]]` any of
  its tags), and an answer
  is rated by the first tag of its clause it has, else by its own default; of its Ones in a Wuwillion only the
  earliest tag's stay one, the rest made Legendary. A question refuses every other value of its families and those
  its `refuse` names, by tag or by family; an answer's explanation tells only what bears on its question: its
  family, where the answers are of more than one, then its tags of the enums the question shows (those it asks by, unless it names others), less any every answer shares, then
  its own note and the notes of the tags the question asks by (an attack's Motion Value, under 500%+ Motion Value)
- `src/data/tags.ts` registers every tag family (TAG_FAMILIES, the Tag type, each tag's family by value); each family
  is an enum in `src/data/answers/`, a file of its own (`elements.ts`, `weapon-types.ts`, `seasons.ts`, Faction in `affiliations.ts`, Version in `version-numbers.ts`, Endgame in `endgame-modes.ts`,
  Cost in `costs.ts`) or the file of its answers (Resonator in `resonators.ts`), so
  no two answer files import each other. Every value of every family is an answer (its default rarity none
  unless given: a question with an answer of no rarity errors on load), in the file beside its enum (ELEMENTS in `elements.ts`): the page errors on load naming any that is not; a place inside a region is tagged with the region. A value may be in
  several families: a thing of two kinds is an answer of each (Healing is a DamageType and a KitRestriction), each
  with its own rarity. Season is made for
  1-99 rather than written out: `Season.Only8` reads S8, `Season.Range10_12` S10-S12, `Season.Since14` S14+, a tag
  for each run of seasons
- `src/data/questions.ts` holds every answer together (ANSWERS) and the prompts, each with its group, its family (one of a
  family a dive) and its difficulty, and the load-time checks
- `src/data/answers/` holds every answer, once: `resonators.ts` (with their elements, nations, bodies, movement, heals, the main quests they speak in
  (encore.moe's story text), the ages the game gives (CharacterTrait.Centenarian),
  shields, forms and Liberations), `skins.ts` and `accessories.ts` (each tagged with its resonator), `purchases.ts`, `banners.ts` (a Resonator gains the versions of each banner featuring it alone, on load),
  the Actions, one family (its enum alone in `actions.ts`, each tagged with its ActionType from `action-types.ts`, whose
  values, the kinds of combat action, are answers too)
  with its answers by type: `attacks.ts` (Normal Attacks), `heavy-attacks.ts` (named Heavy Attacks), `skills.ts`
  (Resonance Skills), `liberations.ts`, `forte-circuits.ts` and `intros.ts` (their 500% moves, tagged from `motion-values.ts`), `outro-skills.ts`
  (Outro names), `outros.ts` (Outro
  effects), `damage-types.ts`, `kit-restrictions.ts` (what a kit needs or enables, Resonators tagged), `debuffs.ts`, `resonator-stats.ts`, `enemy-stats.ts`, `weapons.ts`,
  the Enemy family (its enum in `enemies.ts`): `echoes.ts` (1 and 3 Cost), `overlords.ts` (4 Cost: Overlord and Calamity
  echoes; each tagged with its Echo Class (its cost, and whether its Echo Skill transforms or summons) and its Enemy Class
  (Common, Elite, Overlord or Calamity)) and `endgame.ts` (endgame bosses), an enemy that is also an NPC or Resonator an answer of each;
  `phantoms.ts` (Phantom echo skins, no family yet), `sonatas.ts`, `passives.ts` (weapon
  passives' titles and named buffs), `subregions.ts`, `currencies.ts`, `game-modes.ts`, `domains.ts` (Simulation
  Challenge grounds), `tools.ts`, `materials.ts`, `craftables.ts`, `foods.ts`, `ingredients.ts`, `collabs.ts`, `npcs.ts` (with dead or non-playable
  Resonators), `organizations.ts` (factions and organizations, members tagged), `game-events.ts`, `main-quests.ts`, `companion-quests.ts`, `daily-quests.ts`,
  `wastes-tokens.ts` (Whimpering Wastes tokens), `exploration.ts` (minigames,
  collectables, critters), `music.ts` (EPs, singles, OST albums, the best-known tracks), `versions.ts` (version update titles),
  `companions.ts` (Resonators' companions and summons), `alternate-forms.ts` (forms a Resonator takes), a file
  for each kind of cosmetic (`default-outfits.ts`, `weapon-projections.ts`, `glider-skins.ts`, `bike-liveries.ts`,
  `bike-chassis.ts`, `bike-accessories.ts`, `garage-themes.ts`, `stickers.ts`, `avatars.ts`, `photo-mode.ts`,
  `instruments.ts`)
- `src/data/tiers.ts` holds the Rarity enum and the six rarities: stars, names, metres, colours, and each one's share of the answers divers
  give, with the share that run out of time (a model: there are no real scores yet)
- `src/game/spread.ts` is the end's curve: how a dive's total would spread if each answer fell by those shares, yours
  marked, and the share of dives it went deeper than
- `src/game/match.ts` matches what was typed to an answer: case, punctuation and a leading "Liberation -" ignored, "Amp"
  read as "Amplification", an exact name taken as typed, otherwise the closest answer within 40% of its letters, a tie
  to the lower scorer (Enter corrects, then submits); a number typed is never corrected (the Outro question also
  refuses a buff without its value); in a group of questions (the elements, the weapons), a guess nearer another
  member's name is not accepted
- `src/sea/ocean.ts` is the full-screen sea and the peeb's dive, with lanes of little peebs' schools swimming across it;
  each crossing's school is drawn from its number since 1970 (`src/game/random.ts`), and it and the waves
  (`src/sea/surface.ts`) run on the wall clock, so every visit sees the same sea at the same moment and a visit back finds
  it only as far on as the time away
- `src/sea/peebs.ts` lists the peeb emotes in `res/peebs` (by @yumetheyumyum, copied from phrololab; those with an
  `artist` note, artist unknown or artist account deleted, are not, named in the credit's and their pick's
  tooltips): the picker on the start's bottom tab sets the one you dive as, kept in localStorage (until then, one of
  Phoebe, Lupa, Phrolova and a crying Chisa at random); the picker sorts them by release into 1.x to 4.x, then the
  standard roster and the artist's own (Yume)
- `src/sea/surface.ts` is the sea's surface, drawn each frame from overlapping wave trains
- `res/skies/` holds the skies, built by `tools/sky_assets.py`: Mornye's from her convene backdrop and the convene
  starfield, and the rest from other backdrops (Shorekeeper's, Sigrika's and Cantarella's convenes and the
  view-switch screen's night) and a loading screen (a moon, from encore.moe), each cut to a band ending at its horizon and carried out sideways in its edges' colours; `src/sea/skies.ts` lists them and gives each
  mode its own (the daily Mornye's, endless dives Shorekeeper's); the dropdown beside Dev shows any of them instead,
  kept in localStorage
- `src/fx/convene.ts` is the convene reveal played before a 4★ or 5★ hit's dive and result (6★ kept, unused), over the page darkened
  by half (about 2 s; a 4★ quicker, about 1.5 s, in purple; a 6★ slower, about 2.8 s, in a redder gold; a click
  skips): its stars land on the video's traced gold line, drawn with its tier's tacet mark (the 5★'s as traced;
  the 4★'s and 6★'s that line stretched, a thin spindle with one tall star and a burst round it), then flare one
  by one from the middle out, drawn as it plays over the game's textures, built by `tools/convene_assets.py` into
  `res/convene/`
- `src/fx/sound.ts` is every sound, the effects and the ambience, under one mute button in the top right (a
  speaker; at 640 px and under, the bottom right while the HUD shows; kept in localStorage). The effects: the game's 5★ convene cue (`play_ssr_chouka_ui_popup`, its boom on the reveal's
  burst, its tail ringing through the dive; a skipped reveal fades it), repacked from Wwise Opus into
  `res/sound/convene.ogg` by `tools/sound_assets.py`, with a WAV for a browser that cannot decode Ogg Opus (softer
  for a 4★; a 6★ rings into a long hall over a synthesised impact), and a glass bell, rising, for each of the reveal's
  stars as it shows; glass-bell dings for a 1★ to 3★ hit as its dive starts (a 1★ one bell, a 2★ falling
  to a sadder, lower note, a 3★ rising); and a soft falling knock for an answer not accepted. The ambience:
  crashing waves, looped from where the wall clock puts it and muffled the deeper the peeb goes; bubbles while it
  dives, louder, quicker and brighter the faster it moves; and a splash as it lands in the water or comes back up.
  All three are recordings from Wikimedia Commons, cut by `tools/recording_assets.py` into `res/sound/` (the two
  loops seamless, in `loops/`), each with a mono mu-law WAV beside it for a browser with no Opus decoder, such as
  VS Code's built-in one, and credited in the mute button's tooltip: Oceanwavescrushing by Luftrum (CC BY 3.0),
  Water bubbles chortling by stephan (public domain) and Jump into Water by Gravity Sound (CC BY 4.0)
- `src/main.ts` is the page, laid out like Krillion's: a diamond per prompt centred on top, the depth (the
  score) on the left level with the peeb, the prompt card above the peeb and the answer row under it (timer ring, answer box, Dive); once answered,
  the peeb dives (after any convene reveal), then where the answer landed takes the card's place and Next the answer
  row's;
  the end shows over the dimmed sea, the peeb still at its depth until Surface, whose start screen comes up as it
  rises (an answer given before it is up dives once it is, a resonator picked meanwhile hides it and drops in then);
  the start puts Daily Dive (or Endless Dive) under the peeb and the resonator picker at the bottom; the dive is saved
  in localStorage (its seed and index, which draw the prompts, the answers so far and the time left on an open
  prompt, whose clock stops while the page is closed), so a visit opens on the screen the last one left, until Dive
  again starts the next; an unfinished dive is finished first (an endless one, or an earlier day's daily), then the
  UTC day's daily, the same for everyone, then endless dives (Endless Dive)
- `src/game/dives.ts` deals the dives: a seed's run asks every question once before any comes back, a group at most once a
  dive, the scarcer difficulty and fuller groups dealt first so the fewest are left over; the daily is day N of one
  shared run (day 0 is Dec 12 2026 UTC), so it asks no question again for days; an endless dive is the first dive of
  a new random seed, so it can ask anything
- `src/style.css` is Wuwillion's own look: dark glass panels, a warm gold accent, diamond
  markers, and tiers in the game's rarity colours (`src/data/tiers.ts`)

## License

All rights reserved: the code is here to read, not to use, copy, modify or publish (see [LICENSE.md](LICENSE.md)).
Wuthering Waves content belongs to Kuro Games, the peeb emotes to their artists and the recordings to their authors;
none of it is licensed here.
