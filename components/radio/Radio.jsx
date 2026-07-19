'use client';
/* global React */
export function Radio({ options = [], value, defaultValue, onChange, direction = 'row', disabled, style }) {
  const [internal, setInternal] = React.useState(defaultValue);
  const current = value !== undefined ? value : internal;
  return (
    <div role="radiogroup" style={{ display: 'flex', flexDirection: direction === 'column' ? 'column' : 'row', gap: direction === 'column' ? 10 : 20, fontFamily: 'var(--font-sans)', ...style }}>
      {options.map((o) => {
        const opt = typeof o === 'string' ? { value: o, label: o } : o;
        const isOn = current === opt.value;
        const off = disabled || opt.disabled;
        const pick = () => {
          if (off) return;
          if (value === undefined) setInternal(opt.value);
          if (onChange) onChange(opt.value);
        };
        return (
          <label key={opt.value} style={{ display: 'inline-flex', alignItems: 'center', gap: 9, cursor: off ? 'not-allowed' : 'pointer', opacity: off ? 0.5 : 1, minHeight: 24 }}>
            <input type="radio" checked={isOn} disabled={off} onChange={pick} style={{ position: 'absolute', opacity: 0, width: 1, height: 1 }} />
            <span aria-hidden="true" style={{
              width: 20, height: 20, borderRadius: 999, flexShrink: 0, boxSizing: 'border-box',
              border: isOn ? '6px solid var(--brand-600)' : '1px solid var(--color-border-strong)',
              background: 'var(--color-bg-elevated)', transition: 'border 120ms var(--ease-standard)',
            }}></span>
            <span style={{ fontSize: 14, color: 'var(--color-fg-primary)' }}>{opt.label}</span>
          </label>
        );
      })}
    </div>
  );
}
