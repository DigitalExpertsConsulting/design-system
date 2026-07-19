'use client';
/* global React */
const PROGRESS_TONES = {
  brand:   'var(--brand-600)',
  success: 'var(--success-600)',
  warning: 'var(--warning-600)',
  danger:  'var(--danger-600)',
  purple:  'var(--purple-600)',
  teal:    'var(--teal-600)',
};
export function Progress({ value = 0, tone = 'brand', showLabel, height = 8, style }) {
  const pct = Math.max(0, Math.min(100, value));
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontFamily: 'var(--font-sans)', ...style }}>
      <div style={{ flex: 1, height, borderRadius: 999, background: 'var(--neutral-100)', overflow: 'hidden' }}>
        <div style={{ width: pct + '%', height: '100%', borderRadius: 999, background: PROGRESS_TONES[tone] || PROGRESS_TONES.brand, transition: 'width 320ms var(--ease-standard)' }}></div>
      </div>
      {showLabel && <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-fg-primary)', fontVariantNumeric: 'tabular-nums', width: 38, textAlign: 'right' }}>{pct}%</span>}
    </div>
  );
}
