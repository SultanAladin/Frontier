import React from 'react';

export type IconName =
  | 'wallet'
  | 'vault'
  | 'card'
  | 'car'
  | 'flag'
  | 'close'
  | 'check'
  | 'plus'
  | 'minus'
  | 'chevron'
  | 'globe'
  | 'ticket'
  | 'gift'
  | 'gem'
  | 'coin'
  | 'bar'
  | 'lock'
  | 'info'
  | 'arrowUp'
  | 'arrowDown'
  | 'bolt'
  | 'flame'
  | 'sparkles'
  | 'settings'
  | 'shield'
  | 'refresh';

const PATHS: Record<IconName, React.ReactNode> = {
  wallet: (
    <>
      <rect x="2.5" y="5.5" width="19" height="14" rx="3" />
      <path d="M2.5 9.5h19" />
      <circle cx="17" cy="14.5" r="1.4" />
    </>
  ),
  vault: (
    <>
      <rect x="3.5" y="4" width="17" height="16" rx="3" />
      <circle cx="12" cy="12" r="4" />
      <path d="M12 8v1.6M12 14.4V16M8 12h1.6M14.4 12H16" />
    </>
  ),
  card: (
    <>
      <rect x="2.5" y="5" width="19" height="14" rx="3" />
      <path d="M2.5 10h19M6 15h4" />
    </>
  ),
  car: (
    <>
      <path d="M4 16v-3.2l1.9-4.4A2 2 0 0 1 7.7 7h8.6a2 2 0 0 1 1.8 1.4L20 12.8V16" />
      <path d="M4 16h16v2.5a1 1 0 0 1-1 1h-1.5a1 1 0 0 1-1-1V17.5H7.5V18.5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z" />
      <circle cx="7.5" cy="14" r="1" />
      <circle cx="16.5" cy="14" r="1" />
    </>
  ),
  flag: (
    <>
      <path d="M5 21V4" />
      <path d="M5 5h11l-1.7 3.2L16 11.5H5" />
    </>
  ),
  close: <path d="M6 6l12 12M18 6L6 18" />,
  check: <path d="M4.5 12.5l5 5 10-11" />,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  chevron: <path d="M9 5l7 7-7 7" />,
  globe: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17M12 3.5c2.6 2.4 2.6 14.6 0 17M12 3.5c-2.6 2.4-2.6 14.6 0 17" />
    </>
  ),
  ticket: (
    <>
      <path d="M3.5 8.5A1.5 1.5 0 0 1 5 7h14a1.5 1.5 0 0 1 1.5 1.5v1.7a2 2 0 0 0 0 3.6v1.7A1.5 1.5 0 0 1 19 17H5a1.5 1.5 0 0 1-1.5-1.5v-1.7a2 2 0 0 0 0-3.6z" />
      <path d="M14 7v10" strokeDasharray="2 2.4" />
    </>
  ),
  gift: (
    <>
      <rect x="3.5" y="9" width="17" height="4" rx="1" />
      <path d="M5 13v7.5h14V13M12 9v11.5" />
      <path d="M12 9C10.5 5.5 7 4.8 6.6 7.2 6.3 9 9 9 12 9zm0 0c1.5-3.5 5-4.2 5.4-1.8C17.7 9 15 9 12 9z" />
    </>
  ),
  gem: <path d="M6 4h12l3.5 5.2L12 20.5 2.5 9.2z M2.5 9.2h19 M9 4l-1.4 5.2L12 20.5l4.4-11.3L15 4" />,
  coin: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M9.5 16V8h3.2a2.4 2.4 0 0 1 0 4.8H9.5" />
    </>
  ),
  bar: (
    <>
      <path d="M4 15.5l3.2-6h9.6L20 15.5z" />
      <path d="M4 15.5h16v3H4z" />
      <path d="M8.6 12h6.8" />
    </>
  ),
  lock: (
    <>
      <rect x="5" y="10.5" width="14" height="9.5" rx="2" />
      <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 11v5.5" />
      <circle cx="12" cy="7.8" r="0.6" fill="currentColor" />
    </>
  ),
  arrowUp: <path d="M12 19V5M6 11l6-6 6 6" />,
  arrowDown: <path d="M12 5v14M6 13l6 6 6-6" />,
  bolt: <path d="M13 2.5L5.5 13.5H11L10 21.5l7.5-11H12z" />,
  flame: <path d="M12 21c3.6 0 6-2.3 6-5.6 0-3.4-2.4-5-3.8-7.4-.6 1.5-1.5 2.3-2.6 2.6.4-2.8-1-5.3-3.1-6.6.3 3-2.5 4.9-2.5 8.6C6 18.4 8.4 21 12 21z" />,
  sparkles: (
    <>
      <path d="M12 3l1.7 4.6L18.5 9.3 13.7 11 12 15.6 10.3 11 5.5 9.3l4.8-1.7z" />
      <path d="M18.5 15.5l.9 2.3 2.3.9-2.3.9-.9 2.3-.9-2.3-2.3-.9 2.3-.9z" />
    </>
  ),
  settings: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2.8v2.6M12 18.6v2.6M21.2 12h-2.6M5.4 12H2.8M18.5 5.5l-1.8 1.8M7.3 16.7l-1.8 1.8M18.5 18.5l-1.8-1.8M7.3 7.3L5.5 5.5" />
    </>
  ),
  shield: <path d="M12 3l7.5 2.8v5.7c0 4.6-3.2 7.9-7.5 9.5-4.3-1.6-7.5-4.9-7.5-9.5V5.8z" />,
  refresh: (
    <>
      <path d="M20 12a8 8 0 1 1-2.4-5.7" />
      <path d="M20 4v4.5h-4.5" />
    </>
  ),
};

export function Icon({ name, size = 18, strokeWidth = 1.7, className }: { name: IconName; size?: number; strokeWidth?: number; className?: string }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PATHS[name]}
    </svg>
  );
}
