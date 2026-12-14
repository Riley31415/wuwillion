# Currencies and purchases

Each currency in `src/data/items/currencies.ts` owns what it buys. A question about what a currency buys is a clause
on that currency, with or without a group:

```ts
from: [{ any: [Thing.RealMoney] }]                                         // anything bought with money
from: [Group.Cosmetic, Group.Currency].map((group) => ({ group, any: [Thing.Lunite] }))
```

A thing is never copied to give it a "(Purchase)" version. A skin bought with Lunite is the skin itself, owned by
Lunite.

| File | What it holds |
|------|---------------|
| `currencies.ts` | Every currency, each owning what it buys |
| `purchases.ts` | Things bought with real money: passes, packs and subscriptions |
| `lunite-purchases.ts` | The skins and accessories the shop sells for Lunite, as a list of things |

What a coral buys is defined where it belongs (a Waveband is a Material Type, a recipe's dish is a Food, a box is a
Supply Pack), and the coral only owns it. A recipe is never its own thing: its dish takes the recipe's name as an alias,
and the link to the shop is noted "its recipe".

Bundle sizes ("60 Lunites" and so on) are aliases of the currency, not separate things.
