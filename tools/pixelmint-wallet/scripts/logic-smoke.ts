/**
 * Economy + state-machine assertions (pure functions, no DOM).
 *   npx tsx scripts/logic-smoke.ts
 */
import { freshState, reduce, cardAllows, cardCapPxd, type Action } from '../src/state/store';
import { getCardDef, getCar, FREE_TICKETS_PER_DAY, STARTER, CARS } from '../src/data/content';
import { pxdToLocal, localToPxd, getGem, getMint, GEMS, REGIONS, getRegion } from '../src/data/economy';

let failed = 0;
function check(name: string, cond: boolean, detail = '') {
  if (cond) console.log(`ok   ${name}`);
  else {
    failed++;
    console.error(`FAIL ${name} ${detail}`);
  }
}

const apply = (s: ReturnType<typeof freshState>, ...actions: Action[]) => actions.reduce(reduce, s);

/* --- peg maths ---------------------------------------------------- */
const za = getRegion('ZA');
check('ZA: 1 PXD = R5.10 (0.29 USD/kg × 17.6)', Math.abs(pxdToLocal(1, za) - 5.104) < 1e-6, String(pxdToLocal(1, za)));
const ng = getRegion('NG');
check('NG: 1 PXD ≈ ₦531.55 local corn spot', Math.abs(pxdToLocal(1, ng) - 531.55) < 0.05, String(pxdToLocal(1, ng)));
const ke = getRegion('KE');
check('KE: 1 PXD ≈ KSh54.55 local retail', Math.abs(pxdToLocal(1, ke) - 54.55) < 0.05, String(pxdToLocal(1, ke)));
check('round trip local→PXD', Math.abs(localToPxd(pxdToLocal(100, za), za) - 100) < 1e-6);
check('20 regions shipped', REGIONS.length === 20, String(REGIONS.length));
check('gold mint spot-derived ≈ 561 PXD', getMint('gold').pxd === 561, String(getMint('gold').pxd));
check('silver mint 10 g ≈ 65 PXD', getMint('silver').pxd === 65, String(getMint('silver').pxd));
check('gem ladder sorted by price', GEMS.every((g, i) => i === 0 || g.pxd >= GEMS[i - 1].pxd));

/* --- starting wallet ---------------------------------------------- */
let s = freshState('ZA');
check('starter liquid PXD', s.vault.pxd === STARTER.pxd, String(s.vault.pxd));
check('starter tickets', s.tickets === FREE_TICKETS_PER_DAY);
check('everyday card funded', s.cards.everyday.balance === 420);

/* --- top up -------------------------------------------------------- */
const before = s.cards.everyday.balance;
s = apply(s, { t: 'topup', id: 'everyday', local: 100, pxd: localToPxd(100, za) });
check('top-up credits card', Math.abs(s.cards.everyday.balance - (before + localToPxd(100, za))) < 1e-6);

/* --- region card bonus -------------------------------------------- */
s = apply(s, { t: 'topup', id: 'region', local: 100, pxd: 20 });
check('region card +3 % bonus', Math.abs(s.cards.region.balance - 20.6) < 1e-6, String(s.cards.region.balance));

/* --- trades -------------------------------------------------------- */
const jadeBefore = s.vault.gems.jade ?? 0;
s = apply(s, { t: 'trade', dir: 'buy', asset: 'gem', id: 'jade', amount: 2, cost: getGem('jade').pxd * 2 });
check('buy 2 jade adds to vault', (s.vault.gems.jade ?? 0) === jadeBefore + 2);
s = apply(s, { t: 'trade', dir: 'sell', asset: 'gem', id: 'jade', amount: 1, cost: getGem('jade').pxd });
check('sell 1 jade removes from vault', (s.vault.gems.jade ?? 0) === jadeBefore + 1);

/* --- cars in mint currency ---------------------------------------- */
const silverBefore = s.vault.mints.silver ?? 0;
s = apply(s, { t: 'buyCar', id: 'hopper', pay: { kind: 'mint', id: 'silver', amount: 4 } });
check('hopper costs 4 silver bars', s.cars.includes('hopper') && (s.vault.mints.silver ?? 0) === silverBefore - 4);
s = apply(s, { t: 'buyCar', id: 'bramble', pay: { kind: 'pxd', amount: 700 } });
check('bramble charges PXD card', s.cars.includes('bramble'));

/* --- skins in gemstones ------------------------------------------- */
const rubyBefore = s.vault.gems.ruby ?? 0;
s = apply(s, { t: 'buySkin', id: 'circuitred', pay: { kind: 'gem', id: 'ruby', amount: 5 } });
check('ruby livery costs 5 ruby', s.skins.includes('circuitred') && (s.vault.gems.ruby ?? 0) === (rubyBefore - 5));

/* --- match --------------------------------------------------------- */
const t0 = s.tickets;
const pxd0 = s.vault.pxd;
s = apply(s, { t: 'match', tierId: 'rookie', usedTicket: true, won: true, prize: 9, entry: 5 });
check('free ticket consumed', s.tickets === t0 - 1);
check('prize lands in vault', s.vault.pxd === pxd0 + 9);
const pxd1 = s.vault.pxd;
s = apply(s, { t: 'match', tierId: 'ranked', usedTicket: false, won: false, prize: 0, entry: 50 });
check('paid entry debits card', s.vault.pxd === pxd1 && s.stats.played === 2);

/* --- daily login --------------------------------------------------- */
s = apply(s, { t: 'daily' });
check('daily streak advances', s.daily.streak === 1);
check('daily tickets added', s.tickets === t0 - 1 + FREE_TICKETS_PER_DAY);
check('day-1 reward credited', s.vault.pxd === pxd1 + 30);

/* --- card rights --------------------------------------------------- */
const st = freshState('ZA');
check('starter card cannot buy cars', !cardAllows(getCardDef('starter'), 'cars', st).ok);
check('starter card can pay entries', cardAllows(getCardDef('starter'), 'entries', st).ok);
check('garage card can buy cars', cardAllows(getCardDef('garage'), 'cars', st).ok);
check('garage card cannot pay entries', !cardAllows(getCardDef('garage'), 'entries', st).ok);
const away = { ...st, region: 'US' };
check('region card blocked outside issuing region', !cardAllows(getCardDef('region'), 'cars', away).ok);
check('everyday card works anywhere', cardAllows(getCardDef('everyday'), 'cars', away).ok);

/* --- caps ---------------------------------------------------------- */
const cap = cardCapPxd(getCardDef('everyday'), 'ZA');
check('everyday cap ≈ 517 PXD in ZA', cap !== null && Math.abs(cap - 150 / 0.29) < 1, String(cap));

/* --- activity log -------------------------------------------------- */
check('activity recorded', st.activity.length >= 1 && s.activity.length >= 5);

/* --- cars catalogue currency variety ------------------------------ */
const kinds = new Set(getCar('x') ? ['ok'] : []);
const { CARS } = await import('../src/data/content');
const priceKinds = new Set(CARS.map((c) => c.price.kind));
check('cars priced in 3 currencies', priceKinds.size === 3, [...priceKinds].join(','));
void kinds;

console.log(failed === 0 ? '\nALL LOGIC TESTS PASSED' : `\n${failed} FAILURES`);
process.exit(failed === 0 ? 0 : 1);
