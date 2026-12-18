import React, { useState } from 'react';
import { Icon, type IconName } from './icons';
import { Btn, Toasts } from './ui';
import { pxd, useWallet } from '../state/store';
import { getCardDef } from '../data/content';
import { RegionSheet } from './sheets';
import { WalletScreen } from '../screens/WalletScreen';
import { VaultScreen } from '../screens/VaultScreen';
import { CardsScreen } from '../screens/CardsScreen';
import { GarageScreen } from '../screens/GarageScreen';
import { PlayScreen } from '../screens/PlayScreen';

export type TabId = 'wallet' | 'vault' | 'cards' | 'garage' | 'play';

const TABS: { id: TabId; label: string; icon: IconName }[] = [
  { id: 'wallet', label: 'Wallet', icon: 'wallet' },
  { id: 'vault', label: 'Vault', icon: 'vault' },
  { id: 'cards', label: 'Cards', icon: 'card' },
  { id: 'garage', label: 'Garage', icon: 'car' },
  { id: 'play', label: 'Play', icon: 'flag' },
];

function Wordmark() {
  return (
    <div className="wordmark" aria-label="PIXELMINT">
      <span className="wordmark-glyph">
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
      </span>
      <span className="wordmark-text">
        PIXEL<em>MINT</em>
      </span>
    </div>
  );
}

export function AppShell() {
  const [tab, setTab] = useState<TabId>('wallet');
  const [regionOpen, setRegionOpen] = useState(false);
  const { state, region } = useWallet();

  const activeCard = state.cards[state.activeCard];

  return (
    <div className="app">
      <aside className="rail">
        <div className="rail-brand" title="PIXELMINT">
          <span className="wordmark-glyph small">
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
          </span>
        </div>
        <nav className="rail-nav">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              className={tab === t.id ? 'active' : ''}
              onClick={() => setTab(t.id)}
              aria-label={t.label}
              data-label={t.label}
            >
              <Icon name={t.icon} size={20} />
            </button>
          ))}
        </nav>
        <button type="button" className="rail-settings" aria-label="Region" onClick={() => setRegionOpen(true)}>
          <Icon name="globe" size={18} />
        </button>
      </aside>

      <div className="main">
        <header className="topbar">
          <Wordmark />
          <div className="topbar-right">
            <button type="button" className="balance-chip" onClick={() => setTab('vault')} title="Vault balance">
              <Icon name="coin" size={14} />
              <span>{pxd(state.vault.pxd)}</span>
            </button>
            <button type="button" className="region-chip" onClick={() => setRegionOpen(true)}>
              <Icon name="globe" size={14} />
              <span>
                {region.code} · {region.currency}
              </span>
            </button>
          </div>
        </header>

        <main className="screen" key={tab}>
          {tab === 'wallet' && <WalletScreen onNavigate={setTab} />}
          {tab === 'vault' && <VaultScreen />}
          {tab === 'cards' && <CardsScreen />}
          {tab === 'garage' && <GarageScreen />}
          {tab === 'play' && <PlayScreen />}
        </main>

        <footer className="active-card-strip">
          <Icon name="card" size={14} />
          <span>
            Active · <strong>{getCardDef(state.activeCard).name}</strong>
          </span>
          <em>{pxd(activeCard.balance)}</em>
          <Btn size="sm" variant="quiet" onClick={() => setTab('cards')}>
            Switch
          </Btn>
        </footer>
      </div>

      <nav className="tabbar">
        {TABS.map((t) => (
          <button key={t.id} type="button" className={tab === t.id ? 'active' : ''} onClick={() => setTab(t.id)}>
            <Icon name={t.icon} size={20} />
            <span>{t.label}</span>
            {t.id === 'play' && state.tickets > 0 && <i className="tab-dot">{state.tickets}</i>}
          </button>
        ))}
      </nav>

      <RegionSheet open={regionOpen} onClose={() => setRegionOpen(false)} />
      <Toasts />
    </div>
  );
}
