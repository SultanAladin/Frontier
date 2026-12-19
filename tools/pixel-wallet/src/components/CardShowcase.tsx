import React from 'react';
import { CreditCard, Eye, Shield, Zap } from 'lucide-react';
import { CARDS } from '../data/specieData';
import type { CardModelItem, Model3DTarget } from '../types';

interface CardShowcaseProps {
  onSelectModel: (target: Model3DTarget) => void;
  onSelectCard: (card: CardModelItem) => void;
}

export const CardShowcase: React.FC<CardShowcaseProps> = ({ onSelectModel, onSelectCard }) => {
  return (
    <div
      className="dark-card-showcase"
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
        <h1 style={{ margin: '0 0 6px', fontSize: 22, fontWeight: 800 }}>Subscription Cards</h1>
        <p style={{ margin: 0, fontSize: 12, color: 'rgba(255, 255, 255, 0.5)' }}>
          Tactile luxury metal finishes with tiered server privileges and purchasing rights.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {CARDS.map((card) => {
          const isPortrait = card.orientation === 'portrait';
          const target: Model3DTarget = isPortrait ? 'vertical-cards' : 'radial-cards';

          return (
            <div
              key={card.id}
              style={{
                background: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: 20,
                padding: '16px 18px',
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
                cursor: 'pointer',
              }}
              onClick={() => {
                onSelectCard(card);
                onSelectModel(target);
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div style={{ fontSize: 16, fontWeight: 800, color: '#ffffff' }}>{card.name}</div>
                  <div style={{ fontSize: 12, color: 'rgba(255, 255, 255, 0.45)', marginTop: 2 }}>
                    {card.finish} · {card.orientation}
                  </div>
                </div>

                <div
                  style={{
                    background: 'rgba(255, 255, 255, 0.08)',
                    borderRadius: 12,
                    padding: '4px 10px',
                    fontSize: 12,
                    fontWeight: 700,
                  }}
                >
                  {card.monthlyDuesPxc > 0 ? `${card.monthlyDuesPxc} PXC/mo` : 'Free Tier'}
                </div>
              </div>

              <p style={{ margin: 0, fontSize: 11.5, color: 'rgba(255, 255, 255, 0.7)', lineHeight: 1.4 }}>
                {card.perkDescription}
              </p>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 4, paddingTop: 8, borderTop: '1px solid rgba(255, 255, 255, 0.06)' }}>
                <span style={{ fontSize: 11, color: 'rgba(255, 255, 255, 0.45)' }}>
                  Limit: {card.dailySpendLimit.toLocaleString()} PXC/day
                </span>

                <button
                  type="button"
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: '#eab308',
                    fontSize: 12,
                    fontWeight: 700,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4,
                  }}
                >
                  <Eye size={12} />
                  <span>View 3D Model</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
