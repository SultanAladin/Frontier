import React, { useState } from 'react';
import { Activity, Car, Check, Gauge, Lock, Palette, ShoppingBag, Sparkles } from 'lucide-react';
import { CARDS, cardHasRight, firstCardWithRight } from '../data/cards';
import { GARAGE_CARS, GARAGE_SKINS, type PriceRecipe } from '../data/catalog';
import type { CurrencyId } from '../data/currencies';
import { formatFiat, formatQty, pxcToFiat } from '../data/regions';
import { SOURCE_IMAGE_BY_FILENAME } from '../data/sourceImages';
import { recipeToPxc, useWallet } from '../state/walletStore';
import type { SheetRequest } from './SplitPaySheet';

interface GaragePanelProps {
  onOpenSheet: (req: SheetRequest) => void;
}

export const GaragePanel: React.FC<GaragePanelProps> = ({ onOpenSheet }) => {
  const {
    state,
    region,
    setPreviewCar,
    setPreviewSkin,
    equipCar,
    equipSkin,
  } = useWallet();
  const [subTab, setSubTab] = useState<'cars' | 'skins'>('cars');
  const [showCockpitTelemetry, setShowCockpitTelemetry] = useState(true);

  const highestCard = CARDS.reduce(
    (best, c) => (state.cards[c.id].subscribed && c.tierRank > best.tierRank ? c : best),
    CARDS[0]
  );

  const hmiImg = SOURCE_IMAGE_BY_FILENAME['5cbbaa6465887a7314191a82fa46fa79.jpg'];
  const tuningHudImg = SOURCE_IMAGE_BY_FILENAME['14d2fdb22c3e179f6ad5fa4152d663ee.jpg'];
  const fleetCockpitImg = SOURCE_IMAGE_BY_FILENAME['0bab27674eea6c04ccaf172f194ce6ef.jpg'];

  const renderRecipePills = (price: PriceRecipe) => {
    const entries = Object.entries(price).filter(([, v]) => (v ?? 0) > 0) as [CurrencyId, number][];
    return (
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
        {entries.map(([cid, qty]) => {
          const have =
            cid === 'PXC'
              ? state.balances.PXC + state.cards[state.activeCardId].balancePxc
              : state.balances[cid];
          const ok = have + 1e-6 >= qty;
          return (
            <span key={cid} className={`tag ${ok ? 'ok' : 'warn'}`} style={{ fontFamily: 'var(--font-mono)' }}>
              {formatQty(qty)} {cid}
            </span>
          );
        })}
      </div>
    );
  };

  const currentCar = GARAGE_CARS.find((c) => c.id === state.previewCarId) || GARAGE_CARS[0];

  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
        <div>
          <h2 className="panel-heading">Garage &amp; Store</h2>
          <div style={{ fontSize: 11.5, color: 'var(--text-dim)', marginTop: 1 }}>
            Card Tier: <strong style={{ color: '#f5f6f8' }}>{highestCard.name}</strong> · {highestCard.carAccessLabel}
          </div>
        </div>
        <div className="segmented">
          <button type="button" className={subTab === 'cars' ? 'is-active' : ''} onClick={() => setSubTab('cars')}>
            <Car size={12} style={{ marginRight: 4, verticalAlign: -1 }} /> Cars
          </button>
          <button type="button" className={subTab === 'skins' ? 'is-active' : ''} onClick={() => setSubTab('skins')}>
            <Palette size={12} style={{ marginRight: 4, verticalAlign: -1 }} /> Skins
          </button>
        </div>
      </div>

      {/* Onboard KINETIK Vehicle Telemetry & HMI Cockpit Instrument Display */}
      {hmiImg && (
        <div
          style={{
            background: 'rgba(0,0,0,0.4)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 12,
            padding: 10,
            overflow: 'hidden',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Gauge size={13} style={{ color: 'var(--gold-bright)' }} />
              <span style={{ fontSize: 11.5, fontWeight: 700, color: '#f5f6f8' }}>
                KINETIK Digital Instrument Cluster · {currentCar.name}
              </span>
            </div>
            <button
              type="button"
              className="section-link"
              style={{ fontSize: 10.5 }}
              onClick={() => setShowCockpitTelemetry((s) => !s)}
            >
              {showCockpitTelemetry ? 'Hide HUD' : 'Show HUD'}
            </button>
          </div>

          {showCockpitTelemetry && (
            <div
              style={{
                height: 120,
                borderRadius: 8,
                overflow: 'hidden',
                background: '#040507',
                border: '1px solid rgba(255,255,255,0.08)',
                position: 'relative',
              }}
            >
              <img
                src={hmiImg.path}
                alt={hmiImg.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <div
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  padding: '4px 8px',
                  background: 'linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.85) 100%)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <span style={{ fontSize: 9.5, color: 'var(--gold-bright)', fontWeight: 700 }}>
                  Telemetry: Lap 1:37.331 · Gear 2 · 45°/51° Tyres · ABS 7 · TCS 3
                </span>
                <span className="tag ok" style={{ fontSize: 8.5, padding: '1px 5px' }}>
                  ACTIVE HMI
                </span>
              </div>
            </div>
          )}
        </div>
      )}

      {subTab === 'cars' ? (
        <div className="row-list" style={{ gap: 10 }}>
          {GARAGE_CARS.map((car) => {
            const owned = state.ownedCars.includes(car.id);
            const equipped = state.equippedCarId === car.id;
            const previewing = state.previewCarId === car.id;
            const totalPxc = recipeToPxc(car.price);
            const activeCanBuy =
              state.cards[state.activeCardId].subscribed && cardHasRight(state.activeCardId, car.requiredRight);
            const anySubCanBuy = CARDS.some(
              (c) => state.cards[c.id].subscribed && c.rights.includes(car.requiredRight)
            );
            const minCard = firstCardWithRight(car.requiredRight);

            return (
              <div
                key={car.id}
                className={`panel-card ${previewing ? 'is-selected' : ''}`}
                style={{
                  cursor: 'pointer',
                  borderColor: previewing ? car.accentColor : undefined,
                  boxShadow: previewing ? `0 0 16px ${car.accentColor}26` : undefined,
                  padding: 12,
                }}
                onClick={() => setPreviewCar(car.id)}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <span
                        style={{
                          width: 8,
                          height: 8,
                          borderRadius: '50%',
                          background: car.accentColor,
                          boxShadow: `0 0 8px ${car.accentColor}`,
                        }}
                      />
                      <h3 style={{ margin: 0, fontSize: 14, fontWeight: 800 }}>{car.name}</h3>
                      <span className="tag" style={{ textTransform: 'uppercase' }}>
                        {car.classLabel}
                      </span>
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--text-dim)', marginTop: 2 }}>{car.description}</div>
                  </div>

                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 13, fontWeight: 800 }}>{totalPxc.toLocaleString()} PXC</div>
                    <div style={{ fontSize: 10.5, color: 'var(--text-dim)' }}>
                      {formatFiat(pxcToFiat(totalPxc, region, state.pricingMode), region, state.privacyMasked)}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
                  {renderRecipePills(car.price)}

                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    {owned ? (
                      equipped ? (
                        <span className="tag ok" style={{ fontSize: 11 }}>
                          <Check size={11} /> Equipped
                        </span>
                      ) : (
                        <button
                          type="button"
                          className="pill-btn-white"
                          style={{ height: 26, padding: '0 10px', fontSize: 11 }}
                          onClick={(e) => {
                            e.stopPropagation();
                            equipCar(car.id);
                          }}
                        >
                          Equip Car
                        </button>
                      )
                    ) : (
                      <button
                        type="button"
                        className="pill-btn-white"
                        style={{
                          height: 26,
                          padding: '0 10px',
                          fontSize: 11,
                          opacity: anySubCanBuy ? 1 : 0.6,
                        }}
                        disabled={!anySubCanBuy}
                        title={!anySubCanBuy && minCard ? `Requires ${minCard.name}` : undefined}
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenSheet({ kind: 'catalog-buy', itemKind: 'car', itemId: car.id });
                        }}
                      >
                        {!anySubCanBuy && <Lock size={10} style={{ marginRight: 3 }} />}
                        Buy Split
                      </button>
                    )}
                  </div>
                </div>

                {!owned && !anySubCanBuy && minCard && (
                  <div style={{ fontSize: 10.5, color: '#f59e0b', display: 'flex', alignItems: 'center', gap: 4 }}>
                    <Lock size={11} /> Requires {minCard.name} subscription or higher to purchase.
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="row-list" style={{ gap: 10 }}>
          {GARAGE_SKINS.map((skin) => {
            const owned = state.ownedSkins.includes(skin.id);
            const equipped = state.equippedSkinId === skin.id;
            const previewing = state.previewSkinId === skin.id;
            const totalPxc = recipeToPxc(skin.price);
            const anySubCanBuy = CARDS.some(
              (c) => state.cards[c.id].subscribed && c.rights.includes(skin.requiredRight)
            );
            const minCard = firstCardWithRight(skin.requiredRight);

            return (
              <div
                key={skin.id}
                className={`panel-card ${previewing ? 'is-selected' : ''}`}
                style={{
                  cursor: 'pointer',
                  borderColor: previewing ? skin.accentColor : undefined,
                  padding: 12,
                }}
                onClick={() => setPreviewSkin(skin.id)}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <span
                        style={{
                          width: 8,
                          height: 8,
                          borderRadius: '50%',
                          background: skin.accentColor,
                        }}
                      />
                      <h3 style={{ margin: 0, fontSize: 14, fontWeight: 800 }}>{skin.name}</h3>
                      <span className="tag" style={{ textTransform: 'uppercase' }}>
                        {skin.rarity}
                      </span>
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--text-dim)', marginTop: 2 }}>{skin.description}</div>
                  </div>

                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 13, fontWeight: 800 }}>{totalPxc.toLocaleString()} PXC</div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
                  {renderRecipePills(skin.price)}

                  <div>
                    {owned ? (
                      equipped ? (
                        <span className="tag ok" style={{ fontSize: 11 }}>
                          <Check size={11} /> Equipped
                        </span>
                      ) : (
                        <button
                          type="button"
                          className="pill-btn-white"
                          style={{ height: 26, padding: '0 10px', fontSize: 11 }}
                          onClick={(e) => {
                            e.stopPropagation();
                            equipSkin(skin.id);
                          }}
                        >
                          Equip Skin
                        </button>
                      )
                    ) : (
                      <button
                        type="button"
                        className="pill-btn-white"
                        style={{
                          height: 26,
                          padding: '0 10px',
                          fontSize: 11,
                          opacity: anySubCanBuy ? 1 : 0.6,
                        }}
                        disabled={!anySubCanBuy}
                        title={!anySubCanBuy && minCard ? `Requires ${minCard.name}` : undefined}
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenSheet({ kind: 'catalog-buy', itemKind: 'skin', itemId: skin.id });
                        }}
                      >
                        {!anySubCanBuy && <Lock size={10} style={{ marginRight: 3 }} />}
                        Buy Skin
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
};
