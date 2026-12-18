import React, { useMemo, useState } from 'react';
import { Badge, Btn, Panel, SectionTitle, Segmented, Sparkline, StatCard } from '../components/ui';
import { Icon, type IconName } from '../components/icons';
import { Stage } from '../three/Stage';
import { GEMS, MINTS, getGem, getMint } from '../data/economy';
import { money, pxd, useWallet } from '../state/store';
import { pxdToLocal } from '../data/economy';
import { TradeSheet } from '../components/sheets';

type Filter = 'all' | 'coins' | 'bars' | 'gems';

type Row = {
  key: string;
  asset: 'gem' | 'mint';
  id: string;
  name: string;
  held: number;
  unitPxd: number;
  color: string;
  icon: IconName;
};

export function VaultScreen() {
  const { state, region } = useWallet();
  const [filter, setFilter] = useState<Filter>('all');
  const [trade, setTrade] = useState<{ asset: 'gem' | 'mint'; id: string } | null>(null);

  const rows = useMemo<Row[]>(() => {
    const bars: Row[] = MINTS.map((m) => ({
      key: `mint-${m.id}`,
      asset: 'mint',
      id: m.id,
      name: m.name,
      held: state.vault.mints[m.id] ?? 0,
      unitPxd: m.pxd,
      color: m.color,
      icon: 'bar',
    }));
    const gems: Row[] = GEMS.map((g) => ({
      key: `gem-${g.id}`,
      asset: 'gem',
      id: g.id,
      name: g.name,
      held: state.vault.gems[g.id] ?? 0,
      unitPxd: g.pxd,
      color: g.color,
      icon: 'gem',
    }));
    if (filter === 'bars') return bars;
    if (filter === 'gems') return gems;
    return [...bars, ...gems];
  }, [state.vault, filter]);

  const totalPxd =
    state.vault.pxd +
    Object.entries(state.vault.gems).reduce((s, [id, n]) => s + getGem(id).pxd * n, 0) +
    Object.entries(state.vault.mints).reduce((s, [id, n]) => s + getMint(id).pxd * n, 0);

  const spark = useMemo(() => {
    const base = totalPxd;
    return Array.from({ length: 24 }, (_, i) => base * (0.82 + 0.18 * Math.sin(i / 3.4) + i * 0.008));
  }, [totalPxd]);

  const visible = filter === 'coins' ? [] : rows;

  return (
    <div className="vault-screen">
      <section className="hero compact">
        <Stage kind="vault" className="hero-stage" vault={state.vault} label="Vault contents in 3D" />
        <div className="hero-overlay">
          <span className="hero-label">Vault value</span>
          <h1 className="hero-value">{money(pxdToLocal(totalPxd, region), region)}</h1>
          <span className="hero-sub">{pxd(totalPxd)} across coins, bars & tokens</span>
        </div>
      </section>

      <div className="stat-grid two">
        <StatCard label="Liquid PXD" value={pxd(state.vault.pxd)} sub={money(pxdToLocal(state.vault.pxd, region), region)} accent="gold" icon="coin" />
        <div className="stat accent-jade chart-stat">
          <span className="stat-rail" />
          <span className="stat-label">30-day vault trend</span>
          <Sparkline points={spark} tone="jade" height={54} />
        </div>
      </div>

      <div className="filter-row">
        <Segmented
          value={filter}
          onChange={setFilter}
          options={[
            { id: 'all', label: 'All' },
            { id: 'coins', label: 'Coins' },
            { id: 'bars', label: 'Bars' },
            { id: 'gems', label: 'Tokens' },
          ]}
        />
      </div>

      {filter === 'coins' ? (
        <Panel className="coin-panel">
          <div className="coin-hero">
            <span className="coin-disc">P</span>
            <div>
              <strong>{pxd(state.vault.pxd)}</strong>
              <em>Pixel Coin · {money(pxdToLocal(state.vault.pxd, region), region)}</em>
            </div>
          </div>
          <p className="fineprint">Liquid balance. Move it to a card to spend, or trade it for bars and gemstones.</p>
        </Panel>
      ) : (
        <Panel className="asset-list">
          {visible.map((row) => {
            const value = row.held * row.unitPxd;
            const empty = row.held === 0;
            return (
              <div key={row.key} className={`asset-row ${empty ? 'empty' : ''}`}>
                <span className="asset-chip" style={{ ['--c' as string]: row.color }}>
                  <Icon name={row.icon} size={16} />
                </span>
                <span className="asset-meta">
                  <strong>{row.name}</strong>
                  <em>
                    {pxd(row.unitPxd)} fixed · {money(pxdToLocal(row.unitPxd, region), region)}
                  </em>
                </span>
                <span className="asset-held">
                  <strong>{row.held}</strong>
                  <em>{empty ? 'not held' : money(pxdToLocal(value, region), region)}</em>
                </span>
                <span className="asset-actions">
                  <Btn size="sm" variant="quiet" onClick={() => setTrade({ asset: row.asset, id: row.id })}>
                    Trade
                  </Btn>
                </span>
              </div>
            );
          })}
          <div className="asset-note">
            <Icon name="lock" size={14} />
            <span>Fixed pegs — buy and settle instantly, no floating market price.</span>
          </div>
        </Panel>
      )}

      <SectionTitle action={<Badge tone="gold">fixed</Badge>}>Mint board</SectionTitle>
      <div className="mint-grid">
        {MINTS.map((m) => (
          <Panel key={m.id} className="mint-card" style={{ ['--c' as string]: m.color }}>
            <span className="mint-bar-visual" />
            <strong>{m.name}</strong>
            <em>{m.weight}</em>
            <b>{pxd(m.pxd)}</b>
            <span className="mint-held">held {state.vault.mints[m.id] ?? 0}</span>
            <p className="fineprint">{m.derivation}</p>
          </Panel>
        ))}
      </div>

      {trade && <TradeSheet open={!!trade} onClose={() => setTrade(null)} asset={trade.asset} id={trade.id} />}
    </div>
  );
}
