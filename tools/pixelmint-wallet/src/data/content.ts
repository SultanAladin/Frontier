import type { GemId, MintId, SpendCategory } from './economy';

/* ------------------------------------------------------------------ */
/* Subscription plans — monthly, perks scale with tier                 */
/* ------------------------------------------------------------------ */

export type PlanId = 'field' | 'vault' | 'mint' | 'obsidian';

export type Plan = {
  id: PlanId;
  name: string;
  tagline: string;
  /** USD per month, converted to local currency with live FX */
  usdPerMonth: number;
  accent: string;
  perks: string[];
  freeMatchesPerDay: number;
  entryDiscount: number; // 0.1 = 10 % off entry fees
  monthlyStipend: string; // human-readable stipend line
};

export const PLANS: Plan[] = [
  {
    id: 'field',
    name: 'Field',
    tagline: 'For the weekend racer',
    usdPerMonth: 2.99,
    accent: '#2FD08A',
    perks: ['4 free matches a day', '+5 % daily login bonus', 'Gem & mint market unlocked'],
    freeMatchesPerDay: 4,
    entryDiscount: 0,
    monthlyStipend: '',
  },
  {
    id: 'vault',
    name: 'Vault',
    tagline: 'Daily driver perks',
    usdPerMonth: 7.99,
    accent: '#F5A623',
    perks: ['5 free matches a day', '−10 % match entry fees', '3 Amber a month', 'Fee-free card top-ups'],
    freeMatchesPerDay: 5,
    entryDiscount: 0.1,
    monthlyStipend: 'Amber ×3',
  },
  {
    id: 'mint',
    name: 'Mint',
    tagline: 'Serious garage builder',
    usdPerMonth: 19.99,
    accent: '#F2C14E',
    perks: ['6 free matches a day', '−20 % match entry fees', '1 Gold Mint bar a month', 'Gem drops after wins'],
    freeMatchesPerDay: 6,
    entryDiscount: 0.2,
    monthlyStipend: 'Gold Mint ×1',
  },
  {
    id: 'obsidian',
    name: 'Obsidian',
    tagline: 'Everything, turned up',
    usdPerMonth: 49.99,
    accent: '#9B6BFF',
    perks: [
      '8 free matches a day',
      '−30 % match entry fees',
      '1 Diamond a month',
      '−10 % off every car',
      'Zero conversion fees',
    ],
    freeMatchesPerDay: 8,
    entryDiscount: 0.3,
    monthlyStipend: 'Diamond ×1',
  },
];

export function getPlan(id: string | null): Plan | null {
  return id ? PLANS.find((p) => p.id === id) ?? null : null;
}

/* ------------------------------------------------------------------ */
/* Payment cards — balance instruments with purchasing rights          */
/* ------------------------------------------------------------------ */

export type CardId = 'everyday' | 'starter' | 'garage' | 'market' | 'region' | 'reward';

export type CardDef = {
  id: CardId;
  name: string;
  kind: string;
  /** USD-equivalent monthly spend cap (converted with FX) */
  capUsd: number | null;
  rights: SpendCategory[] | null; // null = every category
  topUpAllowed: boolean;
  regionLocked: boolean;
  topUpBonus: number; // fraction added on top-up
  blurb: string;
  /** card face palette (procedural, no images) */
  from: string;
  to: string;
  ink: string;
};

export const CARDS: CardDef[] = [
  {
    id: 'everyday',
    name: 'Everyday',
    kind: 'Open card',
    capUsd: 150,
    rights: null,
    topUpAllowed: true,
    regionLocked: false,
    topUpBonus: 0,
    blurb: 'Full purchasing rights across the store, garage and circuit.',
    from: '#171A21',
    to: '#2B3240',
    ink: '#F2C14E',
  },
  {
    id: 'starter',
    name: 'Starter',
    kind: 'Limited rights',
    capUsd: 30,
    rights: ['entries', 'plans'],
    topUpAllowed: true,
    regionLocked: false,
    topUpBonus: 0,
    blurb: 'Entries and subscriptions only — no cars, gems or mints.',
    from: '#14211C',
    to: '#1F3A2E',
    ink: '#2FD08A',
  },
  {
    id: 'garage',
    name: 'Garage',
    kind: 'Limited rights',
    capUsd: 360,
    rights: ['cars', 'skins'],
    topUpAllowed: true,
    regionLocked: false,
    topUpBonus: 0,
    blurb: 'Vehicles and liveries only. Match fees are declined here.',
    from: '#231614',
    to: '#43241C',
    ink: '#FF7A4D',
  },
  {
    id: 'market',
    name: 'Market',
    kind: 'Limited rights',
    capUsd: 240,
    rights: ['gems', 'mints'],
    topUpAllowed: true,
    regionLocked: false,
    topUpBonus: 0,
    blurb: 'Trade gemstones and mint bars, nothing else.',
    from: '#101A2A',
    to: '#1D3352',
    ink: '#7DD3FC',
  },
  {
    id: 'region',
    name: 'Home Region',
    kind: 'Region-locked',
    capUsd: 120,
    rights: null,
    topUpAllowed: true,
    regionLocked: true,
    topUpBonus: 0.03,
    blurb: 'All rights, but only inside its issuing region. +3 % on top-ups.',
    from: '#1B1430',
    to: '#33245C',
    ink: '#C3A6FF',
  },
  {
    id: 'reward',
    name: 'Reward',
    kind: 'No top-up',
    capUsd: null,
    rights: null,
    topUpAllowed: false,
    regionLocked: false,
    topUpBonus: 0,
    blurb: 'Funded by vault transfers of your rewards. No fiat top-ups.',
    from: '#101314',
    to: '#26302F',
    ink: '#9FE7C6',
  },
];

export function getCardDef(id: string): CardDef {
  return CARDS.find((c) => c.id === id) ?? CARDS[0];
}

/* ------------------------------------------------------------------ */
/* Garage — cars priced in different currencies                        */
/* ------------------------------------------------------------------ */

export type CarPrice =
  | { kind: 'pxd'; amount: number }
  | { kind: 'mint'; mint: MintId; amount: number }
  | { kind: 'gem'; gem: GemId; amount: number };

export type CarDef = {
  id: string;
  name: string;
  klass: string;
  tier: 'D' | 'C' | 'B' | 'A' | 'S';
  price: CarPrice;
  stats: { speed: number; grip: number; boost: number };
  body: string; // paint used when owned without a skin
  blurb: string;
};

export const CARS: CarDef[] = [
  { id: 'hopper', name: 'Hopper S', klass: 'City hatch', tier: 'D', price: { kind: 'mint', mint: 'silver', amount: 4 }, stats: { speed: 38, grip: 62, boost: 30 }, body: '#DDE3EA', blurb: 'Featherweight commuter that turns traffic into a playground.' },
  { id: 'bramble', name: 'Bramble Wagon', klass: 'Estate', tier: 'D', price: { kind: 'pxd', amount: 700 }, stats: { speed: 42, grip: 55, boost: 34 }, body: '#7A8B5A', blurb: 'Long-roof hauler. Cheap to run, hard to embarrass.' },
  { id: 'nomad', name: 'Nomad Rally', klass: 'Rally', tier: 'C', price: { kind: 'mint', mint: 'silver', amount: 26 }, stats: { speed: 58, grip: 74, boost: 55 }, body: '#E8E2D2', blurb: 'Gravel-bred all-rounder with a rally-bred attitude.' },
  { id: 'kestrel', name: 'Kestrel GT', klass: 'Coupe', tier: 'B', price: { kind: 'mint', mint: 'gold', amount: 8 }, stats: { speed: 71, grip: 68, boost: 62 }, body: '#2E6BE6', blurb: 'Front-mid engine coupe that rewards a tidy line.' },
  { id: 'viper', name: 'Viper Trail XR', klass: 'Off-road', tier: 'B', price: { kind: 'mint', mint: 'gold', amount: 14 }, stats: { speed: 64, grip: 86, boost: 58 }, body: '#C2410C', blurb: 'Long-travel suspension that eats kerbs for breakfast.' },
  { id: 'marionette', name: 'Marionette EV', klass: 'Sport sedan', tier: 'A', price: { kind: 'pxd', amount: 1400 }, stats: { speed: 76, grip: 79, boost: 88 }, body: '#1F2937', blurb: 'Silent, savage and instantly off the line.' },
  { id: 'cobalt', name: 'Cobalt Interceptor', klass: 'Pursuit', tier: 'A', price: { kind: 'mint', mint: 'gold', amount: 22 }, stats: { speed: 84, grip: 81, boost: 74 }, body: '#0E7490', blurb: 'Fleet-spec brakes and a top end that never lifts.' },
  { id: 'spectre', name: 'Spectre One', klass: 'Hypercar', tier: 'S', price: { kind: 'gem', gem: 'ruby', amount: 35 }, stats: { speed: 97, grip: 90, boost: 95 }, body: '#7F1D1D', blurb: 'Apex machine. Ruby-graded aero, built in a wind tunnel of pure spite.' },
];

export function getCar(id: string): CarDef {
  return CARS.find((c) => c.id === id) ?? CARS[0];
}

/* ------------------------------------------------------------------ */
/* Skins — priced in gemstones (a couple in PXD)                       */
/* ------------------------------------------------------------------ */

export type SkinDef = {
  id: string;
  name: string;
  price: CarPrice;
  paint: string;
  accent: string;
  finish: 'gloss' | 'matte' | 'chrome' | 'pearl';
  blurb: string;
};

export const SKINS: SkinDef[] = [
  { id: 'sunburst', name: 'Sunburst Amber', price: { kind: 'gem', gem: 'amber', amount: 1 }, paint: '#F5A623', accent: '#FFD98A', finish: 'gloss', blurb: 'Molten amber gloss with a gold pinstripe.' },
  { id: 'orchid', name: 'Violet Orchid', price: { kind: 'gem', gem: 'amethyst', amount: 2 }, paint: '#7C3AED', accent: '#D8B4FE', finish: 'pearl', blurb: 'Amethyst pearl that shifts under stadium lights.' },
  { id: 'driftjade', name: 'Jade Drift', price: { kind: 'gem', gem: 'jade', amount: 3 }, paint: '#10B981', accent: '#A7F3D0', finish: 'gloss', blurb: 'Nephrite green with frosted circuit decals.' },
  { id: 'prism', name: 'Prism Opal', price: { kind: 'gem', gem: 'opal', amount: 3 }, paint: '#BAE6FD', accent: '#F0F9FF', finish: 'pearl', blurb: 'Opal interference coat — never the same colour twice.' },
  { id: 'imperial', name: 'Imperial Topaz', price: { kind: 'gem', gem: 'topaz', amount: 4 }, paint: '#FFC53D', accent: '#7C2D12', finish: 'chrome', blurb: 'Topaz chrome with burnt-edge shading.' },
  { id: 'cobaltice', name: 'Cobalt Ice', price: { kind: 'gem', gem: 'sapphire', amount: 4 }, paint: '#1D4ED8', accent: '#BFDBFE', finish: 'matte', blurb: 'Sapphire matte that swallows the light.' },
  { id: 'circuitred', name: 'Circuit Ruby', price: { kind: 'gem', gem: 'ruby', amount: 5 }, paint: '#E11D48', accent: '#FFE4E6', finish: 'gloss', blurb: 'Ruby red with heat-haze flank vents.' },
  { id: 'vaultgreen', name: 'Vault Emerald', price: { kind: 'gem', gem: 'emerald', amount: 6 }, paint: '#047857', accent: '#D1FAE5', finish: 'chrome', blurb: 'Emerald chrome reserved for vault-grade builds.' },
  { id: 'noir', name: 'Obsidian Noir', price: { kind: 'pxd', amount: 600 }, paint: '#0B0B0D', accent: '#3F3F46', finish: 'matte', blurb: 'Light-swallowing matte black with shadow chrome trim.' },
];

export function getSkin(id: string): SkinDef {
  return SKINS.find((s) => s.id === id) ?? SKINS[0];
}

/* ------------------------------------------------------------------ */
/* Matches — entry costs in PXD, prizes paid to the vault              */
/* ------------------------------------------------------------------ */

export type MatchTier = {
  id: string;
  name: string;
  circuit: string;
  entry: number;
  prize: number;
  botSkill: number; // 0..1 difficulty of the simulated field
  drop: { kind: 'gem' | 'mint'; id: string; chance: number } | null;
};

export const MATCH_TIERS: MatchTier[] = [
  { id: 'rookie', name: 'Rookie Run', circuit: 'Harvest Loop', entry: 5, prize: 9, botSkill: 0.25, drop: null },
  { id: 'circuit', name: 'Circuit Sprint', circuit: 'Mill District', entry: 15, prize: 27, botSkill: 0.42, drop: { kind: 'gem', id: 'amber', chance: 0.35 } },
  { id: 'ranked', name: 'Ranked Clash', circuit: 'Cobalt Bridge', entry: 50, prize: 90, botSkill: 0.58, drop: { kind: 'gem', id: 'jade', chance: 0.3 } },
  { id: 'elite', name: 'Elite Gauntlet', circuit: 'Obsidian Pass', entry: 150, prize: 270, botSkill: 0.72, drop: { kind: 'mint', id: 'silver', chance: 0.25 } },
  { id: 'grand', name: 'Grand Prix Final', circuit: 'Cornfield Mile', entry: 500, prize: 950, botSkill: 0.86, drop: { kind: 'mint', id: 'gold', chance: 0.18 } },
];

export function getTier(id: string): MatchTier {
  return MATCH_TIERS.find((t) => t.id === id) ?? MATCH_TIERS[0];
}

/* ------------------------------------------------------------------ */
/* Daily login — 7-day streak, 3 free match tickets every day          */
/* ------------------------------------------------------------------ */

export type DailyReward =
  | { kind: 'pxd'; amount: number }
  | { kind: 'gem'; id: GemId; amount: number }
  | { kind: 'mint'; id: MintId; amount: number }
  | { kind: 'tickets'; amount: number };

export const DAILY_STREAK: DailyReward[] = [
  { kind: 'pxd', amount: 30 },
  { kind: 'pxd', amount: 50 },
  { kind: 'gem', id: 'amber', amount: 2 },
  { kind: 'pxd', amount: 80 },
  { kind: 'mint', id: 'silver', amount: 1 },
  { kind: 'pxd', amount: 120 },
  { kind: 'gem', id: 'jade', amount: 3 },
];

export const FREE_TICKETS_PER_DAY = 3;

/** New players start with this much so the wallet is alive on first open. */
export const STARTER = {
  pxd: 1250,
  gems: { amber: 6, jade: 3, amethyst: 2, opal: 1 } as Record<string, number>,
  mints: { bronze: 4, silver: 2, gold: 1 } as Record<string, number>,
  cards: { everyday: 420, starter: 60, reward: 0 } as Record<string, number>,
};
