'use client';
/* global React */
export function NumberField({ label, value, defaultValue = 0, onChange, min, max, step = 1, unit, disabled, style }) {
  const [internal, setInternal] = React.useState(defaultValue);
  const val = value !== undefined ? value : internal;
  const clamp = (v) => {
    if (min !== undefined) v = Math.max(min, v);
    if (max !== undefined) v = Math.min(max, v);
    return v;
  };
  const set = (v) => { const c = clamp(v); if (value === undefined) setInternal(c); if (onChange) onChange(c); };
  const btn = (dis) => ({
    width: 34, height: 38, border: 0, background: 'transparent', cursor: dis || disabled ? 'not-allowed' : 'pointer',
    fontSize: 16, fontWeight: 600, color: dis || disabled ? 'var(--color-fg-disabled)' : 'var(--color-fg-secondary)', fontFamily: 'inherit', flexShrink: 0,
  });
  const atMin = min !== undefined && val <= min, atMax = max !== undefined && val >= max;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontFamily: 'var(--font-sans)', ...style }}>
      {label && <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-fg-primary)' }}>{label}</label>}
      <div style={{ display: 'inline-flex', alignItems: 'center', border: '1px solid var(--color-border-strong)', borderRadius: 10, background: disabled ? 'var(--neutral-100)' : 'var(--color-bg-elevated)', overflow: 'hidden', opacity: disabled ? 0.6 : 1, width: 'fit-content' }}>
        <button onClick={() => !disabled && set(val - step)} disabled={disabled || atMin} aria-label="감소" style={btn(atMin)}>−</button>
        <input value={val} inputMode="numeric" disabled={disabled}
          onChange={(e) => { const n = Number(e.target.value.replace(/[^\d.-]/g, '')); if (!Number.isNaN(n)) set(n); }}
          style={{ width: 56, textAlign: 'center', border: 0, outline: 'none', fontSize: 14, fontWeight: 600, fontFamily: 'inherit', color: 'var(--color-fg-primary)', background: 'transparent', fontVariantNumeric: 'tabular-nums', borderLeft: '1px solid var(--color-border-default)', borderRight: '1px solid var(--color-border-default)', height: 38, boxSizing: 'border-box' }} />
        <button onClick={() => !disabled && set(val + step)} disabled={disabled || atMax} aria-label="증가" style={btn(atMax)}>+</button>
      </div>
      {unit && <span style={{ fontSize: 12, color: 'var(--color-fg-tertiary)' }}>{unit}</span>}
    </div>
  );
}
