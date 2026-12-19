import React, { useState } from 'react';
import {
  CheckCircle,
  ExternalLink,
  Eye,
  FileCheck,
  FolderOpen,
  Gauge,
  Layers,
  LineChart,
  Search,
  ShieldCheck,
  Sparkles,
  Swords,
  X,
  type LucideIcon,
} from 'lucide-react';
import {
  SOURCE_IMAGES,
  type ImageCategory,
  type SourceImageDef,
} from '../data/sourceImages';

interface SourceImagesGalleryModalProps {
  open: boolean;
  onClose: () => void;
  initialCategory?: ImageCategory | 'ALL';
  onJumpToFeature?: (feature: string) => void;
}

const CATEGORY_TABS: { id: ImageCategory | 'ALL'; label: string; count: number; icon: LucideIcon }[] = [
  { id: 'ALL', label: 'All Archives', count: 48, icon: Layers },
  { id: 'Telemetry', label: 'Telemetry', count: 14, icon: LineChart },
  { id: 'Confirmations', label: 'Receipts & Proofs', count: 11, icon: ShieldCheck },
  { id: 'General UI', label: 'Cockpit & UI', count: 10, icon: Gauge },
  { id: 'Project Browser', label: 'Card Deeds', count: 5, icon: FileCheck },
  { id: 'Folder UI', label: 'Vault Trees', count: 4, icon: FolderOpen },
  { id: 'Online UI', label: 'Match Lobbies', count: 3, icon: Swords },
  { id: 'HMI', label: 'Vehicle HMI', count: 1, icon: Sparkles },
];

export const SourceImagesGalleryModal: React.FC<SourceImagesGalleryModalProps> = ({
  open,
  onClose,
  initialCategory = 'ALL',
  onJumpToFeature,
}) => {
  const [activeCat, setActiveCat] = useState<ImageCategory | 'ALL'>(initialCategory);
  const [search, setSearch] = useState('');
  const [selectedImage, setSelectedImage] = useState<SourceImageDef | null>(null);

  if (!open) return null;

  const filtered = SOURCE_IMAGES.filter((img) => {
    if (activeCat !== 'ALL' && img.category !== activeCat) return false;
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      img.title.toLowerCase().includes(q) ||
      img.caption.toLowerCase().includes(q) ||
      img.category.toLowerCase().includes(q) ||
      img.functionalRole.toLowerCase().includes(q) ||
      img.filename.toLowerCase().includes(q)
    );
  });

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div
        className="modal-card"
        style={{ maxWidth: 940, width: '95vw', maxHeight: '90vh', display: 'flex', flexDirection: 'column' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="modal-head" style={{ borderBottom: '1px solid var(--border-subtle)', paddingBottom: 14 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span className="tag gold" style={{ fontSize: 11, padding: '2px 8px' }}>
                48 AUTHENTIC ASSETS
              </span>
              <h3 style={{ fontSize: 17, fontWeight: 800, margin: 0 }}>Design &amp; Telemetry Archives</h3>
            </div>
            <p style={{ fontSize: 12, color: 'var(--text-dim)', margin: '4px 0 0' }}>
              Every provided UI blueprint, confirmation receipt, HMI cluster, and telemetry graph integrated across the wallet.
            </p>
          </div>
          <button type="button" className="icon-circle" onClick={onClose} aria-label="Close">
            <X size={16} />
          </button>
        </div>

        {/* Filter Bar & Search */}
        <div style={{ display: 'flex', gap: 10, padding: '12px 0 8px', alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', flex: '1 1 200px' }}>
            <Search size={14} style={{ position: 'absolute', left: 11, top: 11, color: 'var(--text-muted)' }} />
            <input
              type="text"
              placeholder="Search all 48 archives..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                width: '100%',
                padding: '7px 12px 7px 32px',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 8,
                color: '#fff',
                fontSize: 12,
              }}
            />
          </div>

          <div style={{ display: 'flex', gap: 6, overflowX: 'auto', paddingBottom: 2, flexWrap: 'wrap' }}>
            {CATEGORY_TABS.map((tab) => {
              const active = activeCat === tab.id;
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveCat(tab.id)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                    padding: '5px 10px',
                    borderRadius: 20,
                    fontSize: 11,
                    fontWeight: 600,
                    background: active ? 'var(--gold-bright)' : 'rgba(255,255,255,0.06)',
                    color: active ? '#000' : 'var(--text-dim)',
                    border: 'none',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease',
                  }}
                >
                  <Icon size={12} />
                  <span>{tab.label}</span>
                  <span
                    style={{
                      background: active ? 'rgba(0,0,0,0.2)' : 'rgba(255,255,255,0.1)',
                      borderRadius: 10,
                      padding: '1px 5px',
                      fontSize: 10,
                    }}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid of Images */}
        <div
          style={{
            flex: 1,
            overflowY: 'auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
            gap: 12,
            padding: '8px 2px 14px',
          }}
        >
          {filtered.map((img) => (
            <div
              key={img.id}
              onClick={() => setSelectedImage(img)}
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 10,
                overflow: 'hidden',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                transition: 'transform 0.15s ease, border-color 0.15s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.borderColor = 'var(--gold-bright)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'none';
                e.currentTarget.style.borderColor = 'var(--border-subtle)';
              }}
            >
              <div
                style={{
                  height: 120,
                  background: '#090a0d',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <img
                  src={img.path}
                  alt={img.title}
                  loading="lazy"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                  }}
                />
                <span
                  style={{
                    position: 'absolute',
                    top: 6,
                    right: 6,
                    background: 'rgba(0,0,0,0.75)',
                    backdropFilter: 'blur(4px)',
                    color: '#f5f6f8',
                    fontSize: 9.5,
                    fontFamily: 'var(--font-mono)',
                    padding: '2px 6px',
                    borderRadius: 4,
                  }}
                >
                  {img.width}×{img.height}
                </span>
                <span
                  style={{
                    position: 'absolute',
                    bottom: 6,
                    left: 6,
                    background: 'rgba(217, 181, 99, 0.25)',
                    color: 'var(--gold-bright)',
                    border: '1px solid rgba(217, 181, 99, 0.4)',
                    fontSize: 9,
                    fontWeight: 700,
                    padding: '1px 5px',
                    borderRadius: 4,
                  }}
                >
                  {img.category}
                </span>
              </div>

              <div style={{ padding: '8px 10px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <div style={{ fontSize: 11.5, fontWeight: 700, color: '#f5f6f8', lineHeight: 1.3 }}>
                  {img.title}
                </div>
                <div
                  style={{
                    fontSize: 10,
                    color: 'var(--text-dim)',
                    marginTop: 3,
                    lineHeight: 1.3,
                    flex: 1,
                  }}
                >
                  {img.functionalRole}
                </div>
                <div
                  style={{
                    fontSize: 9.5,
                    fontFamily: 'var(--font-mono)',
                    color: 'var(--text-muted)',
                    marginTop: 6,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {img.filename}
                </div>
              </div>
            </div>
          ))}

          {filtered.length === 0 && (
            <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '40px 20px', color: 'var(--text-dim)' }}>
              No archives found matching "{search}".
            </div>
          )}
        </div>

        {/* Selected Image Full Inspector Modal */}
        {selectedImage && (
          <div
            className="modal-backdrop"
            style={{ zIndex: 1000 }}
            onClick={() => setSelectedImage(null)}
          >
            <div
              className="modal-card"
              style={{ maxWidth: 720, width: '92vw', maxHeight: '88vh', display: 'flex', flexDirection: 'column' }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-head">
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span className="tag gold">{selectedImage.category}</span>
                    <h4 style={{ margin: 0, fontSize: 15, fontWeight: 800 }}>{selectedImage.title}</h4>
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-dim)', marginTop: 2 }}>
                    Role: <strong style={{ color: '#fff' }}>{selectedImage.functionalRole}</strong>
                  </div>
                </div>
                <button type="button" className="icon-circle" onClick={() => setSelectedImage(null)}>
                  <X size={15} />
                </button>
              </div>

              <div
                style={{
                  maxHeight: '52vh',
                  overflowY: 'auto',
                  background: '#040507',
                  borderRadius: 8,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: 8,
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <img
                  src={selectedImage.path}
                  alt={selectedImage.title}
                  style={{ maxWidth: '100%', maxHeight: '48vh', objectFit: 'contain', borderRadius: 6 }}
                />
              </div>

              <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
                <p style={{ fontSize: 12, color: 'var(--text-dim)', margin: 0, lineHeight: 1.4 }}>
                  {selectedImage.caption}
                </p>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
                    gap: 8,
                    background: 'rgba(255,255,255,0.03)',
                    padding: 8,
                    borderRadius: 6,
                    fontSize: 11,
                  }}
                >
                  <div>
                    <span style={{ color: 'var(--text-muted)' }}>Resolution: </span>
                    <strong>{selectedImage.width} × {selectedImage.height} px</strong>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-muted)' }}>Category: </span>
                    <strong>{selectedImage.category}</strong>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-muted)' }}>File: </span>
                    <strong style={{ fontFamily: 'var(--font-mono)' }}>{selectedImage.filename}</strong>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-muted)' }}>Status: </span>
                    <span style={{ color: 'var(--jade)', fontWeight: 700 }}>✓ Verified Asset</span>
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 4 }}>
                  <button
                    type="button"
                    className="pill-btn-white"
                    style={{ fontSize: 11.5, padding: '0 14px', height: 32 }}
                    onClick={() => setSelectedImage(null)}
                  >
                    Close Inspector
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
