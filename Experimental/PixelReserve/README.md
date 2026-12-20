# Pixel — Reserve (HTML Prototype → Xsolla Wallet)

Saved under `Experimental/PixelReserve/index.html` per `Documentation/FolderStructure.md`.
Current state: standalone local-storage prototype (simulated currency, memberships, materials, garage, arcade).

## Coin system — one canonical face per denomination

`COINS` in `index.html` is the single catalogue: 12 denominations
(Copper 1 → Imperial Jade 50,000 PXC), each with shape, metal colours,
composition, mass, mint date/lot/facility, and a short receipt `code`.
Every surface renders the same coin from that data:

| Surface | Rendering |
| ------- | --------- |
| Home hero carousel | Live 3D (`pixel-coin-3d` + `coinMeta`) — the 12 denominations only |
| Coin detail ("Mint certificate") | Same 3D face, orbit/flip; procedural `coinArt` image is the instant fallback |
| Vault diorama + trays | 3D stacks by denomination; tray tiles use `coinArt` |
| Exchange (Swap / Send / Buy) | Pills and picker show the real coin face, name, and PXC value |

Home actions are coin-aware: **Buy** preselects the highlighted
denomination and credits exactly that coin (the amount must divide
evenly into coins of the chosen denomination), **Send**/**Exchange**
preselect it as the source. Swapping converts at face-value ratios.

## Membership cards

`TIERS` (Plastic → Black Opal) each mount a shader card in 3D
(`assets3d/reserve-stage.js`) on the Membership page; Plastic and
Carbon fall back to the classic CSS card. Home's "My card" row is a
tier summary (disc + sessions), not a second copy of the card artwork.

## Assets tab — 3D staging library

`assets3d/reserve-stage.js` bundles 15 staged items (AUREX +
PixelCoinVault). The tab derives assignment from live config:
the 6 shader cards mounted by `TIERS.asset3d` are marked
"In use · \<Tier\> membership card"; the 4 coins and 3 bars are
unassigned staging pieces, **not** wired to any denomination yet,
so they no longer appear in the Home carousel.

## Xsolla Integration Checklist

Per `Docs/XsollaStorePlan.md` (in `egoistinbox-hue/Frontier` `arena/88696ba4-frontier`):

| Prototype Feature (`index.html`) | Xsolla Production Backing |
| -------------------------------- | ------------------------- |
| `packs` (`1,000`–`100,000 PXC`) + Buy tab | Shop Builder Virtual Currency Pack SKUs → Pay Station 4 token |
| `TIERS` (`Plastic` … `Black Opal`) | Xsolla Subscriptions → HTTPS webhook → server entitlement keyed by Epic ID |
| `state.counts` / `state.stock` / `state.cars` | Authoritative server inventory (never trust client `localStorage` for paid items) |
| `credit()` / `debit()` / Exchange actions | Server REST mutations verified against signed Xsolla webhooks |
| Secrets (`XSOLLA_API_KEY`, `XSOLLA_MERCHANT_ID`) | **Server-only** — never embed in client HTML or C++ binary |

## Live Preview

```bash
python3 -m http.server 5177 --bind 0.0.0.0 --directory Experimental/PixelReserve
```
