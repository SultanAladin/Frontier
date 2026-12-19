import React from 'react';
import { CheckCircle2, Copy, Download, ExternalLink, ShieldCheck, X } from 'lucide-react';
import { SOURCE_IMAGE_BY_FILENAME, type SourceImageDef } from '../data/sourceImages';

export interface ReceiptData {
  title: string;
  subtitle: string;
  amountPxc?: number;
  fiatAmount?: string;
  badge?: string;
  proofImageFilename: string;
  txHash: string;
  timestamp: string;
  details: { label: string; value: string }[];
}

interface TransactionReceiptModalProps {
  receipt: ReceiptData | null;
  onClose: () => void;
  onInspectImage?: (img: SourceImageDef) => void;
}

export const TransactionReceiptModal: React.FC<TransactionReceiptModalProps> = ({
  receipt,
  onClose,
  onInspectImage,
}) => {
  if (!receipt) return null;

  const proofImg = SOURCE_IMAGE_BY_FILENAME[receipt.proofImageFilename] || null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div
        className="modal-card"
        style={{ maxWidth: 480, width: '92vw', maxHeight: '90vh', overflowY: 'auto' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-head" style={{ paddingBottom: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div
              style={{
                width: 28,
                height: 28,
                borderRadius: '50%',
                background: 'rgba(28, 224, 140, 0.18)',
                color: 'var(--jade)',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <ShieldCheck size={16} />
            </div>
            <div>
              <h4 style={{ margin: 0, fontSize: 15, fontWeight: 800 }}>{receipt.title}</h4>
              <div style={{ fontSize: 11, color: 'var(--text-dim)' }}>{receipt.subtitle}</div>
            </div>
          </div>
          <button type="button" className="icon-circle" onClick={onClose}>
            <X size={15} />
          </button>
        </div>

        {/* Verifiable Settlement Proof Image */}
        {proofImg && (
          <div
            style={{
              borderRadius: 10,
              overflow: 'hidden',
              background: '#040507',
              border: '1px solid var(--border-subtle)',
              marginBottom: 12,
              position: 'relative',
            }}
          >
            <img
              src={proofImg.path}
              alt={proofImg.title}
              style={{ width: '100%', maxHeight: 180, objectFit: 'cover', display: 'block' }}
            />
            <div
              style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                padding: '6px 10px',
                background: 'linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.85) 100%)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span style={{ fontSize: 10, color: 'var(--gold-bright)', fontWeight: 700 }}>
                {proofImg.title}
              </span>
              <span style={{ fontSize: 9.5, color: '#f5f6f8', fontFamily: 'var(--font-mono)' }}>
                {proofImg.filename}
              </span>
            </div>
          </div>
        )}

        {/* Amount & Summary Box */}
        {(receipt.amountPxc !== undefined || receipt.fiatAmount) && (
          <div
            style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 10,
              padding: '12px 14px',
              marginBottom: 12,
              textAlign: 'center',
            }}
          >
            {receipt.amountPxc !== undefined && (
              <div style={{ fontSize: 22, fontWeight: 800, color: 'var(--gold-bright)' }}>
                {receipt.amountPxc > 0 ? `+${receipt.amountPxc}` : receipt.amountPxc} PXC
              </div>
            )}
            {receipt.fiatAmount && (
              <div style={{ fontSize: 12, color: 'var(--text-dim)', marginTop: 2 }}>
                Equivalent: <strong>{receipt.fiatAmount}</strong>
              </div>
            )}
            {receipt.badge && (
              <span className="tag ok" style={{ marginTop: 6, display: 'inline-block' }}>
                {receipt.badge}
              </span>
            )}
          </div>
        )}

        {/* Transaction Details Ledger */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 7,
            background: 'rgba(255,255,255,0.02)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 8,
            padding: 10,
            fontSize: 11.5,
            marginBottom: 14,
          }}
        >
          {receipt.details.map((d, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
              <span style={{ color: 'var(--text-muted)' }}>{d.label}</span>
              <strong style={{ color: '#f5f6f8', textAlign: 'right' }}>{d.value}</strong>
            </div>
          ))}
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: 6, display: 'flex', justifyContent: 'space-between', gap: 10 }}>
            <span style={{ color: 'var(--text-muted)' }}>Tx Hash</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--text-dim)' }}>
              {receipt.txHash}
            </span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
            <span style={{ color: 'var(--text-muted)' }}>Settlement Time</span>
            <span style={{ fontSize: 10.5, color: 'var(--text-dim)' }}>
              {receipt.timestamp}
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <button
            type="button"
            className="pill-btn-white"
            style={{ flex: 1, height: 34, fontSize: 12 }}
            onClick={onClose}
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
