'use client';
/* global React */
export function Search({ placeholder = '검색…', value, defaultValue, onChange, onClear, size = 'md', style }) {
  const [internal, setInternal] = React.useState(defaultValue || '');
  const val = value !== undefined ? value : internal;
  const set = (v) => { if (value === undefined) setInternal(v); if (onChange) onChange(v); };
  const h = size === 'sm' ? 34 : 40;
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, height: h, padding: '0 12px', background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border-strong)', borderRadius: 10, fontFamily: 'var(--font-sans)', boxSizing: 'border-box', ...style }}>
      <svg width="15" height="15" viewBox="0 0 15 15" aria-hidden="true" style={{ flexShrink: 0 }}><circle cx="6.5" cy="6.5" r="5" fill="none" stroke="var(--neutral-400)" strokeWidth="1.6"></circle><line x1="10.4" y1="10.4" x2="14" y2="14" stroke="var(--neutral-400)" strokeWidth="1.6" strokeLinecap="round"></line></svg>
      <input value={val} placeholder={placeholder} onChange={(e) => set(e.target.value)} aria-label={placeholder} style={{
        border: 0, outline: 'none', flex: 1, minWidth: 0, fontSize: 14, fontFamily: 'inherit', color: 'var(--color-fg-primary)', background: 'transparent',
      }} />
      {val && <button onClick={() => { set(''); if (onClear) onClear(); }} aria-label="지우기" style={{
        border: 0, background: 'var(--neutral-100)', color: 'var(--color-fg-tertiary)', cursor: 'pointer',
        width: 18, height: 18, borderRadius: 999, fontSize: 10, lineHeight: 1, padding: 0, flexShrink: 0, fontFamily: 'inherit',
      }}>✕</button>}
    </div>
  );
}
