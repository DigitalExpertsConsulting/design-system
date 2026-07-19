'use client';
/* global React */
export function Slider({ min = 0, max = 100, step = 1, value, defaultValue, onChange, label, unit = '', disabled, style }) {
  const [internal, setInternal] = React.useState(defaultValue !== undefined ? defaultValue : min);
  const val = value !== undefined ? value : internal;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontFamily: 'var(--font-sans)', opacity: disabled ? 0.5 : 1, ...style }}>
      {(label || unit !== null) && <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        {label && <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-fg-primary)' }}>{label}</span>}
        <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--brand-700)', fontVariantNumeric: 'tabular-nums' }}>{val}{unit}</span>
      </div>}
      <input type="range" min={min} max={max} step={step} value={val} disabled={disabled}
        onChange={(e) => { const v = Number(e.target.value); if (value === undefined) setInternal(v); if (onChange) onChange(v); }}
        style={{ width: '100%', accentColor: 'var(--brand-600)', cursor: disabled ? 'not-allowed' : 'pointer', margin: 0 }} />
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--color-fg-tertiary)', fontVariantNumeric: 'tabular-nums' }}>
        <span>{min}{unit}</span><span>{max}{unit}</span>
      </div>
    </div>
  );
}
