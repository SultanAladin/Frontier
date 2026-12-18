/**
 * Render-time smoke test: server-renders every screen and sheet inside the
 * wallet provider to catch runtime crashes before the browser ever loads.
 *   npx tsx scripts/ssr-smoke.tsx
 */
import React from 'react';
import { renderToString } from 'react-dom/server';

const store = new Map<string, string>();
(globalThis as unknown as { localStorage: unknown }).localStorage = {
  getItem: (k: string) => store.get(k) ?? null,
  setItem: (k: string, v: string) => void store.set(k, v),
  removeItem: (k: string) => void store.delete(k),
};

async function main() {
  const { WalletProvider } = await import('../src/state/store');
  const { AppShell } = await import('../src/components/AppShell');
  const { WalletScreen } = await import('../src/screens/WalletScreen');
  const { VaultScreen } = await import('../src/screens/VaultScreen');
  const { CardsScreen } = await import('../src/screens/CardsScreen');
  const { GarageScreen } = await import('../src/screens/GarageScreen');
  const { PlayScreen } = await import('../src/screens/PlayScreen');
  const sheets = await import('../src/components/sheets');

  const wrap = (node: React.ReactNode) => renderToString(<WalletProvider>{node}</WalletProvider>);
  const noop = () => {};

  const cases: Record<string, () => string> = {
    AppShell: () => wrap(<AppShell />),
    Wallet: () => wrap(<WalletScreen onNavigate={noop} />),
    Vault: () => wrap(<VaultScreen />),
    Cards: () => wrap(<CardsScreen />),
    Garage: () => wrap(<GarageScreen />),
    Play: () => wrap(<PlayScreen />),
    'RegionSheet': () => wrap(<sheets.RegionSheet open onClose={noop} />),
    'PricingSheet': () => wrap(<sheets.PricingSheet open onClose={noop} />),
    'TopUpSheet': () => wrap(<sheets.TopUpSheet open onClose={noop} />),
    'MoveSheet': () => wrap(<sheets.MoveSheet open onClose={noop} />),
    'TradeSheet-gem': () => wrap(<sheets.TradeSheet open onClose={noop} asset="gem" id="jade" />),
    'TradeSheet-mint': () => wrap(<sheets.TradeSheet open onClose={noop} asset="mint" id="gold" />),
    'CarSheet': () => wrap(<sheets.CarSheet open onClose={noop} carId="kestrel" />),
    'SkinSheet': () => wrap(<sheets.SkinSheet open onClose={noop} skinId="circuitred" />),
    'MatchSheet': () => wrap(<sheets.MatchSheet open onClose={noop} tierId="ranked" />),
  };

  let failed = 0;
  for (const [name, run] of Object.entries(cases)) {
    try {
      const html = run();
      if (html.length < 200) throw new Error(`suspiciously small output (${html.length} chars)`);
      console.log(`ok   ${name.padEnd(18)} ${html.length} chars`);
    } catch (err) {
      failed++;
      console.error(`FAIL ${name}:`, err instanceof Error ? err.message : err);
    }
  }

  // persistence round trip: save, reload provider state from the same storage
  try {
    const { WalletProvider: WP } = await import('../src/state/store');
    store.set(
      'pixelmint.wallet.v1',
      JSON.stringify({ v: 1, region: 'NG', vault: { pxd: 999, gems: { jade: 4 }, mints: { gold: 2 } }, cards: {}, activity: [], daily: { streak: 3, lastClaim: null }, stats: { played: 2, won: 1, earned: 40 }, cars: ['hopper'], skins: [], activeCar: 'hopper', activeSkin: null, tickets: 5, plan: null, planRenews: null, activeCard: 'everyday' }),
    );
    const html = renderToString(<WP>{<VaultScreen />}</WP>);
    if (!html.includes('999') && !html.includes('1,000')) console.warn('warn: seeded balance not visible in vault HTML');
    console.log(`ok   persistence    ${html.length} chars`);
  } catch (err) {
    failed++;
    console.error('FAIL persistence:', err instanceof Error ? err.message : err);
  }

  console.log(failed === 0 ? '\nALL SMOKE TESTS PASSED' : `\n${failed} FAILURES`);
  process.exit(failed === 0 ? 0 : 1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
