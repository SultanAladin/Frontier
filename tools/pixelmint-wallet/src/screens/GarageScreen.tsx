import React, { useState } from 'react';
import { Badge, Btn, Meter, Panel, SectionTitle, Segmented } from '../components/ui';
import { Icon } from '../components/icons';
import { Stage } from '../three/Stage';
import { CARS, SKINS, getCar, getSkin } from '../data/content';
import { useWallet } from '../state/store';
import { CarSheet, SkinSheet } from '../components/sheets';
import { priceLabel } from '../values';

export function GarageScreen() {
  const { state, region, equipCar } = useWallet();
  const [tab, setTab] = useState<'cars' | 'skins'>('cars');
  const [carSheet, setCarSheet] = useState<string | null>(null);
  const [skinSheet, setSkinSheet] = useState<string | null>(null);

  const activeCar = getCar(state.activeCar);
  const activeSkin = state.activeSkin ? getSkin(state.activeSkin) : null;
  const paint = activeSkin ? activeSkin.paint : activeCar.body;
  const accent = activeSkin ? activeSkin.accent : '#F2C14E';

  return (
    <div className="garage-screen">
      <section className="hero compact car-hero">
        <Stage kind="car" className="hero-stage" paint={paint} accent={accent} label="Active car in 3D" />
        <div className="hero-overlay slim">
          <span className="hero-label">
            {activeCar.name} · tier {activeCar.tier}
          </span>
          <h1 className="hero-value small">{activeCar.klass}</h1>
          <span className="hero-sub">{activeSkin ? activeSkin.name : 'Factory paint'}</span>
        </div>
        <span className="drag-hint">
          <Icon name="refresh" size={13} /> drag to orbit
        </span>
      </section>

      <div className="stat-grid three">
        {Object.entries(activeCar.stats).map(([k, v]) => (
          <div key={k} className="stat accent-blue compact">
            <span className="stat-rail" />
            <span className="stat-label">{k}</span>
            <span className="stat-value small">{v}</span>
            <Meter value={v} max={100} tone={v > 75 ? 'jade' : 'gold'} />
          </div>
        ))}
      </div>

      <div className="filter-row">
        <Segmented
          value={tab}
          onChange={setTab}
          options={[
            { id: 'cars', label: `Cars · ${state.cars.length}/${CARS.length}` },
            { id: 'skins', label: `Liveries · ${state.skins.length}/${SKINS.length}` },
          ]}
        />
      </div>

      {tab === 'cars' ? (
        <Panel className="garage-list">
          {CARS.map((car) => {
            const owned = state.cars.includes(car.id);
            const price = priceLabel(car.price, region);
            return (
              <div key={car.id} className={`garage-row ${owned && state.activeCar === car.id ? 'equipped' : ''}`}>
                <span className={`tier-badge tier-${car.tier}`}>{car.tier}</span>
                <span className="garage-meta">
                  <strong>{car.name}</strong>
                  <em>{car.klass}</em>
                </span>
                <span className="garage-price">
                  <strong>{price.main}</strong>
                  <em>{price.sub}</em>
                </span>
                <span className="garage-actions">
                  {owned ? (
                    <Btn size="sm" variant={state.activeCar === car.id ? 'quiet' : 'jade'} disabled={state.activeCar === car.id} onClick={() => equipCar(car.id)}>
                      {state.activeCar === car.id ? 'Driving' : 'Drive'}
                    </Btn>
                  ) : (
                    <Btn size="sm" variant="primary" onClick={() => setCarSheet(car.id)}>
                      Buy
                    </Btn>
                  )}
                  <Btn size="sm" variant="quiet" onClick={() => setCarSheet(car.id)}>
                    Details
                  </Btn>
                </span>
              </div>
            );
          })}
          <div className="asset-note">
            <Icon name="info" size={14} />
            <span>Cars settle in mint bars, gemstones or PXD — each listing names its currency.</span>
          </div>
        </Panel>
      ) : (
        <Panel className="garage-list">
          {SKINS.map((skin) => {
            const owned = state.skins.includes(skin.id);
            const price = priceLabel(skin.price, region);
            return (
              <div key={skin.id} className={`garage-row ${state.activeSkin === skin.id ? 'equipped' : ''}`}>
                <span className="skin-dot" style={{ background: `linear-gradient(135deg, ${skin.paint}, ${skin.accent})` }} />
                <span className="garage-meta">
                  <strong>{skin.name}</strong>
                  <em>{skin.finish}</em>
                </span>
                <span className="garage-price">
                  <strong>{price.main}</strong>
                  <em>{price.sub}</em>
                </span>
                <span className="garage-actions">
                  {owned ? (
                    <Btn size="sm" variant={state.activeSkin === skin.id ? 'quiet' : 'jade'} onClick={() => setSkinSheet(skin.id)}>
                      {state.activeSkin === skin.id ? 'Equipped' : 'Equip'}
                    </Btn>
                  ) : (
                    <Btn size="sm" variant="primary" onClick={() => setSkinSheet(skin.id)}>
                      Unlock
                    </Btn>
                  )}
                </span>
              </div>
            );
          })}
          <div className="asset-note">
            <Icon name="gem" size={14} />
            <span>Liveries are priced in gemstones — trade in the vault if you are short.</span>
          </div>
        </Panel>
      )}

      <SectionTitle action={<Badge tone="violet">vault</Badge>}>Your garage</SectionTitle>
      <div className="owned-strip">
        {state.cars.length === 0 && <p className="fineprint">No cars yet — your first hatchback costs 4 Silver Mint bars.</p>}
        {state.cars.map((id) => {
          const c = getCar(id);
          return (
            <button key={id} type="button" className={`owned-car ${state.activeCar === id ? 'active' : ''}`} onClick={() => equipCar(id)}>
              <Icon name="car" size={16} />
              <span>
                <strong>{c.name}</strong>
                <em>{state.activeCar === id ? 'active' : 'parked'}</em>
              </span>
            </button>
          );
        })}
      </div>

      <p className="fineprint center">
        {state.cars.length} of {CARS.length} vehicles owned · {state.skins.length} of {SKINS.length} liveries · all prices
        shown in {region.currency}
      </p>

      {carSheet && <CarSheet open={!!carSheet} onClose={() => setCarSheet(null)} carId={carSheet} />}
      {skinSheet && <SkinSheet open={!!skinSheet} onClose={() => setSkinSheet(null)} skinId={skinSheet} />}
    </div>
  );
}
