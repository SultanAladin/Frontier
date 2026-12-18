import React, { useState } from 'react';
import { Badge, Btn, Panel, SectionTitle, StatCard } from '../components/ui';
import { Icon } from '../components/icons';
import { Stage } from '../three/Stage';
import { DAILY_STREAK, FREE_TICKETS_PER_DAY, getCardDef } from '../data/content';
import { getGem, getMint } from '../data/economy';
import { money, pxd, useWallet } from '../state/store';
import { pxdToLocal } from '../data/economy';
import { MoveSheet, PricingSheet, TopUpSheet } from '../components/sheets';
import { todayKey } from '../values';
import type { TabId } from '../components/AppShell';

function rewardLine(r: (typeof DAILY_STREAK)[number]): string {
  if (r.kind === 'pxd') return `${r.amount} PXD`;
  if (r.kind === 'gem') return `${getGem(r.id).name} ×${r.amount}`;
  if (r.kind === 'mint') return `${getMint(r.id).name} ×${r.amount}`;
  return `+${r.amount} tickets`;
}

export function WalletScreen({ onNavigate }: { onNavigate: (t: TabId) => void }) {
  const { state, region, claimDaily, reset } = useWallet();
  const [topUp, setTopUp] = useState(false);
  const [move, setMove] = useState(false);
  const [pricing, setPricing] = useState(false);

  const claimed = state.daily.lastClaim === todayKey();
  const activeCard = state.cards[state.activeCard];
  const cardName = getCardDef(state.activeCard).name;

  const gemValue = Object.entries(state.vault.gems).reduce((sum, [id, n]) => sum + getGem(id).pxd * n, 0);
  const mintValue = Object.entries(state.vault.mints).reduce((sum, [id, n]) => sum + getMint(id).pxd * n, 0);
  const totalPxd = state.vault.pxd + gemValue + mintValue;
  const dayIndex = (state.daily.streak % 7) + 1;

  return (
    <div className="wallet-screen">
      <section className="hero">
        <Stage kind="hero" className="hero-stage" label="Pixel Coin hero" />
        <div className="hero-overlay">
          <span className="hero-label">Total holdings</span>
          <h1 className="hero-value">{money(pxdToLocal(totalPxd, region), region)}</h1>
          <span className="hero-sub">
            {pxd(totalPxd)} · {pxd(state.vault.pxd)} liquid
          </span>
          <div className="hero-actions">
            <Btn variant="primary" icon="plus" onClick={() => setTopUp(true)}>
              Top up
            </Btn>
            <Btn icon="arrowUp" onClick={() => setMove(true)}>
              Move
            </Btn>
            <Btn icon="bolt" onClick={() => onNavigate('vault')}>
              Trade
            </Btn>
          </div>
        </div>
      </section>

      <div className="peg-strip" role="button" tabIndex={0} onClick={() => setPricing(true)} onKeyDown={(e) => e.key === 'Enter' && setPricing(true)}>
        <Icon name="coin" size={15} />
        <span>
          1 PXD = 100 corn ≈ <strong>{money(pxdToLocal(1, region), region)}</strong> in {region.country}
        </span>
        <Badge tone="neutral">{region.observed ? 'local quote' : 'benchmark'}</Badge>
        <Icon name="info" size={14} className="peg-more" />
      </div>

      <div className="stat-grid">
        <StatCard label="Free matches" value={`${state.tickets}`} sub={`${FREE_TICKETS_PER_DAY}/day + plan`} accent="jade" icon="ticket" onClick={() => onNavigate('play')} />
        <StatCard label={`${cardName} card`} value={pxd(activeCard.balance)} sub={money(pxdToLocal(activeCard.balance, region), region)} accent="gold" icon="card" onClick={() => onNavigate('cards')} />
        <StatCard label="Win rate" value={state.stats.played ? `${Math.round((state.stats.won / state.stats.played) * 100)}%` : '—'} sub={`${state.stats.won}/${state.stats.played} races`} accent="violet" icon="flame" onClick={() => onNavigate('play')} />
      </div>

      <Panel className="daily-card">
        <div className="daily-head">
          <div>
            <span className="daily-title">
              <Icon name="gift" size={16} /> Daily login · day {dayIndex}
            </span>
            <Badge tone={claimed ? 'neutral' : 'gold'}>{claimed ? 'claimed' : 'ready'}</Badge>
          </div>
          <Btn variant={claimed ? 'quiet' : 'primary'} size="sm" disabled={claimed} icon={claimed ? 'check' : 'gift'} onClick={() => claimDaily()}>
            {claimed ? 'Come back tomorrow' : 'Claim'}
          </Btn>
        </div>
        <div className="daily-track">
          {DAILY_STREAK.map((r, i) => {
            const done = i < state.daily.streak % 7;
            const isNext = i === state.daily.streak % 7 && !claimed;
            return (
              <div key={i} className={`daily-node ${done ? 'done' : ''} ${isNext ? 'next' : ''}`}>
                <span>{i + 1}</span>
                <em>{rewardLine(r)}</em>
              </div>
            );
          })}
        </div>
        <p className="fineprint">Every claim grants {FREE_TICKETS_PER_DAY} free match entries · streak resets after day 7</p>
      </Panel>

      <SectionTitle action={<Btn size="sm" variant="quiet" onClick={() => onNavigate('vault')}>Vault</Btn>}>Recent activity</SectionTitle>
      <Panel className="activity">
        {state.activity.slice(0, 7).map((a) => (
          <div key={a.id} className="activity-row">
            <span className={`activity-dot tone-${a.tone}`} />
            <span className="activity-text">
              <strong>{a.title}</strong>
              <em>{a.detail}</em>
            </span>
            <span className={`activity-delta tone-${a.tone}`}>{a.delta !== 0 ? `${a.delta > 0 ? '+' : ''}${pxd(a.delta)}` : '—'}</span>
          </div>
        ))}
      </Panel>

      <div className="wallet-foot">
        <p className="fineprint center">Rewards settle in the vault · spend from a card · {region.cornSource}</p>
        <Btn size="sm" variant="quiet" icon="refresh" onClick={() => reset()}>
          Reset wallet
        </Btn>
      </div>

      <TopUpSheet open={topUp} onClose={() => setTopUp(false)} />
      <MoveSheet open={move} onClose={() => setMove(false)} />
      <PricingSheet open={pricing} onClose={() => setPricing(false)} />
    </div>
  );
}
