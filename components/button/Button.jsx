'use client';
/* global React */
export function Button({ variant = 'primary', size = 'md', disabled, loading, fullWidth, children, onClick, style }) {
  const sizes = {
    sm: { padding: '7px 14px', fontSize: 13, borderRadius: 8 },
    md: { padding: '10px 20px', fontSize: 14, borderRadius: 10 },
    lg: { padding: '13px 26px', fontSize: 16, borderRadius: 12 },
  };
  const variants = {
    primary:   { background: 'var(--color-bg-brand)', color: 'var(--color-fg-on-brand)', border: '1px solid transparent', boxShadow: 'var(--shadow-brand-sm)' },
    gradient:  { background: 'var(--gradient-cta)', color: 'var(--color-fg-on-brand)', border: '1px solid transparent', boxShadow: 'var(--shadow-brand-sm)' },
    secondary: { background: 'var(--color-bg-elevated)', color: 'var(--color-fg-secondary)', border: '1px solid var(--color-border-strong)' },
    tinted:    { background: 'var(--brand-50)', color: 'var(--brand-700)', border: '1px solid transparent' },
    ghost:     { background: 'transparent', color: 'var(--color-fg-link)', border: '1px solid transparent' },
    danger:    { background: 'var(--danger-600)', color: 'var(--color-fg-on-brand)', border: '1px solid transparent' },
  };
  const base = disabled
    ? { background: 'var(--neutral-200)', color: 'var(--neutral-400)', border: '1px solid transparent', boxShadow: 'none' }
    : variants[variant] || variants.primary;
  const off = disabled || loading;
  return (
    <button onClick={off ? undefined : onClick} disabled={disabled} aria-busy={loading || undefined} style={{
      ...sizes[size] || sizes.md, ...base,
      fontWeight: 600, fontFamily: 'var(--font-sans)', cursor: disabled ? 'not-allowed' : 'pointer',
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
      width: fullWidth ? '100%' : undefined, whiteSpace: 'nowrap', opacity: loading ? 0.75 : 1,
      transition: 'background 150ms var(--ease-standard), box-shadow 150ms var(--ease-standard)',
      ...style,
    }}>{loading && <span aria-hidden="true" style={{ width: '1em', height: '1em', borderRadius: 999, border: '2px solid currentColor', borderTopColor: 'transparent', animation: 'ds-spin 0.8s linear infinite', flexShrink: 0 }}></span>}{children}</button>
  );
}
