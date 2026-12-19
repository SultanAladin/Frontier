import React, { useState } from 'react';
import { ArrowLeftRight, Box, CircleDot, Diamond, Eye, FolderTree, LineChart, Plus, ShieldCheck } from 'lucide-react';
import {
  CURRENCIES,
  breakdownVaultHolding,
  totalVaultPhysicalCounts,
  type CurrencyId,
} from '../data/currencies';
import { formatFiat, formatPxc, formatQty, pxcToFiat } from '../data/regions';
import { SOURCE_IMAGE_BY_FILENAME } from '../data/sourceImages';
import { useWallet } from '../state/walletStore';
import { CurrencyIcon } from './CurrencyIcon';
import type { SheetRequest } from './SplitPaySheet';

interface VaultPanelProps {
  focusCurrency: CurrencyId | null;
  onFocusCurrency: (id: CurrencyId | null) => void;
  onInspectCurrency: (id: CurrencyId, asBar?: boolean) => void;
  onOpenSwapWith: (from: CurrencyId) => void;
  onOpenSheet: (req: SheetRequest) => void;
}

export const VaultPanel: React.FC<VaultPanelProps> = ({
  focusCurrency,
  onFocusCurrency,
  onInspectCurrency,
  onOpenSwapWith,
  onOpenSheet,
}) => {
  const { state, region, vaultTotalPxc } = useWallet();
  const [filter, setFilter] = useState<'all' | 'coins' | 'bars' | 'tokens' | 'gems'>('all');

  const counts = totalVaultPhysicalCounts(state.balances);

  const gemTelemetryImg = SOURCE_IMAGE_BY_FILENAME['19557e6f37e3581637be10d43f2ebffe.jpg'];
  const goldLiquidityImg = SOURCE_IMAGE_BY_FILENAME['3c231ccee83391b2f1c7310704a17b86.jpg'];
  const vaultTreeImg = SOURCE_IMAGE_BY_FILENAME['431320a28e70044e5c455d235ee0e552.jpg'];

  const visible = CURRENCIES.filter((c) => {
    if (filter === 'all') return true;
    if (filter === 'coins') return c.unitForm === 'coin';
    if (filter === 'bars') return Boolean(c.barBundleSize);
    if (filter === 'tokens') return c.unitForm === 'token';
    if (filter === 'gems') return c.category === 'gem' || c.unitForm === 'gem';
    return true;
  });

  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h2 style={{ margin: 0, fontSize: 20, fontWeight: 800, letterSpacing: '-0.02em' }}>3D Physical Vault</h2>
          <div style={{ fontSize: 12, color: 'var(--text-dim)', marginTop: 2 }}>
            {formatPxc(vaultTotalPxc, state.privacyMasked)} ·{' '}
            {formatFiat(pxcToFiat(vaultTotalPxc, region, state.pricingMode), region, state.privacyMasked)}
          </div>
        </div>
        <button
          type="button"
          className="pill-btn-white"
          style={{ height: 34, padding: '0 13px', fontSize: 12 }}
          onClick={() => onOpenSheet({ kind: 'buy-pxc' })}
        >
          <Plus size={14} /> Add Reserves
        </button>
      </div>

      {/* Physical piece counts: Bars / Coins / Hex Tokens / Gems */}
      <div className="stat-strip">
        <div className="stat-box" onClick={() => setFilter('bars')} style={{ cursor: 'pointer' }}>
          <div className="stat-box-val" style={{ color: 'var(--gold)' }}>{counts.bars}</div>
          <div className="stat-box-lbl">Bullion Bars</div>
        </div>
        <div className="stat-box" onClick={() => setFilter('coins')} style={{ cursor: 'pointer' }}>
          <div className="stat-box-val">{counts.coins}</div>
          <div className="stat-box-lbl">Coins</div>
        </div>
        <div className="stat-box" onClick={() => setFilter('tokens')} style={{ cursor: 'pointer' }}>
          <div className="stat-box-val" style={{ color: '#e5a089' }}>{counts.tokens}</div>
          <div className="stat-box-lbl">Hex Tokens</div>
        </div>
        <div className="stat-box" onClick={() => setFilter('gems')} style={{ cursor: 'pointer' }}>
          <div className="stat-box-val" style={{ color: 'var(--jade)' }}>{counts.gems}</div>
          <div className="stat-box-lbl">Cut Gems</div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6, flexWrap: 'wrap' }}>
        <div className="segmented" style={{ flexWrap: 'wrap' }}>
          <button type="button" className={filter === 'all' ? 'is-active' : ''} onClick={() => setFilter('all')}>
            All ({CURRENCIES.length})
          </button>
          <button type="button" className={filter === 'coins' ? 'is-active' : ''} onClick={() => setFilter('coins')}>
            Coins
          </button>
          <button type="button" className={filter === 'bars' ? 'is-active' : ''} onClick={() => setFilter('bars')}>
            Bars
          </button>
          <button type="button" className={filter === 'tokens' ? 'is-active' : ''} onClick={() => setFilter('tokens')}>
            Tokens
          </button>
          <button type="button" className={filter === 'gems' ? 'is-active' : ''} onClick={() => setFilter('gems')}>
            Gemstones
          </button>
        </div>
        {focusCurrency && (
          <button type="button" className="section-link" onClick={() => onFocusCurrency(null)}>
            Reset view
          </button>
        )}
      </div>

      {/* Vault Telemetry & Reserve Depth Feature Card */}
      {gemTelemetryImg && (
        <div
          style={{
            background: 'rgba(255,255,255,0.02)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 10,
            padding: 10,
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <LineChart size={13} style={{ color: 'var(--jade)' }} />
              <span style={{ fontSize: 11.5, fontWeight: 700, color: '#f5f6f8' }}>Reserve Audit &amp; Depth</span>
            </div>
            <span className="tag" style={{ fontSize: 10 }}>100% COLLATERALIZED</span>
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
                src={gemTelemetryImg.path}
                alt={gemTelemetryImg.title}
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
                Gem Reserves
              </span>
            </div>

            {goldLiquidityImg && (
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
                  src={goldLiquidityImg.path}
                  alt={goldLiquidityImg.title}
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
                  Bullion Liquidity
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Currency Row List */}
      <div className="row-list">
        {visible.map((c) => {
          const qty = state.balances[c.id] || 0;
          const bd = breakdownVaultHolding(c.id, qty);
          const pxcVal = qty * c.pxcRate;
          const isFocused = focusCurrency === c.id;
          return (
            <div
              key={c.id}
              className={`asset-row ${isFocused ? 'is-selected' : ''}`}
              style={{ flexDirection: 'column', alignItems: 'stretch', gap: 9, padding: 12 }}
              onClick={() => onFocusCurrency(c.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') onFocusCurrency(c.id);
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
                  <CurrencyIcon id={c.id} size={40} />
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <span style={{ fontSize: 13.5, fontWeight: 700 }}>{c.name}</span>
                      <span className="tag" style={{ fontFamily: 'var(--font-mono)' }}>{c.id}</span>
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--text-dim)', marginTop: 1 }}>
                      {bd.summary} · Fixed {c.pxcRate} PXC ea
                    </div>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 14, fontWeight: 800, fontVariantNumeric: 'tabular-nums' }}>
                    {state.privacyMasked ? '•••' : formatQty(qty)}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-dim)' }}>
                    {formatFiat(pxcToFiat(pxcVal, region, state.pricingMode), region, state.privacyMasked)}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }} onClick={(e) => e.stopPropagation()}>
                <button
                  type="button"
                  className="pill-btn-dark"
                  style={{ height: 28, padding: '0 10px', fontSize: 11 }}
                  onClick={() => onInspectCurrency(c.id, false)}
                >
                  <Eye size={12} /> Inspect {c.unitForm === 'token' ? 'Hex' : c.unitForm === 'gem' ? 'Gem' : 'Coin'}
                </button>
                {c.barBundleSize && (
                  <button
                    type="button"
                    className="pill-btn-dark"
                    style={{ height: 28, padding: '0 10px', fontSize: 11, borderColor: 'rgba(229,185,76,0.3)', color: '#f6d883' }}
                    onClick={() => onInspectCurrency(c.id, true)}
                  >
                    <Box size={12} /> Inspect {c.barLabel?.split(' ').pop() || 'Bar'} ({bd.bars})
                  </button>
                )}
                <button
                  type="button"
                  className="pill-btn-dark"
                  style={{ height: 28, padding: '0 10px', fontSize: 11, marginLeft: 'auto' }}
                  onClick={() => onOpenSwapWith(c.id)}
                >
                  <ArrowLeftRight size={11} /> Swap
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};
