# Wuwillion

A Wuthering Waves rare-answer trivia game in the style of Krillion, at https://wuwillion.com/.

A dive asks seven questions, five easy and two hard, with 25 seconds for each. The rarer the answer you name, the deeper
the peeb dives: 10 m to 100 m a question, 700 m at most. The depth is your score.

Only released or officially announced content is used, never beta.

## Running it

```
npm install
python tools/dev.py      # http://127.0.0.2:8732/, rebuilding and reloading on save (VS Code task "dev server")
npm run check            # type-check, then answers that share a name or an ambiguous alias
npm run build            # one-off build of dist/
```

## Publishing

GitHub Pages serves the root of `main` with no CI step, so `dist/` is committed: run `npm run build` before pushing.
`CNAME` holds the domain.

## Docs

| Doc | What it covers |
|-----|----------------|
| [Data model](docs/model.md) | Things, groups, entries, and how each thing names its parents |
| [Questions](docs/questions.md) | How a question is written, answered and refused; families and difficulty |
| [Rarity](docs/rarity.md) | The tiers, how to choose an answer's rarity, and how links change it |
| [Type patterns](docs/types.md) | How a group of items names a group of types (Material / Item Type and others) |
| [Currencies and purchases](docs/currencies.md) | What currencies and real money buy, and what gives or costs them |
| [Regions](docs/regions.md) | Map regions, subregions, and where Resonators are from or live |
| [Enemies and endgame](docs/enemies.md) | Echoes, enemy classes, endgame seasons, versions and banners |
| [Game flow](docs/game.md) | Dives, the daily, answer matching, saving and history |
| [Presentation](docs/presentation.md) | The page, the sea, peebs, skies, the convene reveal and sound |
| [Dev menu and tools](docs/tools.md) | The dev menu, the dev server, asset scripts and the browse tool |
| [Sources](docs/sources.md) | Where the data comes from |

## License

All rights reserved: the code is here to read, not to use, copy, modify or publish (see [LICENSE.md](LICENSE.md)).
Wuthering Waves content belongs to Kuro Games, the peeb emotes to their artists, and the recordings to their authors;
none of it is licensed here.
