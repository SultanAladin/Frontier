import React, { useState } from 'react';
import { ArrowDown, CheckCircle2, ChevronDown, RefreshCw, X } from 'lucide-react';
import { CURRENCIES } from '../data/specieData';
import type { CurrencyItem } from '../types';

interface DarkSwapScreenProps {
  onNotify: (msg: string) => void;
}

export const DarkSwapScreen: React.FC<DarkSwapScreenProps> = ({ onNotify }) => {
  const [fromAsset, setFromAsset] = useState<CurrencyItem>(CURRENCIES[0]); // PXC
  const [toAsset, setToAsset] = useState<CurrencyItem>(CURRENCIES[3]); // Gold Mint Ingot
  const [amountStr, setAmountStr] = useState('120');
  const [showReviewSheet, setShowReviewSheet] = useState(false);

  const amountNum = Math.max(0, Number(amountStr) || 0);
  // Fixed rate peg calculation
  const estReceive = toAsset.ratioToPxc > 0 ? (amountNum * fromAsset.ratioToPxc) / toAsset.ratioToPxc : 0;

  const handleFlipAssets = () => {
    const temp = fromAsset;
    setFromAsset(toAsset);
    setToAsset(temp);
  };

  const handleExecuteSwap = () => {
    setShowReviewSheet(false);
    onNotify(`Swapped ${amountStr} ${fromAsset.code} for ${estReceive.toFixed(2)} ${toAsset.code} at fixed reserve peg.`);
  };

  return (
    <div
      className="dark-swap-screen"
      style={{
        background: '#000000',
        color: '#ffffff',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        padding: '16px 20px',
        boxSizing: 'border-box',
        maxWidth: 440,
        margin: '0 auto',
        width: '100%',
        position: 'relative',
      }}
    >
      {/* Top Header (from Image 6!) */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <button
          type="button"
          style={{
            background: 'transparent',
            border: 'none',
            color: '#ffffff',
            fontSize: 20,
            cursor: 'pointer',
          }}
        >
          ←
        </button>

        <h1 style={{ margin: 0, fontSize: 20, fontWeight: 800, color: '#ffffff' }}>
          Swap
        </h1>

        <div style={{ width: 24 }} />
      </div>

      {/* Asset Box 1: From Asset & Amount (from Image 6!) */}
      <div
        style={{
          background: 'rgba(255, 255, 255, 0.05)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: 20,
          padding: '16px 18px',
          marginBottom: 10,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'rgba(255, 255, 255, 0.45)', marginBottom: 8 }}>
          <span>Asset</span>
          <span>Amount</span>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          {/* Asset Selector */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div
              style={{
                width: 28,
                height: 28,
                borderRadius: '50%',
                background: fromAsset.color,
                display: 'grid',
                placeItems: 'center',
                color: '#000000',
                fontWeight: 900,
                fontSize: 11,
              }}
            >
              {fromAsset.code[0]}
            </div>
            <span style={{ fontSize: 16, fontWeight: 800, color: '#ffffff' }}>{fromAsset.code}</span>
            <ChevronDown size={14} color="rgba(255, 255, 255, 0.5)" />
          </div>

          {/* Amount Input */}
          <input
            type="number"
            value={amountStr}
            onChange={(e) => setAmountStr(e.target.value)}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#ffffff',
              fontSize: 22,
              fontWeight: 800,
              textAlign: 'right',
              width: 140,
              outline: 'none',
              fontVariantNumeric: 'tabular-nums',
            }}
          />
        </div>
      </div>

      {/* Center Purple Round Down Arrow Button (Exact Image 6 design!) */}
      <div style={{ display: 'flex', justifyContent: 'center', margin: '-4px 0' }}>
        <button
          type="button"
          style={{
            width: 38,
            height: 38,
            borderRadius: '50%',
            background: '#6366f1',
            border: '3px solid #000000',
            color: '#ffffff',
            display: 'grid',
            placeItems: 'center',
            cursor: 'pointer',
            boxShadow: '0 4px 12px rgba(99, 102, 241, 0.4)',
            zIndex: 5,
          }}
          onClick={handleFlipAssets}
        >
          <ArrowDown size={18} />
        </button>
      </div>

      {/* Asset Box 2: To Asset & Est. Receive (from Image 6!) */}
      <div
        style={{
          background: 'rgba(255, 255, 255, 0.05)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: 20,
          padding: '16px 18px',
          marginBottom: 24,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'rgba(255, 255, 255, 0.45)', marginBottom: 8 }}>
          <span>Asset</span>
          <span>Est. Recieve</span>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          {/* Asset Selector */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div
              style={{
                width: 28,
                height: 28,
                borderRadius: '50%',
                background: toAsset.color,
                display: 'grid',
                placeItems: 'center',
                color: '#000000',
                fontWeight: 900,
                fontSize: 11,
              }}
            >
              {toAsset.code[0]}
            </div>
            <span style={{ fontSize: 16, fontWeight: 800, color: '#ffffff' }}>{toAsset.code}</span>
            <ChevronDown size={14} color="rgba(255, 255, 255, 0.5)" />
          </div>

          {/* Est. Receive Display */}
          <div style={{ fontSize: 22, fontWeight: 800, color: '#ffffff', fontVariantNumeric: 'tabular-nums' }}>
            {estReceive.toFixed(4)}
          </div>
        </div>
      </div>

      {/* Review Transaction Trigger Pill Button */}
      <button
        type="button"
        style={{
          width: '100%',
          height: 50,
          borderRadius: 25,
          background: '#ffffff',
          color: '#000000',
          fontSize: 16,
          fontWeight: 800,
          border: 'none',
          cursor: 'pointer',
          marginTop: 'auto',
        }}
        onClick={() => setShowReviewSheet(true)}
      >
        Review Swap
      </button>

      {/* Slide-Up Bottom Review Transaction Sheet (Exact Image 6 layout!) */}
      {showReviewSheet && (
        <div
          className="modal-backdrop"
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.75)',
            backdropFilter: 'blur(12px)',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
            zIndex: 100,
          }}
          onClick={() => setShowReviewSheet(false)}
        >
          <div
            className="modal-card"
            style={{
              width: '100%',
              maxWidth: 440,
              background: '#ffffff',
              borderTopLeftRadius: 28,
              borderTopRightRadius: 28,
              padding: '22px 22px 28px',
              boxSizing: 'border-box',
              color: '#000000',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sheet Header: < Review transaction   Cancel */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 16, fontWeight: 700 }}>‹</span>
                <span style={{ fontSize: 15, fontWeight: 800 }}>Review transaction</span>
              </div>
              <button
                type="button"
                style={{ background: 'transparent', border: 'none', fontSize: 13, fontWeight: 600, color: '#000000', cursor: 'pointer' }}
                onClick={() => setShowReviewSheet(false)}
              >
                Cancel
              </button>
            </div>

            {/* Estimated amount to receive */}
            <div style={{ fontSize: 11, color: '#6b7280', textTransform: 'uppercase', letterSpacing: 0.5 }}>
              Estimated amount to receive
            </div>
            <div style={{ fontSize: 32, fontWeight: 900, color: '#000000', margin: '4px 0 18px', fontVariantNumeric: 'tabular-nums' }}>
              {estReceive.toFixed(4)} {toAsset.code}
            </div>

            {/* Spread & Route */}
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderTop: '1px solid #e5e7eb' }}>
              <span style={{ fontSize: 13, color: '#6b7280' }}>Spread</span>
              <span style={{ fontSize: 13, fontWeight: 700 }}>0 (Fixed Peg Reserve)</span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderTop: '1px solid #e5e7eb', marginBottom: 20 }}>
              <div>
                <div style={{ fontSize: 13, fontWeight: 800 }}>{fromAsset.name}</div>
                <div style={{ fontSize: 11, color: '#6b7280' }}>{fromAsset.code}</div>
              </div>
              <span style={{ fontSize: 16, color: '#9ca3af' }}>›</span>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 13, fontWeight: 800 }}>{toAsset.name}</div>
                <div style={{ fontSize: 11, color: '#6b7280' }}>{toAsset.code}</div>
              </div>
            </div>

            {/* Big Full-Width Black Pill Button: Swap (from Image 6!) */}
            <button
              type="button"
              style={{
                width: '100%',
                height: 52,
                borderRadius: 26,
                background: '#000000',
                color: '#ffffff',
                fontSize: 16,
                fontWeight: 800,
                border: 'none',
                cursor: 'pointer',
              }}
              onClick={handleExecuteSwap}
            >
              Swap
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
