import React, { useMemo, useState } from 'react';
import { AmountInput, Badge, Btn, Meter, Sheet, Segmented } from './ui';
import { Icon } from './icons';
import { money, pxd, regionsSorted, useWallet } from '../state/store';
import { getGem, getMint, localToPxd, pxdToLocal, REGIONS } from '../data/economy';
import { getCar, getCardDef, getSkin, getTier, type CarPrice } from '../data/content';
import { pegDetails, planPriceLocal, priceLabel } from '../values';

/* ------------------------------------------------------------------ */
/* Region picker                                                       */
/* ------------------------------------------------------------------ */

export function RegionSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { state, setRegion } = useWallet();
  const regions = useMemo(() => regionsSorted(), []);
  return (
    <Sheet open={open} onClose={onClose} title="Country & currency" subtitle="Prices re-convert through the local corn market">
      <div className="region-list">
        {regions.map((r) => (
          <button
            key={r.code}
            type="button"
            className={`region-row ${r.code === state.region ? 'active' : ''}`}
            onClick={() => {
              setRegion(r.code);
              onClose();
            }}
          >
            <span className="region-code">{r.code}</span>
            <span className="region-name">
              <strong>{r.country}</strong>
              <em>
                {r.currency} · {money(pxdToLocal(1, r), r)} per PXD
              </em>
            </span>
            {r.code === state.region && <Icon name="check" size={16} />}
          </button>
        ))}
      </div>
    </Sheet>
  );
}

/* ------------------------------------------------------------------ */
/* How pricing works                                                    */
/* ------------------------------------------------------------------ */

export function PricingSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { region } = useWallet();
  const p = pegDetails(region);
  return (
    <Sheet open={open} onClose={onClose} title="How the peg works" subtitle="1 Pixel Coin = 100 corn · fixed, transparent, per country">
      <div className="peg-hero">
        <div className="peg-big">
          <span>1 PXD</span>
          <em>= 100 corn = 1 kg at your local market</em>
        </div>
        <div className="peg-price">
          <strong>{money(p.cornLocal, region)}</strong>
          <span>per Pixel Coin in {region.currency}</span>
        </div>
      </div>

      <div className="peg-math">
        <div className="peg-step">
          <span>1</span>
          <p>
            <strong>International corn</strong>
            {p.benchmark.toFixed(4)} USD/kg · World Bank & IMF maize, Nov 2026
          </p>
        </div>
        <div className="peg-step">
          <span>2</span>
          <p>
            <strong>Your market</strong>
            {p.cornUsd.toFixed(4)} USD/kg · {p.source}
          </p>
        </div>
        <div className="peg-step">
          <span>3</span>
          <p>
            <strong>Convert at {region.currency}</strong>
            × {p.fx.toFixed(p.fx > 100 ? 0 : 4)} {region.currency}/USD = {money(p.cornLocal, region)} per PXD
          </p>
        </div>
      </div>

      <table className="peg-table">
        <thead>
          <tr>
            <th>Corn</th>
            <th>Pixel Coin</th>
            <th>{region.currency}</th>
          </tr>
        </thead>
        <tbody>
          {p.rows.map((row) => (
            <tr key={row.corn}>
              <td>{row.corn.toLocaleString()}</td>
              <td>{row.pxd}</td>
              <td>{row.local}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className="fineprint">
        Gemstones and mint bars settle at fixed PXD pegs (crypto-style, no floating price). Metal mints are anchored to
        spot gold 3,696 USD/oz and silver 42.74 USD/oz (18 Dec 2026). FX: ECB / IMF reference rates, 16 Dec 2026.
        {p.observed ? ' Corn price is an observed local quote.' : ' Corn price uses the international benchmark.'}
      </p>
    </Sheet>
  );
}

/* ------------------------------------------------------------------ */
/* Top up a card                                                        */
/* ------------------------------------------------------------------ */

const TOPUP_PRESETS = [25, 50, 100, 250];

export function TopUpSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { state, region, topUp, toast } = useWallet();
  const [amount, setAmount] = useState('50');
  const card = state.cards[state.activeCard];
  const cardDef = getCardDef(state.activeCard);
  const value = parseFloat(amount || '0');
  const pxdAmount = localToPxd(value, region);
  const credited = pxdAmount * (1 + cardDef.topUpBonus);

  return (
    <Sheet
      open={open}
      onClose={onClose}
      title={`Top up ${cardDef.name}`}
      subtitle={`Balance ${pxd(card.balance)} · ${money(pxdToLocal(card.balance, region), region)}`}
      footer={
        <Btn
          variant="primary"
          icon="plus"
          onClick={() => {
            if (topUp(card.id, value)) onClose();
          }}
        >
          Add {money(value, region)}
        </Btn>
      }
    >
      <div className="chip-row">
        {TOPUP_PRESETS.map((p) => (
          <button key={p} type="button" className={String(value) === String(p) ? 'chip active' : 'chip'} onClick={() => setAmount(String(p))}>
            {money(p, region, { decimals: 0 })}
          </button>
        ))}
      </div>
      <AmountInput value={amount} onChange={setAmount} suffix={region.currency} />
      <div className="quote-box">
        <div>
          <span>You add</span>
          <strong>{money(value, region)}</strong>
        </div>
        <Icon name="chevron" size={16} />
        <div>
          <span>Card receives</span>
          <strong>
            {pxd(credited)}
            {cardDef.topUpBonus > 0 && <Badge tone="jade">+3 %</Badge>}
          </strong>
        </div>
      </div>
      <p className="fineprint">
        Converted at the local corn peg — {money(pxdToLocal(1, region), region)} per PXD in {region.country}.
        {!cardDef.topUpAllowed && ' This card does not accept top-ups.'}
      </p>
      {cardDef.topUpAllowed && (
        <Btn
          variant="quiet"
          size="sm"
          icon="info"
          onClick={() => toast({ tone: 'info', title: 'Fee-free top-ups', detail: 'PIXELMINT never charges a top-up fee' })}
        >
          Fees
        </Btn>
      )}
    </Sheet>
  );
}

/* ------------------------------------------------------------------ */
/* Move vault funds → card                                              */
/* ------------------------------------------------------------------ */

export function MoveSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { state, region, transfer } = useWallet();
  const [amount, setAmount] = useState('100');
  const value = parseFloat(amount || '0');
  const card = state.cards[state.activeCard];
  return (
    <Sheet
      open={open}
      onClose={onClose}
      title="Move funds"
      subtitle={`Vault ${pxd(state.vault.pxd)} → ${card.id} card`}
      footer={
        <Btn variant="primary" icon="arrowUp" onClick={() => { if (transfer(value)) onClose(); }}>
          Move {pxd(value)}
        </Btn>
      }
    >
      <div className="vault-line">
        <span>Vault balance</span>
        <strong>
          {pxd(state.vault.pxd)} <em>· {money(pxdToLocal(state.vault.pxd, region), region)}</em>
        </strong>
      </div>
      <AmountInput value={amount} onChange={setAmount} suffix="PXD" max={Math.floor(state.vault.pxd)} />
      <div className="chip-row">
        {[100, 250, 500, Math.floor(state.vault.pxd)].map((p) => (
          <button key={p} type="button" className="chip" onClick={() => setAmount(String(p))}>
            {p}
          </button>
        ))}
      </div>
      <p className="fineprint">Rewards, match wins and stipends land in the vault. Move them to a card to spend.</p>
    </Sheet>
  );
}

/* ------------------------------------------------------------------ */
/* Trade gems / mints                                                   */
/* ------------------------------------------------------------------ */

export function TradeSheet({ open, onClose, asset, id }: { open: boolean; onClose: () => void; asset: 'gem' | 'mint'; id: string }) {
  const { state, region, trade } = useWallet();
  const [side, setSide] = useState<'buy' | 'sell'>('buy');
  const [amount, setAmount] = useState('1');
  const item = asset === 'gem' ? getGem(id) : getMint(id);
  const unit = item.pxd;
  const held = asset === 'gem' ? state.vault.gems[id] ?? 0 : state.vault.mints[id] ?? 0;
  const count = Math.max(0, parseInt(amount || '0', 10));
  const total = unit * count;
  const color = asset === 'gem' ? item.color : item.color;
  const glow = asset === 'gem' ? (item as { glow: string }).glow : item.color;

  return (
    <Sheet
      open={open}
      onClose={onClose}
      title={item.name}
      subtitle={`${pxd(unit)} fixed · ${money(pxdToLocal(unit, region), region)} in ${region.currency}`}
      footer={
        <Btn
          variant={side === 'buy' ? 'primary' : 'jade'}
          icon={side === 'buy' ? 'plus' : 'arrowUp'}
          onClick={() => {
            if (trade(side, asset, id, count)) onClose();
          }}
        >
          {side === 'buy' ? `Buy for ${pxd(total)}` : `Sell for ${pxd(total)}`}
        </Btn>
      }
    >
      <div className="asset-hero" style={{ ['--c' as string]: color }}>
        <span className="asset-orb" style={{ background: `radial-gradient(circle at 32% 30%, ${glow}, ${color} 60%, rgba(0,0,0,.6))` }} />
        <div>
          <strong>{item.name}</strong>
          <em>{(item as { note?: string }).note ?? (item as { derivation?: string }).derivation}</em>
        </div>
      </div>

      <Segmented
        value={side}
        onChange={(v) => setSide(v)}
        options={[
          { id: 'buy', label: 'Buy' },
          { id: 'sell', label: 'Sell' },
        ]}
      />

      <div className="vault-line">
        <span>In vault</span>
        <strong>{held}</strong>
      </div>
      <AmountInput value={amount} onChange={(v) => setAmount(v.replace(/\D/g, ''))} suffix="units" max={side === 'sell' ? held : undefined} />
      <div className="quote-box">
        <div>
          <span>Total</span>
          <strong>{pxd(total)}</strong>
        </div>
        <div>
          <span>Local value</span>
          <strong>{money(pxdToLocal(total, region), region)}</strong>
        </div>
        <div>
          <span>Pays from</span>
          <strong>{side === 'buy' ? 'active card' : 'vault'}</strong>
        </div>
      </div>
      {asset === 'mint' && <p className="fineprint">{(item as { derivation: string }).derivation}</p>}
    </Sheet>
  );
}

/* ------------------------------------------------------------------ */
/* Buy car / skin                                                       */
/* ------------------------------------------------------------------ */

function PriceBlock({ price, region }: { price: CarPrice; region: ReturnType<typeof useWallet>['region'] }) {
  const label = priceLabel(price, region);
  return (
    <div className="price-block">
      <strong>{label.main}</strong>
      <span>{label.sub}</span>
    </div>
  );
}

export function CarSheet({ open, onClose, carId }: { open: boolean; onClose: () => void; carId: string }) {
  const { state, region, buyCar } = useWallet();
  const car = getCar(carId);
  const owned = state.cars.includes(carId);
  const label = priceLabel(car.price, region);
  const payName =
    car.price.kind === 'pxd' ? 'Pixel Coin from your card' : car.price.kind === 'mint' ? `${getMint(car.price.mint).name} bars from the vault` : `${getGem(car.price.gem).name} gemstones from the vault`;
  const canPay =
    car.price.kind === 'pxd'
      ? state.cards[state.activeCard].balance >= car.price.amount
      : car.price.kind === 'mint'
        ? (state.vault.mints[car.price.mint] ?? 0) >= car.price.amount
        : (state.vault.gems[car.price.gem] ?? 0) >= car.price.amount;

  return (
    <Sheet
      open={open}
      onClose={onClose}
      title={car.name}
      subtitle={`${car.klass} · Tier ${car.tier}`}
      footer={
        owned ? (
          <Btn variant="jade" icon="check" onClick={onClose} disabled>
            In your garage
          </Btn>
        ) : (
          <Btn variant="primary" icon="car" disabled={!canPay} onClick={() => { if (buyCar(carId)) onClose(); }}>
            Buy · {label.main}
          </Btn>
        )
      }
    >
      <PriceBlock price={car.price} region={region} />
      <p className="blurb">{car.blurb}</p>
      <div className="stat-bars">
        {Object.entries(car.stats).map(([k, v]) => (
          <div key={k} className="stat-bar-row">
            <span>{k}</span>
            <Meter value={v} max={100} tone={v > 75 ? 'jade' : 'gold'} />
            <em>{v}</em>
          </div>
        ))}
      </div>
      <div className="pay-note">
        <Icon name="info" size={15} />
        <span>Paid with {payName}.</span>
      </div>
      {!canPay && !owned && <p className="warn-line">Insufficient balance for this currency — top up, move funds or trade for it first.</p>}
      {car.price.kind === 'pxd' && <p className="fineprint">Charged to the {state.activeCard} card, rights check: cars.</p>}
    </Sheet>
  );
}

export function SkinSheet({ open, onClose, skinId }: { open: boolean; onClose: () => void; skinId: string }) {
  const { state, region, buySkin, equipSkin } = useWallet();
  const skin = getSkin(skinId);
  const owned = state.skins.includes(skinId);
  const active = state.activeSkin === skinId;
  const label = priceLabel(skin.price, region);
  const canPay =
    skin.price.kind === 'pxd'
      ? state.cards[state.activeCard].balance >= skin.price.amount
      : skin.price.kind === 'mint'
        ? (state.vault.mints[skin.price.mint] ?? 0) >= skin.price.amount
        : (state.vault.gems[skin.price.gem] ?? 0) >= skin.price.amount;

  return (
    <Sheet
      open={open}
      onClose={onClose}
      title={skin.name}
      subtitle={`${skin.finish} finish · livery`}
      footer={
        owned ? (
          <Btn variant={active ? 'quiet' : 'primary'} icon={active ? 'check' : 'sparkles'} onClick={() => { equipSkin(active ? null : skinId); onClose(); }}>
            {active ? 'Equipped' : 'Equip livery'}
          </Btn>
        ) : (
          <Btn variant="primary" icon="gem" disabled={!canPay} onClick={() => { if (buySkin(skinId)) onClose(); }}>
            Unlock · {label.main}
          </Btn>
        )
      }
    >
      <div className="skin-swatch" style={{ background: `linear-gradient(135deg, ${skin.paint}, ${skin.accent})` }}>
        <span>{skin.finish}</span>
      </div>
      <PriceBlock price={skin.price} region={region} />
      <p className="blurb">{skin.blurb}</p>
      <p className="fineprint">Skins are settled in gemstones — trade in the vault if you are short.</p>
    </Sheet>
  );
}

/* ------------------------------------------------------------------ */
/* Match entry                                                          */
/* ------------------------------------------------------------------ */

export function MatchSheet({ open, onClose, tierId }: { open: boolean; onClose: () => void; tierId: string }) {
  const { state, region, playMatch } = useWallet();
  const tier = getTier(tierId);
  const [ticketPref, setTicketPref] = useState(true);
  const [result, setResult] = useState<{ won: boolean; prize: number; drop?: { asset: 'gem' | 'mint'; id: string; amount: number } } | null>(null);
  const planDiscount = state.plan === 'vault' ? 0.1 : state.plan === 'mint' ? 0.2 : state.plan === 'obsidian' ? 0.3 : 0;
  const entry = Math.round(tier.entry * (1 - planDiscount));
  const useTicket = state.tickets > 0 && ticketPref;

  const go = () => {
    const r = playMatch(tierId, useTicket);
    if (r) setResult(r);
  };

  return (
    <Sheet
      open={open}
      onClose={() => { setResult(null); onClose(); }}
      title={result ? (result.won ? 'Victory' : 'Podium missed') : tier.name}
      subtitle={`${tier.circuit} · difficulty ${Math.round(tier.botSkill * 100)} %`}
      footer={
        result ? (
          <div className="sheet-foot-row">
            <Btn variant="quiet" onClick={() => setResult(null)}>Back</Btn>
            <Btn variant="primary" icon="refresh" onClick={go}>Race again</Btn>
          </div>
        ) : (
          <Btn variant="primary" icon="flag" onClick={go}>
            {useTicket ? 'Use free ticket' : `Pay ${pxd(entry)} entry`}
          </Btn>
        )
      }
    >
      {!result ? (
        <>
          <div className="match-prizes">
            <div>
              <span>Entry</span>
              <strong>{pxd(entry)}</strong>
              <em>{money(pxdToLocal(entry, region), region)}</em>
            </div>
            <Icon name="chevron" size={16} />
            <div>
              <span>Prize</span>
              <strong className="pos">{pxd(tier.prize)}</strong>
              <em>{money(pxdToLocal(tier.prize, region), region)}</em>
            </div>
          </div>
          {state.tickets > 0 && (
            <Segmented
              value={useTicket ? 'ticket' : 'pay'}
              onChange={(v) => setTicketPref(v === 'ticket')}
              options={[
                { id: 'ticket', label: `Free ticket · ${state.tickets} left` },
                { id: 'pay', label: 'Pay entry' },
              ]}
            />
          )}
          {state.tickets === 0 && <p className="fineprint">No free tickets left — this entry will be charged to your card.</p>}
          {planDiscount > 0 && <Badge tone="gold">{Math.round(planDiscount * 100)} % plan discount applied</Badge>}
          {tier.drop && (
            <div className="drop-note">
              <Icon name="sparkles" size={15} />
              <span>
                Win chance for a {tier.drop.kind === 'gem' ? getGem(tier.drop.id).name : getMint(tier.drop.id).name} drop ·{' '}
                {Math.round(tier.drop.chance * 100)} %
              </span>
            </div>
          )}
          <p className="fineprint">Entry is drawn from the active card. Free tickets come from daily login rewards.</p>
        </>
      ) : (
        <div className={`match-result ${result.won ? 'won' : 'lost'}`}>
          <span className="result-icon">
            <Icon name={result.won ? 'flame' : 'info'} size={26} />
          </span>
          <strong>{result.won ? `+${pxd(result.prize)} to your vault` : 'Better luck next heat'}</strong>
          {result.drop && (
            <em className="drop-line">
              Drop: {result.drop.asset === 'gem' ? getGem(result.drop.id).name : getMint(result.drop.id).name} ×{result.drop.amount}
            </em>
          )}
          <p className="fineprint">Prizes settle instantly in the vault — move them to a card when you want to spend.</p>
        </div>
      )}
    </Sheet>
  );
}

/* ------------------------------------------------------------------ */
/* Top-up card list helper (used by wallet quick actions)               */
/* ------------------------------------------------------------------ */

export function cardSummary(state: ReturnType<typeof useWallet>['state'], id: string) {
  const card = state.cards[id];
  return { balance: card.balance, spent: card.spent, month: card.month };
}

export function allRegions() {
  return REGIONS;
}

export function localFromPxd(amount: number, region: ReturnType<typeof useWallet>['region']) {
  return money(pxdToLocal(amount, region), region);
}

export function pxdFromLocal(amount: number, region: ReturnType<typeof useWallet>['region']) {
  return localToPxd(amount, region);
}

export function planLocal(usd: number, region: ReturnType<typeof useWallet>['region']) {
  return planPriceLocal(usd, region);
}
