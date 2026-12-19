import React, { useState } from 'react';
import {
  CreditCard,
  Lock,
  Plus,
  RotateCw,
  Shield,
  Sparkles,
  Vault,
  Wallet,
  Zap,
} from 'lucide-react';
import { CARDS, CARD_MAP, type CardDef, type CardId } from '../data/cards';
import { CURRENCIES, CURRENCY_MAP, breakdownVaultHolding, type CurrencyId } from '../data/currencies';
import { formatFiat, formatPxc, formatQty, getPxcUnitFiat, pxcToFiat } from '../data/regions';
import { useWallet } from '../state/walletStore';
import { CurrencyIcon } from './CurrencyIcon';
import type { SheetRequest } from './SplitPaySheet';

interface PhysicalWalletViewProps {
  onOpenSheet: (req: SheetRequest) => void;
  onSelectCard: (id: CardId) => void;
  onInspectCurrency: (id: CurrencyId) => void;
  onOpenVault: () => void;
  onOpenCards: () => void;
}

export type WalletSkin = 'onyx-leather' | 'cognac-calfskin' | 'carbon-weave' | 'navy-bridle' | 'titanium-frame';

interface WalletSkinDef {
  id: WalletSkin;
  name: string;
  textureBg: string;
  stitchingColor: string;
  accentBadge: string;
  hardware: string;
}

const WALLET_SKINS: Record<WalletSkin, WalletSkinDef> = {
  'onyx-leather': {
    id: 'onyx-leather',
    name: 'Onyx Pebbled Leather',
    textureBg: 'radial-gradient(circle at 30% 20%, #1e222b 0%, #111317 70%, #090a0d 100%)',
    stitchingColor: 'rgba(217, 181, 99, 0.45)',
    accentBadge: '#d9b563',
    hardware: 'Brushed Brass',
  },
  'cognac-calfskin': {
    id: 'cognac-calfskin',
    name: 'Saddle Cognac Calfskin',
    textureBg: 'radial-gradient(circle at 30% 20%, #3d2318 0%, #23120c 70%, #140906 100%)',
    stitchingColor: 'rgba(230, 160, 110, 0.5)',
    accentBadge: '#e69b6a',
    hardware: 'Rose Copper',
  },
  'carbon-weave': {
    id: 'carbon-weave',
    name: 'Carbon Matrix Monolith',
    textureBg: 'radial-gradient(circle at 30% 20%, #21242c 0%, #13151b 70%, #0a0b0e 100%)',
    stitchingColor: 'rgba(148, 163, 184, 0.35)',
    accentBadge: '#94a3b8',
    hardware: 'PVD Gunmetal',
  },
  'navy-bridle': {
    id: 'navy-bridle',
    name: 'Deep Navy Bridle',
    textureBg: 'radial-gradient(circle at 30% 20%, #14223b 0%, #0c1526 70%, #060b14 100%)',
    stitchingColor: 'rgba(120, 180, 240, 0.4)',
    accentBadge: '#78b4f0',
    hardware: 'Fine Platinum',
  },
  'titanium-frame': {
    id: 'titanium-frame',
    name: 'Aerospace Titanium Frame',
    textureBg: 'radial-gradient(circle at 30% 20%, #3a3f4a 0%, #22262e 70%, #14171c 100%)',
    stitchingColor: 'rgba(203, 213, 225, 0.5)',
    accentBadge: '#cbd5e1',
    hardware: 'Raw Matte Titanium',
  },
};

export const PhysicalWalletView: React.FC<PhysicalWalletViewProps> = ({
  onOpenSheet,
  onSelectCard,
  onInspectCurrency,
  onOpenVault,
  onOpenCards,
}) => {
  const { state, region, activeCard, activeCardDef, netWorthPxc } = useWallet();
  const [walletSkin, setWalletSkin] = useState<WalletSkin>('onyx-leather');
  const [activeCompartment, setActiveCompartment] = useState<'cards' | 'coins' | 'cash'>('cards');

  const currentSkin = WALLET_SKINS[walletSkin];
  const unitFiat = getPxcUnitFiat(region, state.pricingMode);
  const totalFiat = pxcToFiat(netWorthPxc, region, state.pricingMode);

  return (
    <div className="physical-wallet-wrapper">
      {/* Top Leather Tooling Bar & Skin Selector */}
      <div className="wallet-material-bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
          <Wallet size={15} style={{ color: currentSkin.accentBadge }} />
          <span style={{ fontSize: 12, fontWeight: 700, color: '#f5f6f8' }}>Tactile Wallet Bifold</span>
          <span className="tag" style={{ fontSize: 10, padding: '1px 6px' }}>
            {currentSkin.hardware}
          </span>
        </div>

        <div style={{ display: 'flex', gap: 5 }}>
          {(Object.keys(WALLET_SKINS) as WalletSkin[]).map((sk) => (
            <button
              key={sk}
              type="button"
              className={`wallet-skin-chip ${walletSkin === sk ? 'is-active' : ''}`}
              onClick={() => setWalletSkin(sk)}
              title={WALLET_SKINS[sk].name}
              style={{
                width: 20,
                height: 20,
                borderRadius: '50%',
                border: walletSkin === sk ? '2px solid #fff' : '1px solid var(--border-subtle)',
                background: WALLET_SKINS[sk].accentBadge,
                cursor: 'pointer',
              }}
            />
          ))}
        </div>
      </div>

      {/* Main Physical Bifold Wallet Container */}
      <div
        className="physical-bifold"
        style={{
          background: currentSkin.textureBg,
          boxShadow: '0 20px 50px rgba(0,0,0,0.8), inset 0 1px 1px rgba(255,255,255,0.1)',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: 16,
          padding: 16,
          position: 'relative',
        }}
      >
        {/* Leather Perimeter Stitching Accent */}
        <div
          className="bifold-stitching"
          style={{
            position: 'absolute',
            inset: 6,
            border: `1px dashed ${currentSkin.stitchingColor}`,
            borderRadius: 12,
            pointerEvents: 'none',
          }}
        />

        {/* Compartment Tabs: Card Sleeves | Coin Vault Tray | Cash Billfold */}
        <div
          style={{
            display: 'flex',
            gap: 6,
            marginBottom: 14,
            position: 'relative',
            zIndex: 2,
            borderBottom: '1px solid rgba(255,255,255,0.06)',
            paddingBottom: 8,
          }}
        >
          <button
            type="button"
            className={`pill-btn-dark ${activeCompartment === 'cards' ? 'is-active' : ''}`}
            onClick={() => setActiveCompartment('cards')}
            style={{
              fontSize: 11,
              height: 28,
              padding: '0 10px',
              background: activeCompartment === 'cards' ? 'rgba(255,255,255,0.15)' : 'transparent',
            }}
          >
            <CreditCard size={13} /> Card Sleeves ({CARDS.length})
          </button>
          <button
            type="button"
            className={`pill-btn-dark ${activeCompartment === 'coins' ? 'is-active' : ''}`}
            onClick={() => setActiveCompartment('coins')}
            style={{
              fontSize: 11,
              height: 28,
              padding: '0 10px',
              background: activeCompartment === 'coins' ? 'rgba(255,255,255,0.15)' : 'transparent',
            }}
          >
            <Vault size={13} /> Coin &amp; Gem Pouch
          </button>
          <button
            type="button"
            className={`pill-btn-dark ${activeCompartment === 'cash' ? 'is-active' : ''}`}
            onClick={() => setActiveCompartment('cash')}
            style={{
              fontSize: 11,
              height: 28,
              padding: '0 10px',
              background: activeCompartment === 'cash' ? 'rgba(255,255,255,0.15)' : 'transparent',
            }}
          >
            <Zap size={13} /> Quick Cash
          </button>
        </div>

        {/* COMPARTMENT 1: CARD SLEEVES (Stitched vertical leather slots) */}
        {activeCompartment === 'cards' && (
          <div className="card-sleeves-compartment">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <span style={{ fontSize: 11, color: 'var(--text-dim)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.6 }}>
                Active Card Sleeve · Click Card to Draw
              </span>
              <button
                type="button"
                className="section-link"
                style={{ fontSize: 11 }}
                onClick={() => onOpenSheet({ kind: 'topup', cardId: activeCardDef.id })}
              >
                <Plus size={12} /> Top Up Active Card
              </button>
            </div>

            <div className="tactile-card-stack">
              {CARDS.map((c, idx) => {
                const isSelected = c.id === activeCardDef.id;
                const cardState = state.cards[c.id];
                const swatch = c.finishes[0]?.swatch || '#2b313d';
                return (
                  <div
                    key={c.id}
                    className={`tactile-card-slot ${isSelected ? 'is-selected' : ''}`}
                    onClick={() => onSelectCard(c.id)}
                    style={{
                      background: `linear-gradient(135deg, ${swatch} 0%, #111318 100%)`,
                      border: isSelected ? '1px solid #fff' : '1px solid rgba(255,255,255,0.12)',
                      borderRadius: 10,
                      padding: '10px 14px',
                      marginBottom: idx < CARDS.length - 1 ? 8 : 0,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      position: 'relative',
                      transform: isSelected ? 'translateX(4px)' : 'none',
                      transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
                      boxShadow: isSelected ? '0 8px 20px rgba(0,0,0,0.6)' : '0 2px 6px rgba(0,0,0,0.3)',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div
                        style={{
                          width: 28,
                          height: 20,
                          borderRadius: 3,
                          background: 'linear-gradient(135deg, #f0c95c, #a87612)',
                          boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.4)',
                        }}
                      />
                      <div>
                        <div style={{ fontSize: 12.5, fontWeight: 800, color: '#fff', textShadow: '0 1px 2px rgba(0,0,0,0.5)' }}>
                          {c.name}
                        </div>
                        <div style={{ fontSize: 10.5, fontFamily: 'var(--font-mono)', color: 'rgba(255,255,255,0.7)' }}>
                          •••• {c.last4} · {c.tierLabel}
                        </div>
                      </div>
                    </div>

                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: 12.5, fontWeight: 800, color: '#fff', fontVariantNumeric: 'tabular-nums' }}>
                        {formatPxc(cardState.balancePxc, state.privacyMasked)}
                      </div>
                      <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.75)' }}>
                        {c.monthlyPxc > 0 ? `${c.monthlyPxc} PXC/mo` : 'Free Tier'}
                      </div>
                    </div>

                    {isSelected && (
                      <span
                        style={{
                          position: 'absolute',
                          left: -3,
                          top: '50%',
                          transform: 'translateY(-50%)',
                          width: 6,
                          height: 18,
                          borderRadius: '0 3px 3px 0',
                          background: 'var(--gold-bright)',
                        }}
                      />
                    )}
                  </div>
                );
              })}
            </div>

            <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
              <button
                type="button"
                className="pill-btn-white"
                style={{ flex: 1, height: 32, fontSize: 11.5 }}
                onClick={() => onOpenSheet({ kind: 'topup', cardId: activeCardDef.id })}
              >
                Top Up Card
              </button>
              <button
                type="button"
                className="pill-btn-dark"
                style={{ flex: 1, height: 32, fontSize: 11.5 }}
                onClick={onOpenCards}
              >
                Card Perks &amp; Rights
              </button>
            </div>
          </div>
        )}

        {/* COMPARTMENT 2: COIN & GEM POUCH */}
        {activeCompartment === 'coins' && (
          <div className="coin-pouch-compartment">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <span style={{ fontSize: 11, color: 'var(--text-dim)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.6 }}>
                Obsidian Clasp Coin &amp; Gem Pouch
              </span>
              <button
                type="button"
                className="section-link"
                style={{ fontSize: 11 }}
                onClick={onOpenVault}
              >
                3D Vault Table ›
              </button>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))',
                gap: 8,
              }}
            >
              {CURRENCIES.slice(0, 6).map((c) => {
                const qty = state.balances[c.id];
                const bd = breakdownVaultHolding(c.id, qty);
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => onInspectCurrency(c.id)}
                    style={{
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid var(--border-subtle)',
                      borderRadius: 8,
                      padding: 8,
                      textAlign: 'left',
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 4,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <CurrencyIcon id={c.id} size={22} />
                      <span style={{ fontSize: 11.5, fontWeight: 700, color: '#f5f6f8' }}>{c.shortName}</span>
                    </div>
                    <div style={{ fontSize: 12, fontWeight: 800, color: c.color, fontVariantNumeric: 'tabular-nums' }}>
                      {formatQty(qty)} {c.id}
                    </div>
                    <div style={{ fontSize: 9.5, color: 'var(--text-dim)' }}>{bd.summary}</div>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              className="pill-btn-dark"
              style={{ width: '100%', height: 32, fontSize: 11.5, marginTop: 10 }}
              onClick={onOpenVault}
            >
              Open Full 13-Reserves 3D Vault
            </button>
          </div>
        )}

        {/* COMPARTMENT 3: QUICK CASH BILLFOLD */}
        {activeCompartment === 'cash' && (
          <div className="cash-billfold-compartment">
            <div style={{ fontSize: 11, color: 'var(--text-dim)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.6, marginBottom: 8 }}>
              Quick Fiat &amp; PXC Billfold
            </div>

            <div
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 8,
                padding: 12,
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 12, color: 'var(--text-dim)' }}>Portfolio Total</span>
                <strong style={{ fontSize: 15, color: '#f5f6f8' }}>
                  {formatFiat(totalFiat, region, state.privacyMasked)}
                </strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 12, color: 'var(--text-dim)' }}>Net Pixel Coins</span>
                <strong style={{ fontSize: 14, color: 'var(--gold-bright)' }}>
                  {formatPxc(netWorthPxc, state.privacyMasked)}
                </strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 12, color: 'var(--text-dim)' }}>1 PXC Rate ({region.country})</span>
                <strong style={{ fontSize: 12, color: '#f5f6f8' }}>
                  {formatFiat(unitFiat, region)}
                </strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 12, color: 'var(--text-dim)' }}>Free Match Tickets</span>
                <strong style={{ fontSize: 12, color: 'var(--jade)' }}>
                  {state.freeMatchTickets} passes
                </strong>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
              <button
                type="button"
                className="pill-btn-white"
                style={{ flex: 1, height: 32, fontSize: 11.5 }}
                onClick={() => onOpenSheet({ kind: 'buy-pxc' })}
              >
                Buy PXC Bills
              </button>
              <button
                type="button"
                className="pill-btn-dark"
                style={{ flex: 1, height: 32, fontSize: 11.5 }}
                onClick={() => onOpenSheet({ kind: 'transfer' })}
              >
                Send / Receive
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
