import React, { useState } from 'react';
import { Badge, Btn, Meter, Panel, SectionTitle } from '../components/ui';
import { Icon } from '../components/icons';
import { Stage } from '../three/Stage';
import { CARDS, PLANS, getCardDef, getPlan } from '../data/content';
import { cardCapPxd, money, pxd, useWallet } from '../state/store';
import { CATEGORY_LABEL, pxdToLocal } from '../data/economy';
import { MoveSheet, TopUpSheet } from '../components/sheets';
import { planPriceLocal } from '../values';

const LAST4: Record<string, string> = {
  everyday: '4821',
  starter: '1077',
  garage: '3390',
  market: '5514',
  region: '8062',
  reward: '0007',
};

export function CardsScreen() {
  const { state, region, selectCard, cancelPlan, subscribe } = useWallet();
  const [flip, setFlip] = useState(0);
  const [topUp, setTopUp] = useState(false);
  const [move, setMove] = useState(false);

  const def = getCardDef(state.activeCard);
  const card = state.cards[state.activeCard];
  const cap = cardCapPxd(def, card.issuedIn);
  const plan = getPlan(state.plan);
  const issuedRegion = region.code === card.issuedIn;

  return (
    <div className="cards-screen">
      <section className="hero compact card-hero">
        <Stage
          kind="card"
          className="hero-stage"
          flip={flip}
          card={{
            from: def.from,
            to: def.to,
            ink: def.ink,
            name: `${def.name} member`,
            kind: def.kind,
            last4: LAST4[def.id],
            balance: pxd(card.balance),
          }}
          label="Active payment card in 3D"
        />
        <div className="hero-overlay slim">
          <span className="hero-label">{def.name} · {def.kind}</span>
          <h1 className="hero-value small">{pxd(card.balance)}</h1>
          <span className="hero-sub">{money(pxdToLocal(card.balance, region), region)}</span>
          <Btn size="sm" variant="quiet" icon="refresh" onClick={() => setFlip((f) => f + 1)}>
            Flip
          </Btn>
        </div>
      </section>

      <div className="card-picker">
        {CARDS.map((c) => (
          <button
            key={c.id}
            type="button"
            className={`card-tab ${c.id === state.activeCard ? 'active' : ''}`}
            style={{ ['--from' as string]: c.from, ['--to' as string]: c.to, ['--ink' as string]: c.ink }}
            onClick={() => selectCard(c.id)}
          >
            <span className="card-tab-chip" />
            <strong>{c.name}</strong>
            <em>{pxd(state.cards[c.id].balance)}</em>
          </button>
        ))}
      </div>

      <Panel className="card-detail">
        <div className="detail-head">
          <div>
            <span className="detail-label">Spent this month</span>
            <strong>
              {pxd(card.spent)}
              {cap != null && <em> / {pxd(cap)}</em>}
            </strong>
          </div>
          <div className="detail-actions">
            <Btn size="sm" variant="primary" icon="plus" onClick={() => setTopUp(true)} disabled={!def.topUpAllowed}>
              Top up
            </Btn>
            <Btn size="sm" icon="arrowUp" onClick={() => setMove(true)}>
              Move
            </Btn>
          </div>
        </div>
        {cap != null && <Meter value={card.spent} max={cap} tone={card.spent / cap > 0.85 ? 'red' : 'gold'} />}
        <div className="rights-row">
          {(def.rights ?? (Object.keys(CATEGORY_LABEL) as (keyof typeof CATEGORY_LABEL)[])).map((r) => (
            <Badge key={r} tone="jade">
              {CATEGORY_LABEL[r]}
            </Badge>
          ))}
          {def.rights && def.rights.length < 6 && (
            <Badge tone="red">restricted</Badge>
          )}
        </div>
        <p className="fineprint">
          {def.blurb} · issued in {card.issuedIn}
          {def.regionLocked && !issuedRegion && ' — currently outside its region'}
          {def.topUpBonus > 0 && ` · +${Math.round(def.topUpBonus * 100)} % top-up bonus`}
        </p>
      </Panel>

      <SectionTitle action={<Badge tone={plan ? 'gold' : 'neutral'}>{plan ? 'active' : 'none'}</Badge>}>Subscriptions</SectionTitle>
      <div className="plan-grid">
        {PLANS.map((p) => {
          const current = state.plan === p.id;
          return (
            <Panel key={p.id} className={`plan-card ${current ? 'current' : ''}`} style={{ ['--accent' as string]: p.accent }}>
              <div className="plan-head">
                <span className="plan-name">{p.name}</span>
                <span className="plan-price">
                  <strong>{planPriceLocal(p.usdPerMonth, region)}</strong>
                  <em>/month</em>
                </span>
              </div>
              <span className="plan-tag">{p.tagline}</span>
              <ul>
                {p.perks.map((perk) => (
                  <li key={perk}>
                    <Icon name="check" size={13} />
                    {perk}
                  </li>
                ))}
              </ul>
              {current ? (
                <Btn size="sm" variant="quiet" onClick={cancelPlan}>
                  Cancel plan
                </Btn>
              ) : (
                <Btn size="sm" variant="primary" onClick={() => subscribe(p.id)}>
                  Subscribe
                </Btn>
              )}
            </Panel>
          );
        })}
      </div>

      <SectionTitle>Card catalogue</SectionTitle>
      <Panel className="catalog">
        {CARDS.map((c) => (
          <div key={c.id} className={`catalog-row ${c.id === state.activeCard ? 'active' : ''}`}>
            <span className="catalog-swatch" style={{ background: `linear-gradient(135deg, ${c.from}, ${c.to})` }} />
            <span className="catalog-meta">
              <strong>{c.name}</strong>
              <em>{c.kind} · {c.capUsd == null ? 'no cap' : `cap $${c.capUsd}/mo`}</em>
            </span>
            <span className="catalog-rights">
              {c.rights ? c.rights.map((r) => CATEGORY_LABEL[r].split(' ')[0]).join(' · ') : 'All purchases'}
            </span>
            <Btn size="sm" variant={c.id === state.activeCard ? 'quiet' : 'ghost'} onClick={() => selectCard(c.id)}>
              {c.id === state.activeCard ? 'Active' : 'Use'}
            </Btn>
          </div>
        ))}
      </Panel>

      <p className="fineprint center">Subscription renews monthly from your active card · top-ups settle at the local corn peg</p>

      <TopUpSheet open={topUp} onClose={() => setTopUp(false)} />
      <MoveSheet open={move} onClose={() => setMove(false)} />
    </div>
  );
}
