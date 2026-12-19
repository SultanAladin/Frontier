export type CurrencyCode =
  | 'PXC' // Pixel Coin (Pierced Square-Bore Brass Specie)
  | 'CPM' // Copper Mint Hex Ingot
  | 'SLM' // Silver Mint Hex Ingot
  | 'GDM' // Gold Mint Hex Ingot
  | 'AUR' // 500 Au 79 24K Gold Foil Bullion Note
  | 'AGP' // AzerGold 999.9 Fine Gold Proof Coin
  | 'HPC' // Holographic Iridescent Proof Coin
  | 'JDX' // Imperial Jade Bi-Disc
  | 'AMB' // Amber Cushion
  | 'SPH' // Sapphire Brilliant
  | 'RBY' // Ruby Radiant
  | 'OPL'; // Fire Opal Prism

export interface CurrencyItem {
  code: CurrencyCode;
  name: string;
  category: 'coin' | 'ingot' | 'foil' | 'proof' | 'gem';
  ratioToPxc: number; // Fixed peg
  balance: number;
  unit: string;
  color: string;
  description: string;
  referenceFile: string;
}

export type CardModelId =
  | 'aurum-vertical'
  | 'onyx-vertical'
  | 'milled-titanium'
  | 'solar-brass'
  | 'rose-specie';

export interface CardModelItem {
  id: CardModelId;
  name: string;
  orientation: 'portrait' | 'landscape';
  finish: string;
  emvPlacement: 'top-center' | 'left-center';
  referenceFile: string;
  monthlyDuesPxc: number;
  perkDescription: string;
  dailySpendLimit: number;
}

export type ViewMode = 'keypad' | 'swap' | 'reserves' | 'cards' | '3d-inspector';

export type Model3DTarget =
  | 'square-coin'
  | 'hex-ingots'
  | 'gold-foil'
  | 'vertical-cards'
  | 'radial-cards'
  | 'proof-coin';
