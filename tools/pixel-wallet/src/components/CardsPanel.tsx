import React from 'react';
import {
  ArrowLeftRight,
  Check,
  Crown,
  Eye,
  EyeOff,
  FileCheck,
  Gift,
  Lock,
  Plus,
  RotateCcw,
  Server,
  ShieldAlert,
  Snowflake,
  Sparkles,
} from 'lucide-react';
import {
  ALL_PURCHASE_RIGHTS,
  CARDS,
  PURCHASE_RIGHT_LABELS,
} from '../data/cards';
import { formatFiat, formatPxc, formatQty, pxcToFiat } from '../data/regions';
import { SOURCE_IMAGE_BY_FILENAME } from '../data/sourceImages';
import { formatRecipe, useWallet } from '../state/walletStore';
import type { SheetRequest } from './SplitPaySheet';

interface CardsPanelProps {
  cardFlipped: boolean;
  onToggleFlip: () => void;
  onOpenSheet: (req: SheetRequest) => void;
  onNotify: (ok: boolean, msg: string) => void;
}

const ALL_RIGHTS = ALL_PURCHASE_RIGHTS;

export const CardsPanel: React.FC<CardsPanelProps> = ({
  cardFlipped,
  onToggleFlip,
  onOpenSheet,
  onNotify,
}) => {
  const {
    state,
    region,
    activeCard,
    activeCardDef,
    setActiveCard,
    setCardFinish,
    toggleCardFreeze,
    toggleCardReveal,
    setCardDailyLimit,
    cancelSubscription,
    claimMonthlyStipend,
    getAuroraActivity,
  } = useWallet();

  const canClaimStipend =
    activeCard.subscribed &&
    activeCardDef.monthlyPxc > 0 &&
    activeCard.monthlyClaimedMonth < state.simMonth;

  const auroraPct = Math.round(getAuroraActivity() * 100);

  const cardDeedImg = SOURCE_IMAGE_BY_FILENAME['1e731f0abffefa1a575d6d8789d2ffb6.jpg'];
  const deedsArchiveImg = SOURCE_IMAGE_BY_FILENAME['83119c6b636c2c425b883304a356fb72.jpg'];
  const spendingVelocityImg = SOURCE_IMAGE_BY_FILENAME['0b39bba70c273a115c2392a47a9c61a6.jpg'];

  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h2 style={{ margin: 0, fontSize: 20, fontWeight: 800, letterSpacing: '-0.02em' }}>3D Cards &amp; Tiers</h2>
          <div style={{ fontSize: 12, color: 'var(--text-dim)', marginTop: 2 }}>
            Drag 3D deck · Click a card to focus · Double-click to flip
          </div>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          <button
            type="button"
            className="pill-btn-white"
            style={{ height: 32, padding: '0 12px', fontSize: 11.5 }}
            onClick={() => onOpenSheet({ kind: 'topup', cardId: activeCardDef.id })}
          >
            <Plus size={13} /> Top Up
          </button>
          <button
            type="button"
            className="pill-btn-dark"
            style={{ height: 32, padding: '0 12px', fontSize: 11.5 }}
            onClick={onToggleFlip}
          >
            <RotateCcw size={13} /> {cardFlipped ? 'Front' : 'Flip'}
          </button>
        </div>
      </div>

      {/* Card Selector Deck Strip */}
      <div className="card-selector-strip">
        {CARDS.map((c) => {
          const isSel = c.id === activeCardDef.id;
          const cardState = state.cards[c.id];
          return (
            <button
              key={c.id}
              type="button"
              className={`card-tab-btn ${isSel ? 'is-active' : ''}`}
              onClick={() => setActiveCard(c.id)}
            >
              <span
                className="card-tab-dot"
                style={{
                  background: `linear-gradient(135deg, ${c.finishes[0]?.swatch || '#2b313d'}, #111318)`,
                }}
              />
              <span style={{ fontWeight: 700 }}>{c.name}</span>
              <span className="card-tab-sub">
                {cardState.subscribed ? `••${c.last4}` : 'Locked'}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Card Hero Spec Sheet */}
      <div className="card-spec-box">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <span className="tag gold" style={{ fontSize: 11 }}>{activeCardDef.tierLabel}</span>
            <h3 style={{ margin: '4px 0 0', fontSize: 18, fontWeight: 800 }}>{activeCardDef.name}</h3>
            <div style={{ fontSize: 11.5, color: 'var(--text-dim)', marginTop: 2 }}>
              Server: <strong style={{ color: '#fff' }}>{activeCardDef.serverTier}</strong> · Match rate:{' '}
              {activeCardDef.matchPriceMultiplier.toFixed(2).replace(/\.00$/, '.0')}×
            </div>
          </div>

          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Card Balance</div>
            <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--gold-bright)', fontVariantNumeric: 'tabular-nums' }}>
              {formatPxc(activeCard.balancePxc, state.privacyMasked)}
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-dim)' }}>
              {formatFiat(pxcToFiat(activeCard.balancePxc, region, state.pricingMode), region, state.privacyMasked)}
            </div>
          </div>
        </div>

        {/* Quick Top-Up Presets */}
        <div style={{ display: 'flex', gap: 6, marginTop: 10, alignItems: 'center', flexWrap: 'wrap' }}>
          <span style={{ fontSize: 11, color: 'var(--text-dim)', fontWeight: 600 }}>Quick Reload:</span>
          {[25, 50, 100, 250].map((amt) => (
            <button
              key={amt}
              type="button"
              className="pill-btn-dark"
              style={{ height: 26, padding: '0 8px', fontSize: 10.5 }}
              onClick={() => onOpenSheet({ kind: 'topup', cardId: activeCardDef.id })}
            >
              +{amt} PXC
            </button>
          ))}
          <button
            type="button"
            className="pill-btn-white"
            style={{ height: 26, padding: '0 10px', fontSize: 10.5, marginLeft: 'auto' }}
            onClick={() => onOpenSheet({ kind: 'topup', cardId: activeCardDef.id })}
          >
            Custom Top Up
          </button>
        </div>

        {/* Card Actions: Freeze, Reveal PIN, Limit, Stipend */}
        <div style={{ display: 'flex', gap: 6, marginTop: 10, flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`pill-btn-dark ${activeCard.frozen ? 'is-active' : ''}`}
            style={{ fontSize: 11, height: 28, padding: '0 10px' }}
            onClick={() => {
              toggleCardFreeze(activeCardDef.id);
              onNotify(true, activeCard.frozen ? `${activeCardDef.name} un-frozen.` : `${activeCardDef.name} frozen.`);
            }}
          >
            <Snowflake size={12} /> {activeCard.frozen ? 'Unfreeze Card' : 'Freeze'}
          </button>
          <button
            type="button"
            className="pill-btn-dark"
            style={{ fontSize: 11, height: 28, padding: '0 10px' }}
            onClick={() => toggleCardReveal(activeCardDef.id)}
          >
            {activeCard.revealed ? <EyeOff size={12} /> : <Eye size={12} />} {activeCard.revealed ? 'Hide Details' : 'Show CVV & PIN'}
          </button>
          {canClaimStipend && (
            <button
              type="button"
              className="pill-btn-white"
              style={{ fontSize: 11, height: 28, padding: '0 10px', background: 'var(--jade)', color: '#000', borderColor: 'transparent' }}
              onClick={() => {
                const res = claimMonthlyStipend(activeCardDef.id);
                onNotify(res.ok, res.message);
              }}
            >
              <Gift size={12} /> Claim Stipend ({activeCardDef.monthlyPxc} PXC)
            </button>
          )}
        </div>

        {/* Revealed Sensitive Details */}
        {activeCard.revealed && (
          <div
            style={{
              background: 'rgba(0,0,0,0.4)',
              borderRadius: 8,
              padding: 10,
              marginTop: 10,
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1fr',
              gap: 8,
              fontSize: 11,
              fontFamily: 'var(--font-mono)',
            }}
          >
            <div>
              <span style={{ color: 'var(--text-muted)' }}>CARD NUMBER:</span>
              <div style={{ color: '#fff', fontWeight: 700 }}>4821 •••• •••• {activeCardDef.last4}</div>
            </div>
            <div>
              <span style={{ color: 'var(--text-muted)' }}>EXP / CVV:</span>
              <div style={{ color: '#fff', fontWeight: 700 }}>12/29 · 842</div>
            </div>
            <div>
              <span style={{ color: 'var(--text-muted)' }}>CARD PIN:</span>
              <div style={{ color: 'var(--gold-bright)', fontWeight: 700 }}>
                {activeCardDef.last4.split('').reverse().join('')}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Purchasing Rights & Spending Limit Section */}
      <div className="section-head">
        <span className="section-title">Purchasing rights &amp; limits</span>
        <span style={{ fontSize: 11, color: 'var(--text-dim)' }}>
          {activeCardDef.rights.length} / {ALL_RIGHTS.length} rights unlocked
        </span>
      </div>

      <div
        style={{
          background: 'rgba(255,255,255,0.02)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 10,
          padding: 12,
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 12, color: 'var(--text-dim)' }}>Daily Spend Limit</span>
          <strong style={{ fontSize: 13, color: '#f5f6f8' }}>
            {activeCardDef.defaultDailyLimitPxc ? `${activeCardDef.defaultDailyLimitPxc.toLocaleString()} PXC / day` : 'Unlimited Apex'}
          </strong>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 4 }}>
          {ALL_RIGHTS.map((r) => {
            const has = activeCardDef.rights.includes(r);
            return (
              <span
                key={r}
                className={`tag ${has ? 'ok' : 'warn'}`}
                style={{ fontSize: 10.5, opacity: has ? 1 : 0.65 }}
              >
                {has ? <Check size={11} style={{ marginRight: 3 }} /> : <Lock size={11} style={{ marginRight: 3 }} />}
                {PURCHASE_RIGHT_LABELS[r]}
              </span>
            );
          })}
        </div>
      </div>

      {/* Card Deed Contract & Telemetry Reference (From SourceImages) */}
      {cardDeedImg && (
        <div
          style={{
            background: 'rgba(255,255,255,0.02)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 10,
            padding: 10,
            marginTop: 4,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <FileCheck size={13} style={{ color: 'var(--gold-bright)' }} />
              <span style={{ fontSize: 11.5, fontWeight: 700, color: '#f5f6f8' }}>
                Smart Contract Deed Specification
              </span>
            </div>
            <span className="tag" style={{ fontSize: 9.5 }}>VERIFIED DEED</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            <div
              style={{
                height: 70,
                borderRadius: 6,
                overflow: 'hidden',
                background: '#040507',
                border: '1px solid rgba(255,255,255,0.06)',
                position: 'relative',
              }}
            >
              <img
                src={cardDeedImg.path}
                alt={cardDeedImg.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <span
                style={{
                  position: 'absolute',
                  bottom: 2,
                  left: 4,
                  fontSize: 9,
                  color: 'var(--gold-bright)',
                  background: 'rgba(0,0,0,0.7)',
                  padding: '1px 4px',
                  borderRadius: 3,
                }}
              >
                Card Functionality
              </span>
            </div>

            {spendingVelocityImg && (
              <div
                style={{
                  height: 70,
                  borderRadius: 6,
                  overflow: 'hidden',
                  background: '#040507',
                  border: '1px solid rgba(255,255,255,0.06)',
                  position: 'relative',
                }}
              >
                <img
                  src={spendingVelocityImg.path}
                  alt={spendingVelocityImg.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <span
                  style={{
                    position: 'absolute',
                    bottom: 2,
                    left: 4,
                    fontSize: 9,
                    color: 'var(--jade)',
                    background: 'rgba(0,0,0,0.7)',
                    padding: '1px 4px',
                    borderRadius: 3,
                  }}
                >
                  Spending Velocity
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Subscription Tier Details & Perks */}
      <div className="section-head">
        <span className="section-title">Monthly perks &amp; dues</span>
        <span style={{ fontSize: 11, color: 'var(--text-dim)' }}>
          {activeCardDef.monthlyPxc > 0 ? `${activeCardDef.monthlyPxc} PXC / mo` : 'Zero monthly dues'}
        </span>
      </div>

      <div
        style={{
          background: 'rgba(255,255,255,0.02)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 10,
          padding: 12,
          fontSize: 11.5,
          display: 'flex',
          flexDirection: 'column',
          gap: 6,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ color: 'var(--text-muted)' }}>Daily Login Bonus:</span>
          <strong>+{activeCardDef.bonusDailyMatches} Extra Free Matches</strong>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ color: 'var(--text-muted)' }}>Monthly Stipend:</span>
          <strong>{activeCardDef.monthlyPxc} PXC / month</strong>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ color: 'var(--text-muted)' }}>Server Tier:</span>
          <strong>{activeCardDef.serverTier} ({activeCardDef.dedicatedServers ? 'Low latency' : 'Standard'})</strong>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ color: 'var(--text-muted)' }}>Swap Fee Rebate:</span>
          <strong>{Math.round((1 - activeCardDef.swapFeePct / 0.02) * 100)}% Fee Discount</strong>
        </div>
      </div>
    </>
  );
};
