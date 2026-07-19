'use client';
/* global React */
const RING_TONES = { brand: 'var(--brand-600)', success: 'var(--success-600)', warning: 'var(--warning-600)', danger: 'var(--danger-600)', purple: 'var(--purple-600)', teal: 'var(--teal-600)' };
export function ProgressRing({ value = 0, size = 64, thickness = 6, tone = 'brand', label, showValue = true, style }) {
  const pct = Math.max(0, Math.min(100, value));
  const r = (size - thickness) / 2;
  const C = 2 * Math.PI * r;
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12, fontFamily: 'var(--font-sans)', ...style }}>
      <div style={{ position: 'relative', width: size, height: size, flexShrink: 0 }} role="img" aria-label={(label ? label + ' ' : '') + pct + '%'}>
        <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }} aria-hidden="true">
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--neutral-100)" strokeWidth={thickness}></circle>
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={RING_TONES[tone] || RING_TONES.brand} strokeWidth={thickness} strokeLinecap="round"
            strokeDasharray={(pct / 100) * C + ' ' + C} style={{ transition: 'stroke-dasharray 320ms var(--ease-standard)' }}></circle>
        </svg>
        {showValue && <span style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: Math.round(size * 0.24), fontWeight: 700, color: 'var(--color-fg-primary)', fontVariantNumeric: 'tabular-nums' }}>{pct}<span style={{ fontSize: Math.round(size * 0.14), fontWeight: 500, color: 'var(--color-fg-tertiary)' }}>%</span></span>}
      </div>
      {label && <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-fg-secondary)' }}>{label}</span>}
    </div>
  );
}
