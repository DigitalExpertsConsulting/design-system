'use client';
/* global React */
export function Loader({ size = 24, color = 'var(--brand-600)', label, style }) {
  return (
    <span role="status" aria-label={label || '로딩 중'} style={{ display: 'inline-flex', alignItems: 'center', gap: 10, fontFamily: 'var(--font-sans)', ...style }}>
      <span aria-hidden="true" style={{
        width: size, height: size, borderRadius: 999, boxSizing: 'border-box', flexShrink: 0,
        border: Math.max(2, Math.round(size / 9)) + 'px solid var(--neutral-200)', borderTopColor: color,
        animation: 'ds-spin 0.8s linear infinite',
      }}></span>
      {label && <span style={{ fontSize: 14, color: 'var(--color-fg-secondary)' }}>{label}</span>}
    </span>
  );
}
