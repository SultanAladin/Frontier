# PIXELMINT · Pixel Coin Wallet & Vault

A standalone, interactive **3D game-finance wallet** for the Pixel Coin economy.
Fresh app, fresh identity — nothing here is lifted from another UI: every surface,
icon, texture and model is drawn procedurally at runtime (canvas + geometry — no
image assets, no AI-generated art).

```bash
cd tools/pixelmint-wallet
npm install
npm run dev        # http://localhost:5180
npm run build      # typecheck + production bundle
npm run smoke      # render smoke test + economy/state assertions
```

---

## What's inside

| Screen  | Contents |
| ------- | -------- |
| **Wallet** | 3D hero (coin, bars, gems), total holdings in local currency, quick actions, corn-peg strip, 7-day daily login with free match tickets, activity feed |
| **Vault**  | Interactive 3D vault that rebuilds from your actual balances — coin stacks, mint bars, gemstone rows — plus per-asset trade sheets, mint board with derivations |
| **Cards**  | 3D payment card (drag to tilt, double-tap to flip), 6 cards with balances, monthly caps, **limited purchasing rights**, top-up & move-funds flows, 4 monthly subscription plans with perks |
| **Garage** | Procedural low-poly car on a turntable, 8 cars priced in **three different currencies**, 9 gemstone liveries, drive/park controls |
| **Play**   | Daily login claim, 5 match tiers with entry costs and prizes, free-ticket vs paid entry, simulated results with drops |

## The economy

**Pixel Coin (PXD) is pegged to corn: 1 PXD = 100 corn.** One corn = 10 g, so
100 corn = 1 kg, which means **1 PXD costs exactly the local market price of
1 kg of corn**. The pricing sheet (tap the peg strip) shows the whole chain:

1. **International benchmark** — 0.2118 USD/kg (World Bank Pink Sheet / IMF
   maize, Nov 2026: 211.8 USD/tonne).
2. **Your market** — observed local quotes where they exist (Tridge spot for
   ZA/IN/BR, Mansa Markets spot for NG, retail for KE, German EXW feed corn for
   EU/UK/import-parity regions), otherwise the benchmark.
3. **FX** — ECB + IMF reference rates, 16 Dec 2026 (Reserve Bank of Zimbabwe
   board and tradingeconomics for NGN/KES cross-checks).

20 countries are supported; switching region re-prices everything — card caps,
plan prices, entries, car and skin prices.

### Fixed pegs (crypto-style settlement, no floating price)

| Asset | Price |
| ----- | ----- |
| Amber / Amethyst / Jade / Opal / Topaz | 8 / 15 / 20 / 35 / 45 PXD |
| Sapphire / Ruby / Emerald / Diamond | 90 / 140 / 180 / 600 PXD |
| Bronze Mint (10 g) | 25 PXD (game tier) |
| Silver Mint (10 g) | **65 PXD** — spot 42.74 USD/oz ÷ peg (18 Dec 2026) |
| Gold Mint (1 g) | **561 PXD** — spot 3,696 USD/oz ÷ peg (18 Dec 2026) |

### Cards, rights and caps

- **Everyday** — all categories, $150/mo cap.
- **Starter** — entries + subscriptions only (cannot buy cars, gems or mints).
- **Garage** — cars and liveries only.
- **Market** — gemstones and mint bars only.
- **Home Region** — full rights, but only inside its issuing region; +3 % top-ups.
- **Reward** — funded by vault transfers of your payouts; no fiat top-ups.

Subscriptions (**Field $2.99 · Vault $7.99 · Mint $19.99 · Obsidian $49.99** per
month) add free matches per day, entry-fee discounts, monthly stipends (Amber,
Gold Mint bar, Diamond), fee-free top-ups and a garage discount.

### Spending rules

- Rewards (daily login, match prizes, stipends) settle in the **vault**.
- Purchases are drawn from the **active card**, which must both allow the
  category *and* have balance under its monthly cap.
- Cars and liveries denominated in **mint bars / gemstones** are settled from
  the vault — buy the bars first in Market, or move PXD to the Garage card for
  PXD-priced vehicles.
- Daily login = streak reward + **3 free match tickets** every day (more with a
  plan).

## Tests

```bash
npm run test:render   # server-renders all 5 screens + 10 sheets
npm run test:logic    # 33 assertions: peg maths, rights, caps, trades, matches
```
