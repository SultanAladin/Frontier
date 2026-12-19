# Pixel — Reserve (HTML Prototype → Xsolla Wallet)

Saved under `Experimental/PixelReserve/index.html` per `Documentation/FolderStructure.md`.
Current state: standalone local-storage prototype (simulated currency, memberships, materials, garage, arcade) **plus** an unassigned **Assets** tab (`assets3d/reserve-stage.js`, Three.js 0.171.0 bundled) staging 15 real WebGL 3D coins, bullion bars, and shader cards.

## Staged Unassigned 3D Assets (`Assets` Tab)

None of these items are assigned to any denomination, membership tier, or Xsolla SKU yet.

### From AUREX (`tools/pixel-wallet` on `egoistinbox-hue/Frontier` `arena/88696ba4-frontier`)
1. `aurex-jade-coin` — **Jade Coin** (`JDC` carved imperial jadeite bi-disc)
2. `aurex-gold-coin` — **Gold Coin** (`GDM` 24K radial-brushed proof coin)
3. `aurex-silver-bar` — **Silver Bar** (`SVM` fine silver bullion foil bar)
4. `aurex-gold-bar` — **Gold Bar** (`GDM` 24K gold foil bar)
5. `aurex-platinum` — **Platinum** (`PTM` proof coin + Assay Bar toggle)
6. `aurex-gold-card` — **Radial Metal — Solar Gold** (`spun-metal` / `metal-gold`, conical radial-brushed landscape gold card with glowing curved light rings)

### From PixelCoinVault (`Experimental/PixelCoinVault` on `SultanAladin/Frontier` `arena/4bdc348e-frontier`)
**Cards:**
7. `vault-amber` — **Amber** (`amber-ignition`, animated volumetric GLSL fire + embers)
8. `vault-cobalt` — **Cobalt** (`metal-cobalt`, Element 27 Co radial sunburst)
9. `vault-bismuth` — **Bismuth** (`metal-bismuth`, Element 83 Bi stepped hopper thin-film iridescence)
10. `vault-black-opal` — **Black Opal** (`gem-black-opal`, continuous silky spectral clouds)
11. `vault-jade-card` — **Jade** (`gem-jade`, translucent imperial nephrite + gold bevel)

**Coins:**
12. `vault-square-hole` — **Square-Hole Coin** (`coin-square-hole`, true pierced square aperture)
13. `vault-jade-coin` — **Jade Coin** (`coin-jade-disc`, carved nephrite disc + gold collar)
14. `vault-fine-bullion` — **Fine Bullion** (`coin-bullion`, concentric 999.9 mint + stepped chevron)
15. `vault-iridescent` — **Iridescent Coin** (`coin-iridescent`, 120-flute reeded rim + 8 emerald studs)

## Next: Xsolla Integration Checklist

Per `Docs/XsollaStorePlan.md` (in `egoistinbox-hue/Frontier` `arena/88696ba4-frontier`):

| Prototype Feature (`index.html`) | Xsolla Production Backing |
| -------------------------------- | ------------------------- |
| `packs` (`1,000`–`100,000 PXC`) | Shop Builder Virtual Currency Pack SKUs → Pay Station 4 token |
| `TIERS` (`Plastic`, `Gold $7.99`, `Carbon $19.99`) | Xsolla Subscriptions → HTTPS webhook → server entitlement keyed by Epic ID |
| `state.counts` / `state.stock` / `state.cars` | Authoritative server inventory (never trust client `localStorage` for paid items) |
| `credit()` / `debit()` / `showSend()` | Server REST mutations verified against signed Xsolla webhooks |
| Secrets (`XSOLLA_API_KEY`, `XSOLLA_MERCHANT_ID`) | **Server-only** — never embed in client HTML or C++ binary |

## Live Preview

```bash
python3 -m http.server 5177 --bind 0.0.0.0 --directory Experimental/PixelReserve
```
