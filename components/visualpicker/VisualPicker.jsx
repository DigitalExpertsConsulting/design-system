'use client';
/* global React */
export function VisualPicker({ options = [], value, defaultValue, onChange, multi = false, columns = 3, style }) {
  const [internal, setInternal] = React.useState(defaultValue !== undefined ? defaultValue : (multi ? [] : undefined));
  const current = value !== undefined ? value : internal;
  const selArr = multi ? (current || []) : [];
  const pick = (v) => {
    const next = multi ? (selArr.includes(v) ? selArr.filter((x) => x !== v) : [...selArr, v]) : v;
    if (value === undefined) setInternal(next);
    if (onChange) onChange(next);
  };
  return (
    <div role={multi ? 'group' : 'radiogroup'} style={{ display: 'grid', gridTemplateColumns: `repeat(${columns}, 1fr)`, gap: 12, fontFamily: 'var(--font-sans)', ...style }}>
      {options.map((o) => {
        const isSel = multi ? selArr.includes(o.value) : current === o.value;
        return (
          <button key={o.value} role={multi ? 'checkbox' : 'radio'} aria-checked={isSel} disabled={o.disabled} onClick={() => !o.disabled && pick(o.value)} style={{
            position: 'relative', textAlign: 'left', fontFamily: 'inherit', cursor: o.disabled ? 'not-allowed' : 'pointer',
            background: isSel ? 'var(--color-bg-selected)' : 'var(--color-bg-elevated)',
            border: isSel ? '1.5px solid var(--brand-600)' : '1px solid var(--color-border-strong)',
            borderRadius: 14, padding: isSel ? '17.5px' : 18, opacity: o.disabled ? 0.5 : 1,
            display: 'flex', flexDirection: 'column', gap: 6,
            boxShadow: isSel ? 'var(--shadow-brand-sm)' : 'none',
            transition: 'border 120ms var(--ease-standard), background 120ms var(--ease-standard)',
          }}>
            <span aria-hidden="true" style={{
              position: 'absolute', top: 12, right: 12, width: 20, height: 20, borderRadius: 999, boxSizing: 'border-box',
              border: isSel ? '1px solid var(--brand-600)' : '1px solid var(--color-border-strong)',
              background: isSel ? 'var(--brand-600)' : 'var(--color-bg-elevated)',
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            }}>{isSel && <svg width="11" height="11" viewBox="0 0 12 12"><path d="M2 6.5L4.8 9.2 10 3.5" fill="none" stroke="var(--color-fg-on-brand)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path></svg>}</span>
            {o.eyebrow && <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', color: isSel ? 'var(--brand-700)' : 'var(--color-fg-tertiary)' }}>{o.eyebrow}</span>}
            <span style={{ fontSize: 15, fontWeight: 700, color: 'var(--color-fg-primary)', paddingRight: 24 }}>{o.label}</span>
            {o.description && <span style={{ fontSize: 12, lineHeight: 1.55, color: 'var(--color-fg-secondary)', wordBreak: 'keep-all' }}>{o.description}</span>}
            {o.meta && <span style={{ fontSize: 13, fontWeight: 700, color: isSel ? 'var(--brand-700)' : 'var(--color-fg-primary)', marginTop: 2, fontVariantNumeric: 'tabular-nums' }}>{o.meta}</span>}
          </button>
        );
      })}
    </div>
  );
}
