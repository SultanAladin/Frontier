import React, { useState } from 'react';
import { ArrowLeftRight, ChevronDown, Delete } from 'lucide-react';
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
  const pxcAmount = isFiatMode ? num / (100 * region.cornPricePerUnit) : num;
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
        padding: '20px 24px',
        boxSizing: 'border-box',
        width: '100%',
        maxWidth: 420,
        margin: '0 auto',
        position: 'relative',
        justifyContent: 'space-between',
      }}
    >
      {/* Top Header with Back Arrow and Currency Picker (from Image 6 & 10) */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <button
          type="button"
          style={{
            background: 'transparent',
            border: 'none',
            color: '#ffffff',
            fontSize: 22,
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
              border: '1px solid rgba(255, 255, 255, 0.14)',
              borderRadius: 20,
              padding: '6px 14px',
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
                top: 40,
                right: 0,
                background: '#121418',
                border: '1px solid rgba(255, 255, 255, 0.16)',
                borderRadius: 16,
                padding: 6,
                zIndex: 50,
                width: 180,
                boxShadow: '0 12px 35px rgba(0,0,0,0.9)',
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
                    padding: '8px 12px',
                    background: r.code === region.code ? 'rgba(255,255,255,0.12)' : 'transparent',
                    border: 'none',
                    color: '#ffffff',
                    fontSize: 12,
                    borderRadius: 10,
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

      {/* Giant Crisp Balance Typography (from Image 6 & 10) */}
      <div style={{ textAlign: 'center', padding: '12px 0 8px' }}>
        <div
          style={{
            fontSize: inputVal.length > 6 ? 42 : 56,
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

      {/* Quick Pills: MAX & USD ⇋ (from Image 6 & 10) */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 8, margin: '8px 0 14px' }}>
        <button
          type="button"
          onClick={handleUseMax}
          style={{
            background: 'rgba(255, 255, 255, 0.08)',
            border: 'none',
            borderRadius: 18,
            padding: '6px 18px',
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
            padding: '6px 18px',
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

      {/* Active Asset Card (from Image 6 & 9) */}
      <div
        style={{
          background: 'rgba(255, 255, 255, 0.05)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: 20,
          padding: '12px 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 14,
          cursor: 'pointer',
        }}
        onClick={() => onFocus3D('square-coin')}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: '50%',
              background: 'radial-gradient(circle at 35% 30%, #f6de8c, #aa781c)',
              display: 'grid',
              placeItems: 'center',
              color: '#1a1405',
              fontWeight: 900,
              fontSize: 15,
            }}
          >
            P
          </div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: '#ffffff' }}>
              {selectedCurrency.name}
            </div>
            <div style={{ fontSize: 12, color: 'rgba(255, 255, 255, 0.45)' }}>
              {selectedCurrency.code} · Pierced Specie
            </div>
          </div>
        </div>

        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: '#ffffff' }}>
            {selectedCurrency.balance.toLocaleString()} PXC
          </div>
          <div style={{ fontSize: 11, color: '#f1c40f', fontWeight: 600 }}>
            Inspect 3D Specie
          </div>
        </div>
      </div>

      {/* Circular Touch Keypad Grid (from Image 10: videoframe_1324.png!) */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 12,
          padding: '4px 6px 14px',
        }}
      >
        {['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', '⌫'].map((k) => (
          <button
            key={k}
            type="button"
            className="round-keypad-btn"
            onClick={() => handleKeyTap(k)}
          >
            {k === '⌫' ? <Delete size={22} /> : k}
          </button>
        ))}
      </div>

      {/* Large White Pill Action Button: Continue (from Image 6 & 10) */}
      <button
        type="button"
        className="continue-pill-btn"
        onClick={() => onContinue(inputVal, fiatDisplay, selectedCurrency)}
      >
        Continue
      </button>
    </div>
  );
};
