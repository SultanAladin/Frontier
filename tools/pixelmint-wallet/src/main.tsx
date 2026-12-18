import React from 'react';
import { createRoot } from 'react-dom/client';
import { WalletProvider } from './state/store';
import { AppShell } from './components/AppShell';
import './styles.css';

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <WalletProvider>
      <AppShell />
    </WalletProvider>
  </React.StrictMode>,
);
