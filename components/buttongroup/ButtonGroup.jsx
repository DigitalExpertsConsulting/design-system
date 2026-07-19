'use client';
/* global React */
export function ButtonGroup({ options = [], value, defaultValue, onChange, size = 'md', style }) {
  const opts = options.map((o) => (typeof o === 'string' ? { value: o, label: o } : o));
  const [internal, setInternal] = React.useState(defaultValue !== undefined ? defaultValue : (opts[0] && opts[0].value));
  const current = value !== undefined ? value : internal;
  const pad = size === 'sm' ? '6px 12px' : '8px 16px';
  return (
    <div role="group" style={{ display: 'inline-flex', gap: 2, background: 'var(--neutral-100)', borderRadius: 10, padding: 3, fontFamily: 'var(--font-sans)', ...style }}>
      {opts.map((o) => {
        const active = o.value === current;
        return (
          <button key={o.value} aria-pressed={active} disabled={o.disabled}
            onClick={() => { if (o.disabled) return; if (value === undefined) setInternal(o.value); if (onChange) onChange(o.value); }}
            style={{
              padding: pad, border: 0, borderRadius: 8, cursor: o.disabled ? 'not-allowed' : 'pointer', fontFamily: 'inherit', whiteSpace: 'nowrap',
              fontSize: size === 'sm' ? 13 : 14, fontWeight: active ? 600 : 500, opacity: o.disabled ? 0.45 : 1,
              background: active ? 'var(--color-bg-elevated)' : 'transparent', color: active ? 'var(--brand-700)' : 'var(--color-fg-secondary)',
              boxShadow: active ? 'var(--shadow-xs)' : 'none',
              transition: 'background 120ms var(--ease-standard)',
            }}>{o.label}</button>
        );
      })}
    </div>
  );
}
