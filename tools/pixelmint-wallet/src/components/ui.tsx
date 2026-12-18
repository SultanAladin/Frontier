import React, { useEffect } from 'react';
import { Icon, type IconName } from './icons';
import { useWallet } from '../state/store';

/* ------------------------------------------------------------------ */
/* Layout primitives                                                   */
/* ------------------------------------------------------------------ */

export function Panel({
  children,
  className = '',
  as: As = 'section',
  ...rest
}: React.HTMLAttributes<HTMLElement> & { as?: React.ElementType }) {
  return (
    <As className={`panel ${className}`} {...rest}>
      {children}
    </As>
  );
}

export function SectionTitle({ children, action }: { children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div className="section-title">
      <h2>{children}</h2>
      {action}
    </div>
  );
}

export function StatCard({
  label,
  value,
  sub,
  accent = 'gold',
  onClick,
  icon,
}: {
  label: string;
  value: React.ReactNode;
  sub?: React.ReactNode;
  accent?: 'gold' | 'jade' | 'violet' | 'blue' | 'red';
  onClick?: () => void;
  icon?: IconName;
}) {
  const Tag = onClick ? 'button' : 'div';
  return (
    <Tag className={`stat accent-${accent} ${onClick ? 'as-button' : ''}`} onClick={onClick} type={onClick ? 'button' : undefined}>
      <span className="stat-rail" />
      <span className="stat-label">
        {icon && <Icon name={icon} size={13} />}
        {label}
      </span>
      <span className="stat-value">{value}</span>
      {sub && <span className="stat-sub">{sub}</span>}
    </Tag>
  );
}

export function Badge({ children, tone = 'neutral' }: { children: React.ReactNode; tone?: 'neutral' | 'gold' | 'jade' | 'red' | 'violet' | 'blue' }) {
  return <span className={`badge tone-${tone}`}>{children}</span>;
}

/* ------------------------------------------------------------------ */
/* Controls                                                            */
/* ------------------------------------------------------------------ */

type BtnProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'ghost' | 'quiet' | 'danger' | 'jade';
  size?: 'md' | 'sm';
  icon?: IconName;
};

export function Btn({ variant = 'ghost', size = 'md', icon, children, className = '', ...rest }: BtnProps) {
  return (
    <button type="button" className={`btn btn-${variant} btn-${size} ${className}`} {...rest}>
      {icon && <Icon name={icon} size={size === 'sm' ? 14 : 16} />}
      {children}
    </button>
  );
}

export function Segmented<T extends string>({
  options,
  value,
  onChange,
  size = 'md',
}: {
  options: { id: T; label: string }[];
  value: T;
  onChange: (id: T) => void;
  size?: 'md' | 'sm';
}) {
  return (
    <div className={`segmented size-${size}`} role="tablist">
      {options.map((o) => (
        <button
          key={o.id}
          role="tab"
          aria-selected={o.id === value}
          className={o.id === value ? 'active' : ''}
          onClick={() => onChange(o.id)}
          type="button"
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function AmountInput({
  value,
  onChange,
  suffix,
  placeholder = '0',
  max,
}: {
  value: string;
  onChange: (v: string) => void;
  suffix: string;
  placeholder?: string;
  max?: number;
}) {
  return (
    <div className="amount-input">
      <input
        inputMode="decimal"
        value={value}
        placeholder={placeholder}
        onChange={(e) => {
          const v = e.target.value.replace(/[^\d.]/g, '');
          onChange(v);
        }}
      />
      <span className="amount-suffix">{suffix}</span>
      {max != null && (
        <button type="button" className="amount-max" onClick={() => onChange(String(max))}>
          MAX
        </button>
      )}
    </div>
  );
}

export function Meter({ value, max, tone = 'gold' }: { value: number; max: number; tone?: 'gold' | 'red' | 'jade' }) {
  const pct = max > 0 ? Math.min(100, (value / max) * 100) : 0;
  return (
    <div className={`meter tone-${tone}`}>
      <span style={{ width: `${pct}%` }} />
    </div>
  );
}

export function Sparkline({ points, tone = 'jade', height = 56 }: { points: number[]; tone?: 'jade' | 'gold' | 'red'; height?: number }) {
  const w = 300;
  const min = Math.min(...points);
  const max = Math.max(...points);
  const span = max - min || 1;
  const d = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'}${((i / (points.length - 1)) * w).toFixed(1)},${(height - 6 - ((p - min) / span) * (height - 14)).toFixed(1)}`)
    .join(' ');
  const fill = `${d} L${w},${height} L0,${height} Z`;
  const id = `sg-${tone}`;
  return (
    <svg className={`spark tone-${tone}`} viewBox={`0 0 ${w} ${height}`} preserveAspectRatio="none" height={height}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.35" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={fill} fill={`url(#${id})`} />
      <path d={d} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Sheet (bottom sheet / modal)                                        */
/* ------------------------------------------------------------------ */

export function Sheet({
  open,
  onClose,
  title,
  subtitle,
  children,
  footer,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="sheet-backdrop" onClick={onClose}>
      <div className="sheet" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label={title}>
        <div className="sheet-grip" />
        <header className="sheet-head">
          <div>
            <h3>{title}</h3>
            {subtitle && <p>{subtitle}</p>}
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
            <Icon name="close" size={18} />
          </button>
        </header>
        <div className="sheet-body">{children}</div>
        {footer && <footer className="sheet-foot">{footer}</footer>}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Toasts                                                              */
/* ------------------------------------------------------------------ */

const TONE_ICON: Record<string, IconName> = { ok: 'check', warn: 'info', bad: 'close', info: 'sparkles' };

export function Toasts() {
  const { toasts, dismiss } = useWallet();
  if (!toasts.length) return null;
  return (
    <div className="toasts" aria-live="polite">
      {toasts.map((t) => (
        <button key={t.id} type="button" className={`toast tone-${t.tone}`} onClick={() => dismiss(t.id)}>
          <span className="toast-icon">
            <Icon name={TONE_ICON[t.tone]} size={15} />
          </span>
          <span className="toast-text">
            <strong>{t.title}</strong>
            {t.detail && <em>{t.detail}</em>}
          </span>
          <span className="toast-x">
            <Icon name="close" size={13} />
          </span>
        </button>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Misc bits                                                           */
/* ------------------------------------------------------------------ */

export function Empty({ icon, title, hint, action }: { icon: IconName; title: string; hint: string; action?: React.ReactNode }) {
  return (
    <div className="empty">
      <span className="empty-icon">
        <Icon name={icon} size={22} />
      </span>
      <strong>{title}</strong>
      <p>{hint}</p>
      {action}
    </div>
  );
}

export function Divider() {
  return <div className="divider" />;
}
