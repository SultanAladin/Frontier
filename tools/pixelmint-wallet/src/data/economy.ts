/**
 * PIXELMINT economy core.
 *
 * Pixel Coin (PXD) is pegged to corn: 1 PXD = 100 corn, and one corn = 10 g,
 * so 100 corn weighs 1 kg. The local price of one Pixel Coin therefore equals
 * the local market price of 1 kg of corn.
 *
 * Reference data (December 2026):
 *  - World Bank Pink Sheet / IMF: global maize 211.8 USD/tonne (Nov 2026)  -> 0.2118 USD/kg
 *  - German feed corn EXW: 0.275 EUR/kg (8 Dec 2026)                       -> import-parity corn
 *  - Local spot observations: Mansa Markets (NG, KE), Tridge (ZA, IN, BR…)
 *  - FX: ECB reference rates 16 Dec 2026, IMF representative rates 16 Dec 2026,
 *    Reserve Bank of Zimbabwe daily board 11 Dec 2026, tradingeconomics 18 Dec 2026
 *  - Metals: gold 3,696 USD/oz, silver 42.74 USD/oz (18 Dec 2026)
 */

export const CORN_PER_PXD = 100;
export const GRAMS_PER_CORN = 10;
export const CORN_KG_PER_PXD = (CORN_PER_PXD * GRAMS_PER_CORN) / 1000; // 1 kg

/** Global maize benchmark in USD per kg (IMF / World Bank, Nov 2026). */
export const BENCHMARK_CORN_USD_KG = 0.2118;

/** Metal spot, USD per troy ounce (18 Dec 2026). */
export const GOLD_USD_PER_OZ = 3696;
export const SILVER_USD_PER_OZ = 42.74;
export const GRAMS_PER_TROY_OZ = 31.1034768;

export type Region = {
  code: string;
  country: string;
  currency: string;
  symbol: string;
  locale: string;
  /** currency units per 1 USD */
  fx: number;
  /** local corn market price in USD per kg (observed or benchmark-derived) */
  cornUsdPerKg: number;
  cornSource: string;
  observed: boolean;
};

/**
 * 20 supported regions. `cornUsdPerKg` is an observed local reference where one
 * exists, otherwise the international benchmark. Local price of 1 PXD =
 * cornUsdPerKg × fx  (= price of 1 kg of corn in local currency).
 */
export const REGIONS: Region[] = [
  { code: 'ZA', country: 'South Africa', currency: 'ZAR', symbol: 'R', locale: 'en-ZA', fx: 17.6, cornUsdPerKg: 0.29, cornSource: 'Tridge spot · Nov 2026', observed: true },
  { code: 'NG', country: 'Nigeria', currency: 'NGN', symbol: '₦', locale: 'en-NG', fx: 1378.43, cornUsdPerKg: 0.3856, cornSource: 'Mansa Markets spot · 4 Dec 2026', observed: true },
  { code: 'KE', country: 'Kenya', currency: 'KES', symbol: 'KSh', locale: 'en-KE', fx: 130.15, cornUsdPerKg: 0.4191, cornSource: 'Mansa Markets retail · 11 Dec 2026', observed: true },
  { code: 'IN', country: 'India', currency: 'INR', symbol: '₹', locale: 'en-IN', fx: 92.0, cornUsdPerKg: 0.26, cornSource: 'Tridge export avg · May 2026', observed: true },
  { code: 'US', country: 'United States', currency: 'USD', symbol: '$', locale: 'en-US', fx: 1, cornUsdPerKg: 0.2118, cornSource: 'IMF maize benchmark · Nov 2026', observed: false },
  { code: 'GB', country: 'United Kingdom', currency: 'GBP', symbol: '£', locale: 'en-GB', fx: 0.7842, cornUsdPerKg: 0.2944, cornSource: 'German feed corn EXW · 8 Dec 2026', observed: true },
  { code: 'DE', country: 'Germany · Eurozone', currency: 'EUR', symbol: '€', locale: 'de-DE', fx: 0.9342, cornUsdPerKg: 0.2944, cornSource: 'German feed corn EXW · 8 Dec 2026', observed: true },
  { code: 'JP', country: 'Japan', currency: 'JPY', symbol: '¥', locale: 'ja-JP', fx: 162.0, cornUsdPerKg: 0.2118, cornSource: 'IMF maize benchmark · Nov 2026', observed: false },
  { code: 'BR', country: 'Brazil', currency: 'BRL', symbol: 'R$', locale: 'pt-BR', fx: 5.76, cornUsdPerKg: 0.2118, cornSource: 'Paranaguá feed corn · Nov 2026', observed: true },
  { code: 'AU', country: 'Australia', currency: 'AUD', symbol: 'A$', locale: 'en-AU', fx: 1.5564, cornUsdPerKg: 0.2118, cornSource: 'IMF maize benchmark · Nov 2026', observed: false },
  { code: 'CA', country: 'Canada', currency: 'CAD', symbol: 'C$', locale: 'en-CA', fx: 1.447, cornUsdPerKg: 0.2118, cornSource: 'IMF maize benchmark · Nov 2026', observed: false },
  { code: 'PH', country: 'Philippines', currency: 'PHP', symbol: '₱', locale: 'en-PH', fx: 64.1, cornUsdPerKg: 0.2118, cornSource: 'IMF maize benchmark · Nov 2026', observed: false },
  { code: 'ID', country: 'Indonesia', currency: 'IDR', symbol: 'Rp', locale: 'id-ID', fx: 18412, cornUsdPerKg: 0.2118, cornSource: 'IMF maize benchmark · Nov 2026', observed: false },
  { code: 'TR', country: 'Türkiye', currency: 'TRY', symbol: '₺', locale: 'tr-TR', fx: 51.4, cornUsdPerKg: 0.2118, cornSource: 'IMF maize benchmark · Nov 2026', observed: false },
  { code: 'AE', country: 'United Arab Emirates', currency: 'AED', symbol: 'د.إ', locale: 'en-AE', fx: 3.6725, cornUsdPerKg: 0.2944, cornSource: 'Import parity · German EXW', observed: false },
  { code: 'SA', country: 'Saudi Arabia', currency: 'SAR', symbol: 'SR', locale: 'en-SA', fx: 3.75, cornUsdPerKg: 0.2944, cornSource: 'Import parity · German EXW', observed: false },
  { code: 'KR', country: 'South Korea', currency: 'KRW', symbol: '₩', locale: 'ko-KR', fx: 1335.7, cornUsdPerKg: 0.2118, cornSource: 'IMF maize benchmark · Nov 2026', observed: false },
  { code: 'CN', country: 'China', currency: 'CNY', symbol: '¥', locale: 'zh-CN', fx: 6.7113, cornUsdPerKg: 0.2118, cornSource: 'IMF maize benchmark · Nov 2026', observed: false },
  { code: 'TH', country: 'Thailand', currency: 'THB', symbol: '฿', locale: 'th-TH', fx: 33.99, cornUsdPerKg: 0.2118, cornSource: 'IMF maize benchmark · Nov 2026', observed: false },
  { code: 'MX', country: 'Mexico', currency: 'MXN', symbol: 'MX$', locale: 'es-MX', fx: 19.9, cornUsdPerKg: 0.2118, cornSource: 'IMF maize benchmark · Nov 2026', observed: false },
];

export const DEFAULT_REGION = 'ZA';

export function getRegion(code: string): Region {
  return REGIONS.find((r) => r.code === code) ?? REGIONS[0];
}

/** Local currency price of one Pixel Coin (= price of 1 kg of corn locally). */
export function pxdPriceLocal(region: Region): number {
  return region.cornUsdPerKg * region.fx;
}

/** Local currency price of `amount` Pixel Coin. */
export function pxdToLocal(amount: number, region: Region): number {
  return amount * pxdPriceLocal(region);
}

/** How much Pixel Coin `amount` of local currency buys. */
export function localToPxd(amount: number, region: Region): number {
  return amount / pxdPriceLocal(region);
}

/** USD price of a fixed subscription tier, converted to local currency. */
export function usdToLocal(usd: number, region: Region): number {
  return usd * region.fx;
}

/* ------------------------------------------------------------------ */
/* Gemstones — fixed Pixel Coin pegs (stable, crypto-style settlement) */
/* ------------------------------------------------------------------ */

export type GemId = 'amber' | 'amethyst' | 'jade' | 'opal' | 'topaz' | 'sapphire' | 'ruby' | 'emerald' | 'diamond';

export type Gem = {
  id: GemId;
  name: string;
  color: string;
  glow: string;
  /** fixed price in PXD */
  pxd: number;
  note: string;
};

export const GEMS: Gem[] = [
  { id: 'amber', name: 'Amber', color: '#F5A623', glow: '#FFCF7A', pxd: 8, note: 'Warm fossil resin — entry gem for paint finishes.' },
  { id: 'amethyst', name: 'Amethyst', color: '#9B6BFF', glow: '#C3A6FF', pxd: 15, note: 'Violet quartz — weekly-circuit reward staple.' },
  { id: 'jade', name: 'Jade', color: '#2FD08A', glow: '#7BF3C0', pxd: 20, note: 'Nephrite green — drift liveries and trail kits.' },
  { id: 'opal', name: 'Opal', color: '#7DD3FC', glow: '#C9EDFF', pxd: 35, note: 'Play-of-colour silica — holographic finishes.' },
  { id: 'topaz', name: 'Topaz', color: '#FFC53D', glow: '#FFE7A3', pxd: 45, note: 'Imperial gold crystal — nitro paint accents.' },
  { id: 'sapphire', name: 'Sapphire', color: '#3B82F6', glow: '#93C0FF', pxd: 90, note: 'Corundum blue — ranked-tier chassis wraps.' },
  { id: 'ruby', name: 'Ruby', color: '#FF4D6D', glow: '#FF9EB2', pxd: 140, note: 'Corundum red — circuit legend liveries.' },
  { id: 'emerald', name: 'Emerald', color: '#10B981', glow: '#6EE7B7', pxd: 180, note: 'Beryl green — elite vault-grade skins.' },
  { id: 'diamond', name: 'Diamond', color: '#E8EDF5', glow: '#FFFFFF', pxd: 600, note: 'Carbon lattice — apex finishes and Obsidian perks.' },
];

export function getGem(id: string): Gem {
  return GEMS.find((g) => g.id === id) ?? GEMS[0];
}

/* ------------------------------------------------------------------ */
/* Mints — minted bullion bars, fixed PXD pegs                         */
/* ------------------------------------------------------------------ */

export type MintId = 'bronze' | 'silver' | 'gold';

export type Mint = {
  id: MintId;
  name: string;
  short: string;
  weight: string;
  color: string;
  emissive: string;
  /** fixed price of one bar in PXD */
  pxd: number;
  derivation: string;
};

/** Spot-derived mints: gold 3,696 USD/oz and silver 42.74 USD/oz converted at
 * the 0.2118 USD/kg corn peg, rounded to clean settlement numbers. */
const goldPerGramPxd = GOLD_USD_PER_OZ / GRAMS_PER_TROY_OZ / BENCHMARK_CORN_USD_KG; // ≈ 561
const silverPerGramPxd = SILVER_USD_PER_OZ / GRAMS_PER_TROY_OZ / BENCHMARK_CORN_USD_KG; // ≈ 6.49

export const MINTS: Mint[] = [
  {
    id: 'bronze',
    name: 'Bronze Mint',
    short: 'BRZ',
    weight: '10 g bar',
    color: '#B06A3B',
    emissive: '#3A1F10',
    pxd: 25,
    derivation: 'Game-tier peg · fixed at 25 PXD',
  },
  {
    id: 'silver',
    name: 'Silver Mint',
    short: 'SLV',
    weight: '10 g bar',
    color: '#D8DEE9',
    emissive: '#3C4552',
    pxd: Math.round(silverPerGramPxd * 10), // ≈ 65 PXD
    derivation: `Spot 42.74 USD/oz ÷ 0.2118 USD/kg peg · 10 g`,
  },
  {
    id: 'gold',
    name: 'Gold Mint',
    short: 'GLD',
    weight: '1 g ingot',
    color: '#F2C14E',
    emissive: '#4A3510',
    pxd: Math.round(goldPerGramPxd), // ≈ 560 PXD
    derivation: `Spot 3,696 USD/oz ÷ 0.2118 USD/kg peg · 1 g`,
  },
];

export function getMint(id: string): Mint {
  return MINTS.find((m) => m.id === id) ?? MINTS[0];
}

/* ------------------------------------------------------------------ */
/* Spend categories & card rights                                      */
/* ------------------------------------------------------------------ */

export type SpendCategory = 'entries' | 'gems' | 'mints' | 'cars' | 'skins' | 'plans';

export const CATEGORY_LABEL: Record<SpendCategory, string> = {
  entries: 'Match entries',
  gems: 'Gemstones',
  mints: 'Mint bars',
  cars: 'Cars',
  skins: 'Skins',
  plans: 'Subscriptions',
};
