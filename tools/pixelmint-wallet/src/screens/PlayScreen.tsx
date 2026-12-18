import React, { useState } from 'react';
import { Badge, Btn, Panel, SectionTitle, StatCard } from '../components/ui';
import { Icon } from '../components/icons';
import { FREE_TICKETS_PER_DAY, MATCH_TIERS } from '../data/content';
import { getGem, getMint } from '../data/economy';
import { money, pxd, useWallet } from '../state/store';
import { pxdToLocal } from '../data/economy';
import { MatchSheet } from '../components/sheets';
import { todayKey } from '../values';

export function PlayScreen() {
  const { state, region, claimDaily } = useWallet();
  const [tier, setTier] = useState<string | null>(null);
  const claimed = state.daily.lastClaim === todayKey();
  const planFree = state.plan ? ({ field: 4, vault: 5, mint: 6, obsidian: 8 } as Record<string, number>)[state.plan] ?? 3 : 3;

  return (
    <div className="play-screen">
      <Panel className={`daily-banner ${claimed ? 'claimed' : ''}`}>
        <div className="daily-banner-left">
          <span className="daily-icon">
            <Icon name="gift" size={20} />
          </span>
          <div>
            <strong>Daily login</strong>
            <em>
              {FREE_TICKETS_PER_DAY} free matches + streak rewards · {state.tickets} tickets banked
            </em>
          </div>
        </div>
        <Btn variant={claimed ? 'quiet' : 'primary'} disabled={claimed} icon={claimed ? 'check' : 'gift'} onClick={claimDaily}>
          {claimed ? 'Claimed' : 'Claim'}
        </Btn>
      </Panel>

      <div className="stat-grid">
        <StatCard label="Tickets" value={`${state.tickets}`} sub={`${planFree}/day with plan`} accent="jade" icon="ticket" />
        <StatCard label="Races" value={`${state.stats.played}`} sub={`${state.stats.won} wins`} accent="blue" icon="flag" />
        <StatCard label="Earned" value={pxd(state.stats.earned)} sub={money(pxdToLocal(state.stats.earned, region), region)} accent="gold" icon="coin" />
      </div>

      <SectionTitle action={<Badge tone="gold">entry in PXD</Badge>}>Match list</SectionTitle>
      <div className="tier-list">
        {MATCH_TIERS.map((t) => {
          const planDiscount = state.plan === 'vault' ? 0.1 : state.plan === 'mint' ? 0.2 : state.plan === 'obsidian' ? 0.3 : 0;
          const entry = Math.round(t.entry * (1 - planDiscount));
          return (
            <Panel key={t.id} className="tier-card">
              <div className="tier-head">
                <span className="tier-name">
                  <Icon name="flag" size={15} />
                  {t.name}
                </span>
                <span className="tier-circuit">{t.circuit}</span>
              </div>
              <div className="tier-numbers">
                <div>
                  <span>Entry</span>
                  <strong>{pxd(entry)}</strong>
                  <em>{money(pxdToLocal(entry, region), region)}</em>
                </div>
                <div>
                  <span>Prize</span>
                  <strong className="pos">{pxd(t.prize)}</strong>
                  <em>{money(pxdToLocal(t.prize, region), region)}</em>
                </div>
                <div>
                  <span>Field</span>
                  <strong>{Math.round(t.botSkill * 100)}%</strong>
                  <em>difficulty</em>
                </div>
              </div>
              {t.drop && (
                <div className="tier-drop">
                  <Icon name="sparkles" size={13} />
                  <span>
                    {t.drop.kind === 'gem' ? getGem(t.drop.id).name : getMint(t.drop.id).name} drop · {Math.round(t.drop.chance * 100)} %
                  </span>
                </div>
              )}
              <div className="tier-foot">
                <Btn variant="primary" size="sm" icon="bolt" onClick={() => setTier(t.id)}>
                  {state.tickets > 0 ? 'Race free' : 'Enter'}
                </Btn>
                <span className="fineprint">{state.tickets > 0 ? `ticket covers ${pxd(entry)}` : 'card charged on entry'}</span>
              </div>
            </Panel>
          );
        })}
      </div>

      <p className="fineprint center">Free tickets refill every day at login · plan perks discount every entry automatically</p>

      {tier && <MatchSheet open={!!tier} onClose={() => setTier(null)} tierId={tier} />}
    </div>
  );
}
