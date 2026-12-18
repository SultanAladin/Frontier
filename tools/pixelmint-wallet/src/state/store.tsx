import React, { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef, useState } from 'react';
import {
  DEFAULT_REGION,
  REGIONS,
  getGem,
  getMint,
  getRegion,
  localToPxd,
  pxdToLocal,
  usdToLocal,
  type GemId,
  type MintId,
  type Region,
  type SpendCategory,
} from '../data/economy';
import {
  CARDS,
  CARS,
  DAILY_STREAK,
  FREE_TICKETS_PER_DAY,
  MATCH_TIERS,
  PLANS,
  SKINS,
  STARTER,
  getCardDef,
  getCar,
  getPlan,
  getSkin,
  getTier,
  type CardId,
  type CarPrice,
  type PlanId,
} from '../data/content';

/* ------------------------------------------------------------------ */
/* State                                                               */
/* ------------------------------------------------------------------ */

export type ActivityTone = 'pos' | 'neg' | 'flat';

export type Activity = {
  id: string;
  title: string;
  detail: string;
  /** PXD delta shown on the right (can be 0 for non-PXD events) */
  delta: number;
  tone: ActivityTone;
  at: number;
  tag: string;
};

export type CardState = {
  id: CardId;
  balance: number; // PXD
  spent: number; // PXD this month
  month: string; // YYYY-MM of `spent`
  issuedIn: string; // region code
};

export type Vault = {
  pxd: number;
  gems: Record<string, number>;
  mints: Record<string, number>;
};

export type WalletState = {
  v: 1;
  region: string;
  vault: Vault;
  cards: Record<string, CardState>;
  activeCard: CardId;
  plan: PlanId | null;
  planRenews: number | null;
  cars: string[];
  skins: string[];
  activeCar: string;
  activeSkin: string | null;
  tickets: number;
  daily: { streak: number; lastClaim: string | null };
  stats: { played: number; won: number; earned: number };
  activity: Activity[];
};

const STORE_KEY = 'pixelmint.wallet.v1';

function todayKey(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function monthKey(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

function initialCards(region: string): Record<string, CardState> {
  const out: Record<string, CardState> = {};
  for (const def of CARDS) {
    const startBalance = STARTER.cards[def.id] ?? 0;
    out[def.id] = {
      id: def.id,
      balance: startBalance,
      spent: 0,
      month: monthKey(),
      issuedIn: region,
    };
  }
  return out;
}

export function freshState(region = DEFAULT_REGION): WalletState {
  return {
    v: 1,
    region,
    vault: { pxd: STARTER.pxd, gems: { ...STARTER.gems }, mints: { ...STARTER.mints } },
    cards: initialCards(region),
    activeCard: 'everyday',
    plan: null,
    planRenews: null,
    cars: [],
    skins: [],
    activeCar: 'hopper',
    activeSkin: null,
    tickets: FREE_TICKETS_PER_DAY,
    daily: { streak: 0, lastClaim: null },
    stats: { played: 0, won: 0, earned: 0 },
    activity: [
      {
        id: 'welcome',
        title: 'Vault opened',
        detail: 'Starter balance credited',
        delta: STARTER.pxd,
        tone: 'pos',
        at: Date.now() - 1000 * 60 * 60 * 5,
        tag: 'welcome',
      },
    ],
  };
}

/* ------------------------------------------------------------------ */
/* Actions                                                             */
/* ------------------------------------------------------------------ */

export type PaySpec =
  | { kind: 'pxd'; amount: number }
  | { kind: 'mint'; id: MintId; amount: number }
  | { kind: 'gem'; id: GemId; amount: number };

export type Action =
  | { t: 'region'; code: string }
  | { t: 'card'; id: CardId }
  | { t: 'topup'; id: CardId; local: number; pxd: number }
  | { t: 'transfer'; amount: number }
  | { t: 'trade'; dir: 'buy' | 'sell'; asset: 'gem' | 'mint'; id: string; amount: number; cost: number }
  | { t: 'plan'; id: PlanId | null }
  | { t: 'charge'; id: CardId; pxd: number; title: string; detail: string }
  | { t: 'buyCar'; id: string; pay: PaySpec }
  | { t: 'buySkin'; id: string; pay: PaySpec }
  | { t: 'equipCar'; id: string }
  | { t: 'equipSkin'; id: string | null }
  | { t: 'match'; tierId: string; usedTicket: boolean; won: boolean; prize: number; entry: number; drop?: { asset: 'gem' | 'mint'; id: string; amount: number } }
  | { t: 'daily' }
  | { t: 'grant'; pxd?: number; gems?: Record<string, number>; mints?: Record<string, number>; tickets?: number; tag: string; title: string; detail: string }
  | { t: 'push'; activity: Activity }
  | { t: 'reset' };

function touchMonth(card: CardState): CardState {
  return card.month === monthKey() ? card : { ...card, spent: 0, month: monthKey() };
}

function debitCard(card: CardState, amount: number): CardState {
  const c = touchMonth(card);
  return { ...c, balance: c.balance - amount, spent: c.spent + amount };
}

function applyPay(vault: Vault, pay: PaySpec, sign: 1 | -1): Vault {
  if (pay.kind === 'pxd') return { ...vault, pxd: vault.pxd + sign * pay.amount };
  if (pay.kind === 'mint') return { ...vault, mints: { ...vault.mints, [pay.id]: (vault.mints[pay.id] ?? 0) + sign * pay.amount } };
  return { ...vault, gems: { ...vault.gems, [pay.id]: (vault.gems[pay.id] ?? 0) + sign * pay.amount } };
}

function payLabel(pay: PaySpec): string {
  if (pay.kind === 'pxd') return `${pay.amount} PXD · card`;
  if (pay.kind === 'mint') return `${getMint(pay.id).name} ×${pay.amount} · vault`;
  return `${getGem(pay.id).name} ×${pay.amount} · vault`;
}

/** Convert a catalogue price into the payment actually taken. */
function toPay(price: CarPrice, multiplier: number): PaySpec {
  if (price.kind === 'pxd') return { kind: 'pxd', amount: Math.max(1, Math.round(price.amount * multiplier)) };
  if (price.kind === 'mint') return { kind: 'mint', id: price.mint, amount: price.amount };
  return { kind: 'gem', id: price.gem, amount: price.amount };
}

function push(state: WalletState, activity: Omit<Activity, 'id' | 'at'>): Activity[] {
  const entry: Activity = { ...activity, id: Math.random().toString(36).slice(2), at: Date.now() };
  return [entry, ...state.activity].slice(0, 40);
}

export function reduce(state: WalletState, a: Action): WalletState {
  switch (a.t) {
    case 'region':
      return { ...state, region: a.code };
    case 'card':
      return { ...state, activeCard: a.id };
    case 'topup': {
      const c = touchMonth(state.cards[a.id]);
      const def = getCardDef(a.id);
      const credited = a.pxd * (1 + def.topUpBonus);
      return {
        ...state,
        cards: { ...state.cards, [a.id]: { ...c, balance: c.balance + credited } },
        activity: push(state, {
          title: `Topped up ${def.name}`,
          detail: `+${credited.toFixed(2)} PXD to card`,
          delta: credited,
          tone: 'pos',
          tag: 'topup',
        }),
      };
    }
    case 'transfer': {
      const c = touchMonth(state.cards[state.activeCard]);
      return {
        ...state,
        vault: { ...state.vault, pxd: state.vault.pxd - a.amount },
        cards: { ...state.cards, [state.activeCard]: { ...c, balance: c.balance + a.amount } },
        activity: push(state, {
          title: `Moved to ${getCardDef(state.activeCard).name}`,
          detail: 'Vault → card',
          delta: a.amount,
          tone: 'flat',
          tag: 'move',
        }),
      };
    }
    case 'trade': {
      const c = touchMonth(state.cards[state.activeCard]);
      const label = a.asset === 'gem' ? getGem(a.id).name : getMint(a.id).name;
      if (a.dir === 'buy') {
        const bag = a.asset === 'gem' ? state.vault.gems : state.vault.mints;
        const nextBag = { ...bag, [a.id]: (bag[a.id] ?? 0) + a.amount };
        return {
          ...state,
          cards: { ...state.cards, [state.activeCard]: debitCard(c, a.cost) },
          vault: { ...state.vault, ...(a.asset === 'gem' ? { gems: nextBag } : { mints: nextBag }) },
          activity: push(state, {
            title: `Bought ${label} ×${a.amount}`,
            detail: `from ${getCardDef(state.activeCard).name}`,
            delta: -a.cost,
            tone: 'neg',
            tag: a.asset,
          }),
        };
      }
      const bag = a.asset === 'gem' ? state.vault.gems : state.vault.mints;
      const nextBag = { ...bag, [a.id]: Math.max(0, (bag[a.id] ?? 0) - a.amount) };
      return {
        ...state,
        cards: { ...state.cards, [state.activeCard]: { ...c, balance: c.balance + a.cost } },
        vault: { ...state.vault, ...(a.asset === 'gem' ? { gems: nextBag } : { mints: nextBag }) },
        activity: push(state, {
          title: `Sold ${label} ×${a.amount}`,
          detail: `to ${getCardDef(state.activeCard).name}`,
          delta: a.cost,
          tone: 'pos',
          tag: a.asset,
        }),
      };
    }
    case 'plan': {
      const plan = getPlan(a.id);
      return {
        ...state,
        plan: a.id,
        planRenews: a.id ? Date.now() + 1000 * 60 * 60 * 24 * 30 : null,
        activity: push(state, {
          title: plan ? `${plan.name} plan active` : 'Subscription cancelled',
          detail: plan ? `${usdToLocal(plan.usdPerMonth, getRegion(state.region)).toFixed(2)} ${getRegion(state.region).currency}/month` : 'Perks end at cycle close',
          delta: 0,
          tone: plan ? 'pos' : 'neg',
          tag: 'plan',
        }),
      };
    }
    case 'charge': {
      const c = touchMonth(state.cards[a.id]);
      return {
        ...state,
        cards: { ...state.cards, [a.id]: { ...c, balance: c.balance - a.pxd } },
        activity: push(state, { title: a.title, detail: a.detail, delta: -a.pxd, tone: 'neg', tag: 'charge' }),
      };
    }
    case 'buyCar': {
      const car = getCar(a.id);
      const vault = applyPay(state.vault, a.pay, -1);
      const card = a.pay.kind === 'pxd' ? debitCard(state.cards[state.activeCard], a.pay.amount) : state.cards[state.activeCard];
      return {
        ...state,
        vault,
        cards: { ...state.cards, [state.activeCard]: card },
        cars: [...state.cars, a.id],
        activeCar: a.id,
        activity: push(state, {
          title: `${car.name} acquired`,
          detail: payLabel(a.pay),
          delta: a.pay.kind === 'pxd' ? -a.pay.amount : 0,
          tone: a.pay.kind === 'pxd' ? 'neg' : 'flat',
          tag: 'car',
        }),
      };
    }
    case 'buySkin': {
      const skin = getSkin(a.id);
      const vault = applyPay(state.vault, a.pay, -1);
      const card = a.pay.kind === 'pxd' ? debitCard(state.cards[state.activeCard], a.pay.amount) : state.cards[state.activeCard];
      return {
        ...state,
        vault,
        cards: { ...state.cards, [state.activeCard]: card },
        skins: [...state.skins, a.id],
        activeSkin: a.id,
        activity: push(state, {
          title: `${skin.name} livery`,
          detail: payLabel(a.pay),
          delta: a.pay.kind === 'pxd' ? -a.pay.amount : 0,
          tone: a.pay.kind === 'pxd' ? 'neg' : 'flat',
          tag: 'skin',
        }),
      };
    }
    case 'equipCar':
      return { ...state, activeCar: a.id };
    case 'equipSkin':
      return { ...state, activeSkin: a.id };
    case 'match': {
      const tier = getTier(a.tierId);
      const card = a.usedTicket ? touchMonth(state.cards[state.activeCard]) : debitCard(state.cards[state.activeCard], a.entry);
      const gems = { ...state.vault.gems };
      const mints = { ...state.vault.mints };
      if (a.drop) {
        if (a.drop.asset === 'gem') gems[a.drop.id] = (gems[a.drop.id] ?? 0) + a.drop.amount;
        else mints[a.drop.id] = (mints[a.drop.id] ?? 0) + a.drop.amount;
      }
      return {
        ...state,
        cards: { ...state.cards, [state.activeCard]: card },
        vault: { ...state.vault, pxd: state.vault.pxd + (a.won ? a.prize : 0), gems, mints },
        tickets: a.usedTicket ? Math.max(0, state.tickets - 1) : state.tickets,
        stats: {
          played: state.stats.played + 1,
          won: state.stats.won + (a.won ? 1 : 0),
          earned: state.stats.earned + (a.won ? a.prize : 0),
        },
        activity: push(state, {
          title: a.won ? `${tier.name} — victory` : `${tier.name} — finished`,
          detail: a.usedTicket ? 'Free ticket used' : `Entry ${a.entry} PXD`,
          delta: a.won ? a.prize : a.usedTicket ? 0 : -a.entry,
          tone: a.won ? 'pos' : 'neg',
          tag: 'match',
        }),
      };
    }
    case 'daily': {
      const reward = DAILY_STREAK[state.daily.streak % DAILY_STREAK.length];
      const nextStreak = state.daily.streak + 1;
      const plan = getPlan(state.plan);
      const bonus = plan ? Math.round((reward.kind === 'pxd' ? reward.amount : 0) * 0.05) : 0;
      const gems = { ...state.vault.gems };
      const mints = { ...state.vault.mints };
      let pxdGain = 0;
      let detail = '';
      if (reward.kind === 'pxd') {
        pxdGain = reward.amount + bonus;
        detail = `+${pxdGain} PXD${bonus ? ` (+${bonus} plan bonus)` : ''}`;
      } else if (reward.kind === 'gem') {
        gems[reward.id] = (gems[reward.id] ?? 0) + reward.amount;
        detail = `${getGem(reward.id).name} ×${reward.amount}`;
      } else if (reward.kind === 'mint') {
        mints[reward.id] = (mints[reward.id] ?? 0) + reward.amount;
        detail = `${getMint(reward.id).name} ×${reward.amount}`;
      }
      const ticketGain = FREE_TICKETS_PER_DAY;
      return {
        ...state,
        vault: { ...state.vault, pxd: state.vault.pxd + pxdGain, gems, mints },
        tickets: state.tickets + ticketGain,
        daily: { streak: nextStreak, lastClaim: todayKey() },
        stats: { ...state.stats, earned: state.stats.earned + pxdGain },
        activity: push(state, {
          title: `Daily login · day ${(state.daily.streak % 7) + 1}`,
          detail: `${detail} · +${ticketGain} tickets`,
          delta: pxdGain,
          tone: pxdGain > 0 ? 'pos' : 'flat',
          tag: 'daily',
        }),
      };
    }
    case 'grant': {
      const gems = { ...state.vault.gems };
      const mints = { ...state.vault.mints };
      for (const [k, v] of Object.entries(a.gems ?? {})) gems[k] = (gems[k] ?? 0) + v;
      for (const [k, v] of Object.entries(a.mints ?? {})) mints[k] = (mints[k] ?? 0) + v;
      return {
        ...state,
        vault: { ...state.vault, pxd: state.vault.pxd + (a.pxd ?? 0), gems, mints },
        tickets: state.tickets + (a.tickets ?? 0),
        planRenews: state.plan ? state.planRenews : state.planRenews,
        activity: push(state, {
          title: a.title,
          detail: a.detail,
          delta: a.pxd ?? 0,
          tone: (a.pxd ?? 0) > 0 ? 'pos' : 'flat',
          tag: a.tag,
        }),
      };
    }
    case 'push':
      return { ...state, activity: [a.activity, ...state.activity].slice(0, 40) };
    case 'reset':
      return freshState(state.region);
    default:
      return state;
  }
}

function loadState(): WalletState {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return freshState();
    const parsed = JSON.parse(raw) as WalletState;
    if (parsed.v !== 1) return freshState();
    // merge with fresh defaults so new fields survive upgrades
    const base = freshState(parsed.region ?? DEFAULT_REGION);
    const merged: WalletState = { ...base, ...parsed };
    merged.cards = { ...base.cards, ...parsed.cards };
    merged.vault = { ...base.vault, ...parsed.vault };
    if (parsed.daily?.lastClaim === todayKey()) {
      // already claimed today — keep
    }
    return merged;
  } catch {
    return freshState();
  }
}

/* ------------------------------------------------------------------ */
/* Card rules                                                          */
/* ------------------------------------------------------------------ */

/** Cap of the card expressed in PXD, evaluated in its issuing region. */
export function cardCapPxd(def: ReturnType<typeof getCardDef>, issuedIn: string): number | null {
  if (def.capUsd == null) return null;
  const region = getRegion(issuedIn);
  return (def.capUsd * region.fx) / pxdToLocal(1, region);
}

export function cardAllows(def: ReturnType<typeof getCardDef>, category: SpendCategory, state: WalletState): { ok: boolean; reason: string } {
  if (def.regionLocked && state.cards[def.id].issuedIn !== state.region) {
    return { ok: false, reason: `${def.name} is locked to ${getRegion(state.cards[def.id].issuedIn).country}` };
  }
  if (def.rights && !def.rights.includes(category)) {
    return { ok: false, reason: `${def.name} card can't buy ${category === 'plans' ? 'subscriptions' : category}` };
  }
  return { ok: true, reason: '' };
}

/* ------------------------------------------------------------------ */
/* Context                                                             */
/* ------------------------------------------------------------------ */

export type Toast = {
  id: string;
  tone: 'ok' | 'warn' | 'bad' | 'info';
  title: string;
  detail?: string;
};

type Api = {
  state: WalletState;
  region: Region;
  toasts: Toast[];
  toast: (t: Omit<Toast, 'id'>) => void;
  dismiss: (id: string) => void;
  setRegion: (code: string) => void;
  selectCard: (id: CardId) => void;
  topUp: (id: CardId, localAmount: number) => boolean;
  transfer: (amount: number) => boolean;
  trade: (dir: 'buy' | 'sell', asset: 'gem' | 'mint', id: string, amount: number) => boolean;
  subscribe: (id: PlanId) => boolean;
  cancelPlan: () => void;
  buyCar: (id: string) => boolean;
  buySkin: (id: string) => boolean;
  equipCar: (id: string) => void;
  equipSkin: (id: string | null) => void;
  playMatch: (tierId: string, useTicket: boolean) => { won: boolean; prize: number; drop?: { asset: 'gem' | 'mint'; id: string; amount: number } } | null;
  claimDaily: () => boolean;
  reset: () => void;
  canAffordCard: (category: SpendCategory, costPxd: number) => { ok: boolean; reason: string };
};

const Ctx = createContext<Api | null>(null);

export function WalletProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reduce, undefined, loadState);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(state));
    } catch {
      /* storage unavailable — session-only wallet */
    }
  }, [state]);

  // monthly stipend + subscription renewal
  useEffect(() => {
    if (state.plan && state.planRenews && Date.now() >= state.planRenews) {
      const plan = getPlan(state.plan)!;
      const parts = plan.monthlyStipend.split('×');
      const amount = parts[1] ? parseInt(parts[1], 10) : 0;
      const label = (parts[0] ?? '').trim();
      const mints: Record<string, number> = {};
      const gems: Record<string, number> = {};
      if (label.includes('Gold')) mints.gold = amount;
      if (label.includes('Silver')) mints.silver = amount;
      if (label.includes('Amber')) gems.amber = amount;
      if (label.includes('Diamond')) gems.diamond = amount;
      dispatch({
        t: 'grant',
        pxd: 0,
        gems,
        mints,
        tag: 'plan',
        title: `${plan.name} monthly stipend`,
        detail: plan.monthlyStipend,
      });
      dispatch({ t: 'grant', tag: 'plan', title: 'Subscription renewed', detail: `${plan.name} · next cycle started`, pxd: 0 });
      // push renewal date forward
      dispatch({ t: 'plan', id: state.plan });
    }
  }, [state.plan, state.planRenews]);

  const toast = useCallback((t: Omit<Toast, 'id'>) => {
    const id = Math.random().toString(36).slice(2);
    setToasts((prev) => [...prev.slice(-3), { ...t, id }]);
    const handle = window.setTimeout(() => setToasts((prev) => prev.filter((x) => x.id !== id)), 4200);
    timers.current.push(handle);
  }, []);

  const dismiss = useCallback((id: string) => setToasts((prev) => prev.filter((x) => x.id !== id)), []);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const region = getRegion(state.region);

  const canAffordCard = useCallback(
    (category: SpendCategory, costPxd: number): { ok: boolean; reason: string } => {
      const def = getCardDef(state.activeCard);
      const card = state.cards[state.activeCard];
      const rights = cardAllows(def, category, state);
      if (!rights.ok) return rights;
      if (card.balance < costPxd) {
        return { ok: false, reason: `${def.name} balance is short by ${(costPxd - card.balance).toFixed(2)} PXD` };
      }
      const cap = cardCapPxd(def, card.issuedIn);
      if (cap != null && card.spent + costPxd > cap) {
        return { ok: false, reason: `${def.name} monthly cap reached` };
      }
      return { ok: true, reason: '' };
    },
    [state],
  );

  const api = useMemo<Api>(() => {
    const fail = (reason: string) => {
      toast({ tone: 'bad', title: 'Declined', detail: reason });
      return false;
    };

    return {
      state,
      region,
      toasts,
      toast,
      dismiss,
      canAffordCard,
      setRegion: (code) => dispatch({ t: 'region', code }),
      selectCard: (id) => dispatch({ t: 'card', id }),
      topUp: (id, localAmount) => {
        const def = getCardDef(id);
        if (!def.topUpAllowed) return fail(`${def.name} does not accept top-ups`);
        const card = state.cards[id];
        if (def.regionLocked && card.issuedIn !== state.region) {
          return fail(`${def.name} only tops up inside ${getRegion(card.issuedIn).country}`);
        }
        if (localAmount <= 0) return fail('Enter an amount');
        const pxd = localToPxd(localAmount, region);
        dispatch({ t: 'topup', id, local: localAmount, pxd });
        toast({
          tone: 'ok',
          title: `Topped up ${def.name}`,
          detail: `${pxd.toFixed(2)} PXD added${def.topUpBonus ? ` · +${Math.round(def.topUpBonus * 100)} % bonus` : ''}`,
        });
        return true;
      },
      transfer: (amount) => {
        if (amount <= 0) return fail('Enter an amount');
        if (amount > state.vault.pxd) return fail('Not enough Pixel Coin in the vault');
        dispatch({ t: 'transfer', amount });
        toast({ tone: 'ok', title: 'Funds moved', detail: `${amount.toFixed(2)} PXD → ${getCardDef(state.activeCard).name}` });
        return true;
      },
      trade: (dir, asset, id, amount) => {
        if (amount <= 0) return fail('Enter an amount');
        const unit = asset === 'gem' ? getGem(id).pxd : getMint(id).pxd;
        const cost = unit * amount;
        const name = asset === 'gem' ? getGem(id).name : getMint(id).name;
        if (dir === 'buy') {
          const check = canAffordCard(asset === 'gem' ? 'gems' : 'mints', cost);
          if (!check.ok) return fail(check.reason);
        } else {
          const held = asset === 'gem' ? state.vault.gems[id] ?? 0 : state.vault.mints[id] ?? 0;
          if (held < amount) return fail(`Not enough ${name} in the vault`);
        }
        dispatch({ t: 'trade', dir, asset, id, amount, cost });
        toast({
          tone: 'ok',
          title: dir === 'buy' ? `Bought ${name}` : `Sold ${name}`,
          detail: `${amount} × ${unit} PXD = ${cost} PXD`,
        });
        return true;
      },
      subscribe: (id) => {
        const plan = PLANS.find((p) => p.id === id)!;
        const def = getCardDef(state.activeCard);
        const priceLocal = usdToLocal(plan.usdPerMonth, region);
        const pricePxd = localToPxd(priceLocal, region);
        const afford = canAffordCard('plans', pricePxd);
        if (!afford.ok) return fail(afford.reason);
        dispatch({ t: 'plan', id });
        dispatch({ t: 'charge', id: state.activeCard, pxd: pricePxd, title: `${plan.name} plan`, detail: `First month · ${priceLocal.toFixed(2)} ${region.currency}` });
        toast({ tone: 'ok', title: `${plan.name} activated`, detail: `${priceLocal.toFixed(2)} ${region.currency}/month on ${def.name}` });
        return true;
      },
      cancelPlan: () => {
        dispatch({ t: 'plan', id: null });
        toast({ tone: 'warn', title: 'Subscription cancelled', detail: 'Perks stay live until the cycle ends' });
      },
      buyCar: (id) => {
        const car = getCar(id);
        if (state.cars.includes(id)) return fail('Already in your garage');
        const pay = toPay(car.price, state.plan === 'obsidian' ? 0.9 : 1);
        const rights = canAffordCard('cars', 0);
        if (!rights.ok) return fail(rights.reason);
        if (pay.kind === 'pxd') {
          const check = canAffordCard('cars', pay.amount);
          if (!check.ok) return fail(check.reason);
        } else {
          const held = pay.kind === 'mint' ? state.vault.mints[pay.id] ?? 0 : state.vault.gems[pay.id] ?? 0;
          const label = pay.kind === 'mint' ? getMint(pay.id).name : getGem(pay.id).name;
          if (held < pay.amount) return fail(`Vault holds ${held} ${label} — need ${pay.amount}`);
        }
        dispatch({ t: 'buyCar', id, pay });
        toast({ tone: 'ok', title: `${car.name} purchased`, detail: payLabel(pay) });
        return true;
      },
      buySkin: (id) => {
        const skin = getSkin(id);
        if (state.skins.includes(id)) return fail('Already owned');
        const pay = toPay(skin.price, state.plan === 'obsidian' ? 0.9 : 1);
        const rights = canAffordCard('skins', 0);
        if (!rights.ok) return fail(rights.reason);
        if (pay.kind === 'pxd') {
          const check = canAffordCard('skins', pay.amount);
          if (!check.ok) return fail(check.reason);
        } else {
          const held = pay.kind === 'mint' ? state.vault.mints[pay.id] ?? 0 : state.vault.gems[pay.id] ?? 0;
          const label = pay.kind === 'mint' ? getMint(pay.id).name : getGem(pay.id).name;
          if (held < pay.amount) return fail(`Vault holds ${held} ${label} — need ${pay.amount}`);
        }
        dispatch({ t: 'buySkin', id, pay });
        toast({ tone: 'ok', title: `${skin.name} unlocked`, detail: payLabel(pay) });
        return true;
      },
      equipCar: (id) => dispatch({ t: 'equipCar', id }),
      equipSkin: (id) => dispatch({ t: 'equipSkin', id }),
      playMatch: (tierId, useTicket) => {
        const tier = getTier(tierId);
        const plan = getPlan(state.plan);
        const discount = plan?.entryDiscount ?? 0;
        const entry = Math.round(tier.entry * (1 - discount));
        if (useTicket) {
          if (state.tickets <= 0) {
            toast({ tone: 'bad', title: 'No free tickets', detail: 'Claim daily login or pay the entry fee' });
            return null;
          }
        } else {
          const check = canAffordCard('entries', entry);
          if (!check.ok) {
            toast({ tone: 'bad', title: 'Declined', detail: check.reason });
            return null;
          }
        }
        // simulated result weighted by tier difficulty
        const skill = tier.botSkill;
        const roll = Math.random();
        const won = roll > skill * 0.55;
        let drop: { asset: 'gem' | 'mint'; id: string; amount: number } | undefined;
        if (won && tier.drop && Math.random() < tier.drop.chance) {
          drop = { asset: tier.drop.kind, id: tier.drop.id, amount: 1 };
        }
        dispatch({ t: 'match', tierId, usedTicket: useTicket, won, prize: won ? tier.prize : 0, entry, drop });
        toast({
          tone: won ? 'ok' : 'warn',
          title: won ? `Victory · +${tier.prize} PXD` : 'Podium missed',
          detail: drop ? `Drop: ${drop.asset === 'gem' ? getGem(drop.id).name : getMint(drop.id).name} ×1` : useTicket ? 'Free ticket used' : `Entry −${entry} PXD`,
        });
        return { won, prize: won ? tier.prize : 0, drop };
      },
      claimDaily: () => {
        if (state.daily.lastClaim === todayKey()) {
          return fail('Already claimed today — come back tomorrow');
        }
        dispatch({ t: 'daily' });
        const reward = DAILY_STREAK[state.daily.streak % DAILY_STREAK.length];
        toast({ tone: 'ok', title: 'Daily login claimed', detail: `Day ${(state.daily.streak % 7) + 1} · +${FREE_TICKETS_PER_DAY} free matches` });
        void reward;
        return true;
      },
      reset: () => {
        dispatch({ t: 'reset' });
        toast({ tone: 'info', title: 'Wallet reset', detail: 'Fresh vault, cards and garage' });
      },
    };
  }, [state, region, toasts, toast, dismiss, canAffordCard]);

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}

export function useWallet(): Api {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useWallet outside provider');
  return ctx;
}

/** Localised money string for the active region. */
export function money(amount: number, region: Region, opts: { decimals?: number } = {}): string {
  const decimals = opts.decimals ?? (Math.abs(amount) >= 100 ? 0 : 2);
  try {
    return new Intl.NumberFormat(region.locale, {
      style: 'currency',
      currency: region.currency,
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }).format(amount);
  } catch {
    return `${region.symbol} ${amount.toFixed(decimals)}`;
  }
}

export function pxd(amount: number): string {
  const decimals = Math.abs(amount) >= 100 || Number.isInteger(amount) ? 0 : 2;
  return `${new Intl.NumberFormat('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(amount)} PXD`;
}

export function regionsSorted(): Region[] {
  return [...REGIONS].sort((a, b) => a.country.localeCompare(b.country));
}
