import React, { useState } from 'react';
import { ArrowLeftRight, CreditCard, Eye, Layers, ShieldCheck, Sparkles, Wallet } from 'lucide-react';
import { CardShowcase } from './components/CardShowcase';
import { ConfirmTransactionSheet } from './components/ConfirmTransactionSheet';
import { DarkKeypadScreen } from './components/DarkKeypadScreen';
import { DarkSwapScreen } from './components/DarkSwapScreen';
import { ReferenceGalleryModal } from './components/ReferenceGalleryModal';
import { SpecieReserveList } from './components/SpecieReserveList';
import { CARDS, CURRENCIES } from './data/specieData';
import { SceneViewer } from './three/SceneViewer';
import type { CardModelItem, CurrencyItem, Model3DTarget, ViewMode } from './types';

export const App: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('keypad');
  const [modelTarget, setModelTarget] = useState<Model3DTarget>('square-coin');
  const [showConfirmSheet, setShowConfirmSheet] = useState(false);
  const [confirmData, setConfirmData] = useState<{ amount: string; fiat: string; asset: CurrencyItem }>({
    amount: '100',
    fiat: '$10.00',
    asset: CURRENCIES[0],
  });
  const [showReferences, setShowReferences] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3800);
  };

  const handleKeypadContinue = (amountStr: string, fiatStr: string, asset: CurrencyItem) => {
    setConfirmData({ amount: amountStr, fiat: fiatStr, asset });
    setShowConfirmSheet(true);
  };

  const handleTransactionSuccess = (summary: string) => {
    setShowConfirmSheet(false);
    showToast(summary);
  };

  return (
    <div className="app-container" style={{ display: 'flex', height: '100vh', width: '100vw', background: '#000000', overflow: 'hidden' }}>
      {/* Toast Notification */}
      {toastMessage && (
        <div
          style={{
            position: 'fixed',
            top: 20,
            left: '50%',
            transform: 'translateX(-50%)',
            background: '#ffffff',
            color: '#000000',
            padding: '10px 20px',
            borderRadius: 30,
            fontSize: 13,
            fontWeight: 800,
            zIndex: 200,
            boxShadow: '0 10px 30px rgba(0,0,0,0.8)',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <ShieldCheck size={18} color="#16a34a" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* LEFT COLUMN: Clean Dark Mobile / Financial UI (from Images 6, 9, 10, 11) */}
      <div
        className="left-financial-column"
        style={{
          width: '100%',
          maxWidth: 480,
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          borderRight: '1px solid rgba(255, 255, 255, 0.08)',
          background: '#000000',
          position: 'relative',
          flexShrink: 0,
        }}
      >
        {/* Navigation Header */}
        <header
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '14px 18px 10px',
            borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div
              style={{
                width: 28,
                height: 28,
                borderRadius: '50%',
                background: 'conic-gradient(from 0deg, #f5c542, #10b981, #ffffff, #f5c542)',
                display: 'grid',
                placeItems: 'center',
                padding: 2,
              }}
            >
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: '50%',
                  background: '#0a0a0a',
                  color: '#f5c542',
                  display: 'grid',
                  placeItems: 'center',
                  fontWeight: 900,
                  fontSize: 12,
                }}
              >
                P
              </div>
            </div>
            <span style={{ fontSize: 13, fontWeight: 900, letterSpacing: '0.1em', color: '#ffffff' }}>
              PIXEL RESERVE
            </span>
          </div>

          <button
            type="button"
            style={{
              background: 'rgba(255, 255, 255, 0.06)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              borderRadius: 16,
              padding: '4px 10px',
              fontSize: 11,
              fontWeight: 700,
              color: '#ffffff',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 5,
            }}
            onClick={() => setShowReferences(true)}
          >
            <Eye size={12} />
            <span>References</span>
          </button>
        </header>

        {/* View Mode Tabs: Keypad | Swap | Reserves | Cards */}
        <div
          style={{
            display: 'flex',
            padding: '8px 12px',
            gap: 6,
            borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
            background: 'rgba(255, 255, 255, 0.02)',
          }}
        >
          <button
            type="button"
            className={`nav-mode-btn ${viewMode === 'keypad' ? 'active' : ''}`}
            onClick={() => setViewMode('keypad')}
          >
            Keypad
          </button>
          <button
            type="button"
            className={`nav-mode-btn ${viewMode === 'swap' ? 'active' : ''}`}
            onClick={() => setViewMode('swap')}
          >
            Swap
          </button>
          <button
            type="button"
            className={`nav-mode-btn ${viewMode === 'reserves' ? 'active' : ''}`}
            onClick={() => setViewMode('reserves')}
          >
            Reserves
          </button>
          <button
            type="button"
            className={`nav-mode-btn ${viewMode === 'cards' ? 'active' : ''}`}
            onClick={() => setViewMode('cards')}
          >
            Cards
          </button>
        </div>

        {/* Dynamic Screen View */}
        <main style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          {viewMode === 'keypad' && (
            <DarkKeypadScreen
              onContinue={handleKeypadContinue}
              onFocus3D={(t) => setModelTarget(t)}
            />
          )}

          {viewMode === 'swap' && (
            <DarkSwapScreen onNotify={showToast} />
          )}

          {viewMode === 'reserves' && (
            <SpecieReserveList onSelectModel={(t) => setModelTarget(t)} />
          )}

          {viewMode === 'cards' && (
            <CardShowcase
              onSelectModel={(t) => setModelTarget(t)}
              onSelectCard={(c) => {
                showToast(`Selected ${c.name} (${c.finish}).`);
              }}
            />
          )}
        </main>
      </div>

      {/* RIGHT COLUMN: Live Interactive 3D WebGL Canvas */}
      <div className="right-3d-column" style={{ flex: 1, height: '100%', position: 'relative', background: '#050608' }}>
        <SceneViewer
          target={modelTarget}
          onSelectTarget={(t) => setModelTarget(t)}
        />
      </div>

      {/* Slide-up Confirm Transaction Sheet (from Image 11!) */}
      {showConfirmSheet && (
        <ConfirmTransactionSheet
          amountStr={confirmData.amount}
          fiatStr={confirmData.fiat}
          asset={confirmData.asset}
          onClose={() => setShowConfirmSheet(false)}
          onSuccess={handleTransactionSuccess}
        />
      )}

      {/* Reference Gallery Modal */}
      {showReferences && (
        <ReferenceGalleryModal onClose={() => setShowReferences(false)} />
      )}
    </div>
  );
};
