import React, { useState } from 'react';
import { ArrowLeftRight, ChevronDown, Coins, Delete } from 'lucide-react';
import { CURRENCIES, REGIONS, pxcToFiat, type RegionRate } from '../data/specieData';
import type { CurrencyItem, Model3DTarget } from '../types';

interface DarkKeypadScreenProps {
  onContinue: (amountStr: string, fiatStr: string, asset: CurrencyItem) => void;
  onFocus3D: (target: Model3DTarget) => void;
}

export const DarkKeypadScreen: React.FC<DarkKeypadScreenProps> = ({ onContinue, onFocus3D }) => {
  const [inputVal, setInputVal] = useState('100');
  const [selectedCurrency, setSelectedCurrency] = useState<CurrencyItem>(CURRENCIES[0]);
  const [region, setRegion] = useState<RegionRate>(REGIONS[1]); // USD
  const [isFiatMode, setIsFiatMode] = useState(false);
  const [showRegionDropdown, setShowRegionDropdown] = useState(false);

  const num = Math.max(0, Number(inputVal) || 0);

  // International conversion pegged to ~100 piece of corn per country
  const pxcAmount = isFiatMode ? (num / (100 * region.cornPricePerUnit)) : num;
  const fiatDisplay = isFiatMode
    ? `${region.symbol} ${num.toFixed(2)}`
    : pxcToFiat(num * selectedCurrency.ratioToPxc, region);

  const handleKeyTap = (key: string) => {
    if (key === '⌫') {
      setInputVal((prev) => (prev.length <= 1 ? '0' : prev.slice(0, -1)));
    } else if (key === '.') {
      if (!inputVal.includes('.')) setInputVal((prev) => prev + '.');
    } else if (key === '⇋') {
      setIsFiatMode((prev) => !prev);
    } else {
      setInputVal((prev) => (prev === '0' ? key : prev + key));
    }
  };

  const handleUseMax = () => {
    if (isFiatMode) {
      const maxFiat = selectedCurrency.balance * selectedCurrency.ratioToPxc * 100 * region.cornPricePerUnit;
      setInputVal(String(Math.floor(maxFiat)));
    } else {
      setInputVal(String(selectedCurrency.balance));
    }
  };

  return (
    <div
      className="dark-mobile-screen"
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
      {/* Top Header with Back Arrow and Currency Picker (from Image 6!) */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <button
          type="button"
          style={{
            background: 'transparent',
            border: 'none',
            color: '#ffffff',
            fontSize: 20,
            cursor: 'pointer',
            padding: 4,
          }}
          onClick={() => setInputVal('100')}
        >
          ←
        </button>

        {/* Currency Dropdown: USD ⌵ */}
        <div style={{ position: 'relative' }}>
          <button
            type="button"
            style={{
              background: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              borderRadius: 20,
              padding: '6px 12px',
              color: '#ffffff',
              fontSize: 13,
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              cursor: 'pointer',
            }}
            onClick={() => setShowRegionDropdown((prev) => !prev)}
          >
            <span>{region.flag} {region.code}</span>
            <ChevronDown size={14} />
          </button>

          {showRegionDropdown && (
            <div
              style={{
                position: 'absolute',
                top: 36,
                right: 0,
                background: '#121418',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                borderRadius: 14,
                padding: 6,
                zIndex: 40,
                width: 170,
                boxShadow: '0 10px 30px rgba(0,0,0,0.8)',
              }}
            >
              {REGIONS.map((r) => (
                <button
                  key={r.code}
                  type="button"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    width: '100%',
                    padding: '8px 10px',
                    background: r.code === region.code ? 'rgba(255,255,255,0.1)' : 'transparent',
                    border: 'none',
                    color: '#ffffff',
                    fontSize: 12,
                    borderRadius: 8,
                    cursor: 'pointer',
                    textAlign: 'left',
                  }}
                  onClick={() => {
                    setRegion(r);
                    setShowRegionDropdown(false);
                  }}
                >
                  <span>{r.flag}</span>
                  <span>{r.code} ({r.country})</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Giant Crisp Balance Typography (from Image 6 & 10!) */}
      <div style={{ textAlign: 'center', padding: '10px 0 6px' }}>
        <div
          style={{
            fontSize: inputVal.length > 6 ? 44 : 58,
            fontWeight: 800,
            letterSpacing: '-0.03em',
            color: '#ffffff',
            lineHeight: 1,
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {isFiatMode ? region.symbol : ''}
          {inputVal}
          {!isFiatMode ? ' PXC' : ''}
        </div>

        <div
          style={{
            fontSize: 14,
            color: 'rgba(255, 255, 255, 0.55)',
            marginTop: 8,
            fontWeight: 500,
          }}
        >
          ≈ {fiatDisplay}
        </div>
      </div>

      {/* Quick Pills: MAX & USD ⇋ (from Image 6!) */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 8, margin: '14px 0 16px' }}>
        <button
          type="button"
          onClick={handleUseMax}
          style={{
            background: 'rgba(255, 255, 255, 0.08)',
            border: 'none',
            borderRadius: 18,
            padding: '6px 16px',
            color: '#ffffff',
            fontSize: 12,
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          MAX
        </button>
        <button
          type="button"
          onClick={() => setIsFiatMode((prev) => !prev)}
          style={{
            background: 'rgba(255, 255, 255, 0.08)',
            border: 'none',
            borderRadius: 18,
            padding: '6px 16px',
            color: '#ffffff',
            fontSize: 12,
            fontWeight: 700,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: 6,
          }}
        >
          <span>{isFiatMode ? 'PXC ⇋' : `${region.code} ⇋`}</span>
          <ArrowLeftRight size={12} />
        </button>
      </div>

      {/* Active Asset Card (from Image 6 & 9!) */}
      <div
        style={{
          background: 'rgba(255, 255, 255, 0.06)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: 18,
          padding: '12px 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 16,
          cursor: 'pointer',
        }}
        onClick={() => onFocus3D('square-coin')}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: '50%',
              background: 'radial-gradient(circle at 35% 30%, #f6de8c, #aa781c)',
              display: 'grid',
              placeItems: 'center',
              color: '#1a1405',
              fontWeight: 900,
              fontSize: 14,
            }}
          >
            P
          </div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: '#ffffff' }}>
              {selectedCurrency.name}
            </div>
            <div style={{ fontSize: 12, color: 'rgba(255, 255, 255, 0.45)' }}>
              {selectedCurrency.code} · Square-Bore
            </div>
          </div>
        </div>

        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: '#ffffff' }}>
            {selectedCurrency.balance.toLocaleString()} PXC
          </div>
          <div style={{ fontSize: 11, color: 'var(--gold-bright, #f1c40f)' }}>
            Tap to View 3D Specie
          </div>
        </div>
      </div>

      {/* 3×4 Numeric Keypad with Circular Touch Feedback (from Image 6 & 10!) */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 12,
          padding: '4px 6px 18px',
          flex: 1,
        }}
      >
        {['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', '⌫'].map((k) => (
          <button
            key={k}
            type="button"
            className="keypad-touch-btn"
            onClick={() => handleKeyTap(k)}
            style={{
              height: 52,
              borderRadius: 16,
              background: 'rgba(255, 255, 255, 0.04)',
              border: 'none',
              color: '#ffffff',
              fontSize: 22,
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.12s ease',
            }}
            onMouseDown={(e) => {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.18)';
              e.currentTarget.style.transform = 'scale(0.95)';
            }}
            onMouseUp={(e) => {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.04)';
              e.currentTarget.style.transform = 'none';
            }}
          >
            {k === '⌫' ? <Delete size={20} /> : k}
          </button>
        ))}
      </div>

      {/* Large Rounded White Pill Action Button: Continue (from Image 6 & 10!) */}
      <button
        type="button"
        style={{
          width: '100%',
          height: 50,
          borderRadius: 25,
          fontSize: 16,
          fontWeight: 800,
          background: '#ffffff',
          color: '#000000',
          border: 'none',
          cursor: 'pointer',
          boxShadow: '0 4px 20px rgba(255, 255, 255, 0.2)',
        }}
        onClick={() => onContinue(inputVal, fiatDisplay, selectedCurrency)}
      >
        Continue
      </button>
    </div>
  );
};
