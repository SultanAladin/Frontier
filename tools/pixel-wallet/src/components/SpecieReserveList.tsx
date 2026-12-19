import React from 'react';
import { Eye, ShieldCheck, Sparkles } from 'lucide-react';
import { CURRENCIES, REGIONS, pxcToFiat } from '../data/specieData';
import type { CurrencyItem, Model3DTarget } from '../types';

interface SpecieReserveListProps {
  onSelectModel: (target: Model3DTarget) => void;
}

export const SpecieReserveList: React.FC<SpecieReserveListProps> = ({ onSelectModel }) => {
  const defaultRegion = REGIONS[1]; // USD

  const getTargetForCurrency = (item: CurrencyItem): Model3DTarget => {
    if (item.category === 'coin') return 'square-coin';
    if (item.category === 'ingot') return 'hex-ingots';
    if (item.category === 'foil') return 'gold-foil';
    if (item.category === 'proof') return 'proof-coin';
    return 'square-coin';
  };

  return (
    <div
      className="dark-reserve-list"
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
        overflowY: 'auto',
      }}
    >
      <div style={{ marginBottom: 18 }}>
        <h1 style={{ margin: '0 0 6px', fontSize: 22, fontWeight: 800 }}>Specie Reserves</h1>
        <p style={{ margin: 0, fontSize: 12, color: 'rgba(255, 255, 255, 0.5)' }}>
          Fixed-peg convertible assets pegged to international corn purchasing power (~100 units/PXC).
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {CURRENCIES.map((c) => {
          const fiatVal = pxcToFiat(c.balance * c.ratioToPxc, defaultRegion);
          const target = getTargetForCurrency(c);

          return (
            <div
              key={c.code}
              style={{
                background: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: 18,
                padding: '14px 16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                cursor: 'pointer',
                transition: 'all 0.15s ease',
              }}
              onClick={() => onSelectModel(target)}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: '50%',
                    background: c.color,
                    color: '#000000',
                    fontWeight: 900,
                    fontSize: 13,
                    display: 'grid',
                    placeItems: 'center',
                    boxShadow: `0 0 14px ${c.color}44`,
                  }}
                >
                  {c.code[0]}
                </div>

                <div>
                  <div style={{ fontSize: 14, fontWeight: 800, color: '#ffffff' }}>{c.name}</div>
                  <div style={{ fontSize: 11, color: 'rgba(255, 255, 255, 0.45)', marginTop: 2 }}>
                    {c.balance.toLocaleString()} {c.unit} · 1 {c.code} = {c.ratioToPxc} PXC
                  </div>
                </div>
              </div>

              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 14, fontWeight: 800, color: '#ffffff' }}>{fiatVal}</div>
                <div style={{ fontSize: 11, color: 'var(--gold-bright, #f1c40f)', display: 'flex', alignItems: 'center', gap: 4, justifyContent: 'flex-end', marginTop: 2 }}>
                  <Eye size={11} />
                  <span>Inspect 3D</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
