import React from 'react';
import { Clock, Info, ScanFace, Wallet, X } from 'lucide-react';
import type { CurrencyItem } from '../types';

interface ConfirmTransactionSheetProps {
  amountStr: string;
  fiatStr: string;
  asset: CurrencyItem;
  onClose: () => void;
  onSuccess: (receiptSummary: string) => void;
}

export const ConfirmTransactionSheet: React.FC<ConfirmTransactionSheetProps> = ({
  amountStr,
  fiatStr,
  asset,
  onClose,
  onSuccess,
}) => {
  const handleConfirm = () => {
    onSuccess(`Transferred ${amountStr} ${asset.code} (${fiatStr}) successfully.`);
  };

  return (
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
      onClick={onClose}
    >
      <div
        className="modal-card"
        style={{
          width: '100%',
          maxWidth: 440,
          background: '#0c0e12',
          borderTopLeftRadius: 28,
          borderTopRightRadius: 28,
          border: '1px solid rgba(255, 255, 255, 0.12)',
          borderBottom: 'none',
          padding: '24px 22px 32px',
          boxSizing: 'border-box',
          color: '#ffffff',
          boxShadow: '0 -20px 60px rgba(0, 0, 0, 0.9)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Wallet Icon Header (from Image 11!) */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 14,
              background: 'rgba(255, 255, 255, 0.08)',
              display: 'grid',
              placeItems: 'center',
              color: '#ffffff',
            }}
          >
            <Wallet size={22} />
          </div>

          <button
            type="button"
            style={{
              width: 32,
              height: 32,
              borderRadius: '50%',
              background: 'rgba(255, 255, 255, 0.06)',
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

        {/* Title: Confirm transaction to John Smith (from Image 11!) */}
        <h2 style={{ margin: '0 0 24px', fontSize: 22, fontWeight: 800, letterSpacing: '-0.02em', color: '#ffffff' }}>
          Confirm transaction to John Smith
        </h2>

        {/* Ledger Key-Value Breakdown (from Image 11!) */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 14, color: 'rgba(255, 255, 255, 0.55)' }}>Total Value</span>
            <span style={{ fontSize: 16, fontWeight: 800, color: '#ffffff' }}>{fiatStr}</span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 14, color: 'rgba(255, 255, 255, 0.55)' }}>Send {asset.code}</span>
            <span style={{ fontSize: 16, fontWeight: 800, color: '#ffffff', display: 'flex', alignItems: 'center', gap: 4 }}>
              <span>♦</span>
              <span>{amountStr} {asset.code}</span>
            </span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 14, color: 'rgba(255, 255, 255, 0.55)' }}>From</span>
            <span style={{ fontSize: 14, fontWeight: 700, color: '#ffffff', display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ width: 14, height: 14, borderRadius: '50%', background: '#eab308', display: 'inline-block' }} />
              <span>Jane Doe · Aurum Vertical (•••• 8421)</span>
            </span>
          </div>
        </div>

        {/* Side-by-Side Fee Estimate & Speed Cards (Exact Image 11 layout!) */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 20 }}>
          {/* Fee Card */}
          <div
            style={{
              background: 'rgba(255, 255, 255, 0.04)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: 16,
              padding: '12px 14px',
            }}
          >
            <div style={{ fontSize: 16, fontWeight: 800, color: '#ffffff' }}>$0.00</div>
            <div style={{ fontSize: 11, color: 'rgba(255, 255, 255, 0.45)', marginTop: 2, display: 'flex', alignItems: 'center', gap: 4 }}>
              <span>Fee Estimate</span>
              <Info size={11} />
            </div>
          </div>

          {/* Speed Card */}
          <div
            style={{
              background: 'rgba(255, 255, 255, 0.04)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: 16,
              padding: '12px 14px',
            }}
          >
            <div style={{ fontSize: 16, fontWeight: 800, color: '#ffffff' }}>Instant</div>
            <div style={{ fontSize: 11, color: 'rgba(255, 255, 255, 0.45)', marginTop: 2, display: 'flex', alignItems: 'center', gap: 4 }}>
              <span>~ 0.2 Secs</span>
              <Clock size={11} />
            </div>
          </div>
        </div>

        {/* Disclaimer Text (from Image 11!) */}
        <p style={{ fontSize: 11, color: 'rgba(255, 255, 255, 0.45)', textAlign: 'center', margin: '0 0 20px', lineHeight: 1.45 }}>
          Review the above before confirming. Once made, your transaction is irreversible.
        </p>

        {/* Big White Pill Button with Biometric Scan Icon (from Image 11!) */}
        <button
          type="button"
          style={{
            width: '100%',
            height: 52,
            borderRadius: 26,
            background: '#ffffff',
            color: '#000000',
            fontSize: 16,
            fontWeight: 800,
            border: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            cursor: 'pointer',
            boxShadow: '0 4px 24px rgba(255, 255, 255, 0.25)',
          }}
          onClick={handleConfirm}
        >
          <ScanFace size={20} />
          <span>Confirm</span>
        </button>
      </div>
    </div>
  );
};
