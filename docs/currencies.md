# Currencies and purchases

A thing bought with a currency names that currency among its parents. A question about what a currency buys is a
clause on that currency, with or without a group:

```ts
from: [Group.Cosmetic, Group.Currency].map((group) => ({ group, any: [Currency.Lunite] }))
```

A thing is never copied to give it a "(Purchase)" version. A skin bought with Lunite is the skin itself, with Lunite
among its parents.

| File | What it holds |
|------|---------------|
| `currency.ts` | Every currency |
| `bundle.ts` | The shop's passes, packs, subscriptions and Lunite top-ups |
| `cosmetic.ts` | The skins and accessories, those the shop sells naming what they cost: Lunite, Astrite or real money |
| `item-type.ts` | Real Money, an Item Type |

Anything sold directly for real money (a pass, a Lunite top-up, a paid livery) names Real Money, an Item Type, as a
parent. It is no in-game currency: the currency question refuses it ("USD", "Cash") with the other Item Types. Lunite
itself is not sold, only its top-ups. A known price is the link's note:

```ts
[ItemType.RealMoney, undefined, "$9.99"],
```

What a coral buys is defined where it belongs (a Waveband is an Item Type, a recipe's dish is a Food, a box is a
Supply Pack) and names the coral as a parent. A recipe is never its own thing: its dish takes the recipe's name as an
alias, and its link to the coral is noted "its recipe".

Events (game modes and domains among them) and regions name the currencies they give or cost: a parent is
defined before its children, so currencies come first.
