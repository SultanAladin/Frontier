import React from 'react';
import { ExternalLink, X } from 'lucide-react';

interface ReferenceGalleryModalProps {
  onClose: () => void;
}

const USER_REFERENCES = [
  {
    file: '9a64b8ea94c737b412413a04b0f7a5df.jpg',
    title: 'Chinese Square-Bore Coin',
    note: 'Authentic pierced brass cash coin (雍正通寶, Yongzheng Tongbao) with raised rim, stippled ground, and twin dragons.',
  },
  {
    file: '70aec7cae632591432759410d0515cf1.jpg',
    title: 'Hex Credit Ingot Stacks',
    note: 'Elongated chamfered hexagonal credit ingots in Copper, Titanium/Silver, and Gold with NU17K insignia.',
  },
  {
    file: '2849d4800f04ed9eed999c71bbeedbee.jpg',
    title: '24K Gold Foil Note',
    note: 'MetalMark 500 Au 79 24 Karat Gold 999 Pure bullion note with sacred geometry and microtext.',
  },
  {
    file: '82447deb057ecda6b5b463ef041a2a69.jpg',
    title: 'Vertical Luxury Cards',
    note: 'Vertical portrait format with top-center EMV chip, minimal chevron logo in Brushed Gold and Matte Black.',
  },
  {
    file: '5127115f74fa18c6e2e237a191210acf.jpg',
    title: 'Holographic Proof Coin',
    note: 'Porto Cartier Bank style proof coin with reeded edge and iridescent thin-film rainbow sheen.',
  },
  {
    file: '35181871a068dbc35385bc922cb1ae94.jpg',
    title: 'Dark Financial Mobile UI',
    note: 'Ultra-clean OLED dark UI with bold balance typography, numeric keypad, and swap review sheet.',
  },
  {
    file: 'b55e0743309c19de781a2ee0b7f43a70.jpg',
    title: 'Conical Brushed Metal Cards',
    note: 'Revolut-style radial anisotropic brushed metal cards in Titanium, Gold, and Rose on architectural steps.',
  },
  {
    file: 'e8308d0328788c65f2fa1edf3a5c10be.jpg',
    title: 'AzerGold 999.9 Proof Coin',
    note: '20g 2025 fine gold proof coin with deep mirror field, frosted raised relief, and stepped concentric rim.',
  },
  {
    file: 'videoframe_1324.png',
    title: 'Numeric Keypad Interaction',
    note: 'Keypad touch feedback, large amount typography, and continue action pill button.',
  },
  {
    file: 'videoframe_2692.png',
    title: 'Confirm Transaction Sheet',
    note: 'Ledger breakdown, fee estimate, network speed, and biometric Face ID confirm pill button.',
  },
];

export const ReferenceGalleryModal: React.FC<ReferenceGalleryModalProps> = ({ onClose }) => {
  return (
    <div
      className="modal-backdrop"
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0, 0, 0, 0.85)',
        backdropFilter: 'blur(16px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 110,
        padding: 20,
      }}
      onClick={onClose}
    >
      <div
        className="modal-card"
        style={{
          width: '100%',
          maxWidth: 820,
          maxHeight: '88vh',
          background: '#0d0f14',
          borderRadius: 24,
          border: '1px solid rgba(255, 255, 255, 0.14)',
          padding: '24px 24px 28px',
          boxSizing: 'border-box',
          color: '#ffffff',
          overflowY: 'auto',
          boxShadow: '0 25px 70px rgba(0, 0, 0, 0.95)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <div>
            <h2 style={{ margin: '0 0 4px', fontSize: 20, fontWeight: 800 }}>Design References</h2>
            <p style={{ margin: 0, fontSize: 12, color: 'rgba(255, 255, 255, 0.5)' }}>
              All 3D models, textures, and dark mobile UI screens are built strictly to match these 11 assets.
            </p>
          </div>

          <button
            type="button"
            style={{
              width: 32,
              height: 32,
              borderRadius: '50%',
              background: 'rgba(255, 255, 255, 0.08)',
              border: 'none',
              color: '#ffffff',
              display: 'grid',
              placeItems: 'center',
              cursor: 'pointer',
            }}
            onClick={onClose}
          >
            <X size={16} />
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 16 }}>
          {USER_REFERENCES.map((ref) => (
            <div
              key={ref.file}
              style={{
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: 16,
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div style={{ height: 160, background: '#000000', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                <img
                  src={`/UserReferences/${ref.file}`}
                  alt={ref.title}
                  style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                  loading="lazy"
                />
              </div>

              <div style={{ padding: '12px 14px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <div style={{ fontSize: 13, fontWeight: 800, color: '#ffffff', marginBottom: 4 }}>
                  {ref.title}
                </div>
                <div style={{ fontSize: 11, color: 'rgba(255, 255, 255, 0.5)', lineHeight: 1.4 }}>
                  {ref.note}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
