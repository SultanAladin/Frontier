import { money, pxd, useWallet } from './state/store';
import { pxdToLocal, getRegion, usdToLocal, BENCHMARK_CORN_USD_KG, type Region } from './data/economy';
import type { CarPrice } from './data/content';

export function useValues() {
  const { state, region } = useWallet();
  return {
    state,
    region,
    /** local currency string for a PXD amount */
    local: (amountPxd: number) => money(pxdToLocal(amountPxd, region), region),
    pxd,
  };
}

/** Human label for a catalogue price, with PXD + local equivalents. */
export function priceLabel(price: CarPrice, region: Region): { main: string; sub: string; pxdEquivalent: number } {
  if (price.kind === 'pxd') {
    return {
      main: pxd(price.amount),
      sub: money(pxdToLocal(price.amount, region), region),
      pxdEquivalent: price.amount,
    };
  }
  if (price.kind === 'mint') {
    const unit = price.amount; // count of bars
    const pxdEquiv = unit * mintPxd(price.mint);
    return {
      main: `${unit}× ${mintName(price.mint)}`,
      sub: `${pxd(pxdEquiv)} · ${money(pxdToLocal(pxdEquiv, region), region)}`,
      pxdEquivalent: pxdEquiv,
    };
  }
  const pxdEquiv = price.amount * gemPxd(price.gem);
  return {
    main: `${price.amount}× ${gemName(price.gem)}`,
    sub: `${pxd(pxdEquiv)} · ${money(pxdToLocal(pxdEquiv, region), region)}`,
    pxdEquivalent: pxdEquiv,
  };
}

// late imports kept tiny to avoid cycles
import { getGem, getMint } from './data/economy';
function mintPxd(id: string) {
  return getMint(id).pxd;
}
function mintName(id: string) {
  return getMint(id).name;
}
function gemPxd(id: string) {
  return getGem(id).pxd;
}
function gemName(id: string) {
  return getGem(id).name;
}

/** Everything the pricing sheet needs to explain the peg. */
export function pegDetails(region: Region) {
  const price1 = pxdToLocal(1, region);
  const usdPerPxd = region.cornUsdPerKg;
  const fx = region.fx;
  return {
    region,
    cornLocal: price1,
    cornUsd: usdPerPxd,
    fx,
    benchmark: BENCHMARK_CORN_USD_KG,
    source: region.cornSource,
    observed: region.observed,
    rows: [
      { corn: 10, pxd: 0.1, local: money(pxdToLocal(0.1, region), region) },
      { corn: 100, pxd: 1, local: money(price1, region) },
      { corn: 1_000, pxd: 10, local: money(pxdToLocal(10, region), region) },
      { corn: 10_000, pxd: 100, local: money(pxdToLocal(100, region), region) },
    ],
    usdEquivalent: usdPerPxd,
  };
}

export function planPriceLocal(usd: number, region: Region) {
  return money(usdToLocal(usd, region), region, { decimals: 2 });
}

export function regionLabel(code: string) {
  const r = getRegion(code);
  return `${r.country} · ${r.currency}`;
}

export function todayKey(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
