import type { CardModelItem, CurrencyItem } from '../types';

export const CURRENCIES: CurrencyItem[] = [
  {
    code: 'PXC',
    name: 'Pixel Coin',
    category: 'coin',
    ratioToPxc: 1,
    balance: 1250,
    unit: 'Pieces',
    color: '#e2b852',
    description: 'Classical brass round specie with square bore, raised rim, stippled ground, and twin coiled dragon relief on reverse.',
    referenceFile: '9a64b8ea94c737b412413a04b0f7a5df.jpg',
  },
  {
    code: 'CPM',
    name: 'Copper Mint Ingot',
    category: 'ingot',
    ratioToPxc: 2,
    balance: 48,
    unit: 'Ingots',
    color: '#c97c63',
    description: 'Chamfered elongated hexagonal credit ingot in brushed copper stamped with NU17K insignia and geometric glyphs.',
    referenceFile: '70aec7cae632591432759410d0515cf1.jpg',
  },
  {
    code: 'SLM',
    name: 'Silver Mint Ingot',
    category: 'ingot',
    ratioToPxc: 4,
    balance: 24,
    unit: 'Ingots',
    color: '#c6cdd6',
    description: 'Satin titanium-silver chamfered hexagonal credit ingot with high-specular chamfered bevels and industrial badge.',
    referenceFile: '70aec7cae632591432759410d0515cf1.jpg',
  },
  {
    code: 'GDM',
    name: 'Gold Mint Ingot',
    category: 'ingot',
    ratioToPxc: 8,
    balance: 12,
    unit: 'Ingots',
    color: '#d9b563',
    description: 'Warm brass/gold chamfered hexagonal credit ingot with laser-etched pillar insignia and border milling.',
    referenceFile: '70aec7cae632591432759410d0515cf1.jpg',
  },
  {
    code: 'AUR',
    name: '24K Gold Foil Note',
    category: 'foil',
    ratioToPxc: 100,
    balance: 5,
    unit: 'Notes',
    color: '#f5c542',
    description: 'MetalMark 500 Au 79 24 Karat Gold 999 Pure bullion note with sacred geometry rosettes and microtext guilloche.',
    referenceFile: '2849d4800f04ed9eed999c71bbeedbee.jpg',
  },
  {
    code: 'AGP',
    name: 'AzerGold 999.9 Proof',
    category: 'proof',
    ratioToPxc: 50,
    balance: 8,
    unit: 'Coins',
    color: '#e5b94c',
    description: '20g 2025 fine gold proof coin with deep mirror field, frosted raised relief, stepped concentric rim, and reeded edge.',
    referenceFile: 'e8308d0328788c65f2fa1edf3a5c10be.jpg',
  },
  {
    code: 'HPC',
    name: 'Holographic Proof Coin',
    category: 'proof',
    ratioToPxc: 80,
    balance: 4,
    unit: 'Coins',
    color: '#72e2d4',
    description: 'Porto Cartier Bank style proof coin with reeded edge, raised gold relief, and iridescent thin-film rainbow sheen on mirror field.',
    referenceFile: '5127115f74fa18c6e2e237a191210acf.jpg',
  },
  {
    code: 'JDX',
    name: 'Imperial Jade Bi-Disc',
    category: 'gem',
    ratioToPxc: 32,
    balance: 14,
    unit: 'Carved Discs',
    color: '#10b981',
    description: 'Pierced imperial green jadeite bi-disc with translucent mineral subsurface scattering and circular bore.',
    referenceFile: '9a64b8ea94c737b412413a04b0f7a5df.jpg',
  },
  {
    code: 'AMB',
    name: 'Amber Cushion',
    category: 'gem',
    ratioToPxc: 12,
    balance: 18,
    unit: 'Carats',
    color: '#f59e0b',
    description: 'Golden Baltic fossilized amber with translucent honey glow.',
    referenceFile: '2849d4800f04ed9eed999c71bbeedbee.jpg',
  },
  {
    code: 'SPH',
    name: 'Sapphire Brilliant',
    category: 'gem',
    ratioToPxc: 60,
    balance: 6,
    unit: 'Carats',
    color: '#3b82f6',
    description: 'Royal cornflower blue corundum brilliant cut gemstone.',
    referenceFile: '5127115f74fa18c6e2e237a191210acf.jpg',
  },
  {
    code: 'RBY',
    name: 'Ruby Radiant',
    category: 'gem',
    ratioToPxc: 75,
    balance: 4,
    unit: 'Carats',
    color: '#ef4444',
    description: 'Deep pigeon-blood red crystalline radiant cut gemstone.',
    referenceFile: 'e8308d0328788c65f2fa1edf3a5c10be.jpg',
  },
  {
    code: 'OPL',
    name: 'Fire Opal Prism',
    category: 'gem',
    ratioToPxc: 90,
    balance: 2,
    unit: 'Carats',
    color: '#ec4899',
    description: 'Prismatic Australian crystal opal exhibiting vivid spectral play-of-color.',
    referenceFile: '5127115f74fa18c6e2e237a191210acf.jpg',
  },
];

export const CARDS: CardModelItem[] = [
  {
    id: 'aurum-vertical',
    name: 'Aurum Vertical',
    orientation: 'portrait',
    finish: 'Brushed 24K Gold',
    emvPlacement: 'top-center',
    referenceFile: '82447deb057ecda6b5b463ef041a2a69.jpg',
    monthlyDuesPxc: 18,
    perkDescription: 'Vertical portrait format with top-center gold EMV chip, minimal chevron badge, and dedicated 60 Hz servers.',
    dailySpendLimit: 1500,
  },
  {
    id: 'onyx-vertical',
    name: 'Onyx Vertical',
    orientation: 'portrait',
    finish: 'Architectural Matte Black',
    emvPlacement: 'top-center',
    referenceFile: '82447deb057ecda6b5b463ef041a2a69.jpg',
    monthlyDuesPxc: 24,
    perkDescription: 'Deep matte black architectural plate with dark silver EMV chip, contactless waves, and 90 Hz low-jitter matchmaking.',
    dailySpendLimit: 2200,
  },
  {
    id: 'milled-titanium',
    name: 'Milled Titanium',
    orientation: 'landscape',
    finish: 'Conical Radial-Brushed Titanium',
    emvPlacement: 'left-center',
    referenceFile: 'b55e0743309c19de781a2ee0b7f43a70.jpg',
    monthlyDuesPxc: 32,
    perkDescription: 'Anisotropic conical radial brushing with dynamic specular bow-tie reflection, 120 Hz dedicated bare-metal servers.',
    dailySpendLimit: 3500,
  },
  {
    id: 'solar-brass',
    name: 'Solar Brass',
    orientation: 'landscape',
    finish: 'Conical Radial-Brushed Warm Gold',
    emvPlacement: 'left-center',
    referenceFile: 'b55e0743309c19de781a2ee0b7f43a70.jpg',
    monthlyDuesPxc: 32,
    perkDescription: 'Warm champagne gold alloy with conical anisotropic grain and dual concentric frosted emblems.',
    dailySpendLimit: 3500,
  },
  {
    id: 'rose-specie',
    name: 'Rose Specie',
    orientation: 'landscape',
    finish: 'Conical Radial-Brushed Rose Specie',
    emvPlacement: 'left-center',
    referenceFile: 'b55e0743309c19de781a2ee0b7f43a70.jpg',
    monthlyDuesPxc: 32,
    perkDescription: 'Soft rose copper alloy with radial satin grain, 0% swap fee, and garage cashback privileges.',
    dailySpendLimit: 3500,
  },
];

export interface RegionRate {
  country: string;
  code: string;
  symbol: string;
  cornPricePerUnit: number; // 1 piece of corn in local currency
  flag: string;
}

// 1 PXC is pegged to ~100 piece of corn in local purchasing power
export const REGIONS: RegionRate[] = [
  { country: 'South Africa', code: 'ZAR', symbol: 'R', cornPricePerUnit: 0.095, flag: '🇿🇦' },
  { country: 'United States', code: 'USD', symbol: '$', cornPricePerUnit: 0.0075, flag: '🇺🇸' },
  { country: 'European Union', code: 'EUR', symbol: '€', cornPricePerUnit: 0.0069, flag: '🇪🇺' },
  { country: 'United Kingdom', code: 'GBP', symbol: '£', cornPricePerUnit: 0.0058, flag: '🇬🇧' },
  { country: 'Japan', code: 'JPY', symbol: '¥', cornPricePerUnit: 1.15, flag: '🇯🇵' },
  { country: 'Australia', code: 'AUD', symbol: 'A$', cornPricePerUnit: 0.011, flag: '🇦🇺' },
  { country: 'Canada', code: 'CAD', symbol: 'C$', cornPricePerUnit: 0.010, flag: '🇨🇦' },
  { country: 'Switzerland', code: 'CHF', symbol: 'CHF', cornPricePerUnit: 0.0065, flag: '🇨🇭' },
  { country: 'United Arab Emirates', code: 'AED', symbol: 'AED', cornPricePerUnit: 0.0275, flag: '🇦🇪' },
];

export function pxcToFiat(pxc: number, region: RegionRate): string {
  const cornEquiv = pxc * 100;
  const fiatVal = cornEquiv * region.cornPricePerUnit;
  if (region.code === 'JPY') {
    return `${region.symbol} ${Math.round(fiatVal).toLocaleString()}`;
  }
  return `${region.symbol} ${fiatVal.toFixed(2)}`;
}
