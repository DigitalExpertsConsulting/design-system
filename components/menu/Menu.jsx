'use client';
/* global React */
export function Menu({ items = [], onSelect, width = 200, style }) {
  const ref = React.useRef(null);
  const onKeyDown = (e) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    const btns = ref.current ? [...ref.current.querySelectorAll('button:not(:disabled)')] : [];
    if (!btns.length) return;
    const i = btns.indexOf(document.activeElement);
    const next = e.key === 'ArrowDown' ? (i + 1) % btns.length : (i - 1 + btns.length) % btns.length;
    btns[next].focus();
  };
  return (
    <div role="menu" ref={ref} onKeyDown={onKeyDown} style={{
      width, background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border-default)', borderRadius: 12,
      boxShadow: 'var(--shadow-md)', padding: 6, display: 'flex', flexDirection: 'column', fontFamily: 'var(--font-sans)', boxSizing: 'border-box', ...style,
    }}>
      {items.map((it, i) => {
        if (it === '-') return <div key={i} style={{ height: 1, background: 'var(--color-border-default)', margin: '6px 4px' }}></div>;
        if (it.heading) return <div key={i} style={{ padding: '8px 10px 4px', fontSize: 11, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--color-fg-tertiary)' }}>{it.heading}</div>;
        return (
          <button key={it.id || i} role="menuitem" disabled={it.disabled} onClick={() => { if (!it.disabled && onSelect) onSelect(it.id); }} style={{
            display: 'flex', alignItems: 'center', gap: 8, padding: '9px 10px', border: 0, borderRadius: 8,
            background: it.selected ? 'var(--brand-50)' : 'transparent', textAlign: 'left',
            cursor: it.disabled ? 'not-allowed' : 'pointer', fontFamily: 'inherit', fontSize: 14,
            fontWeight: it.selected ? 600 : 500, opacity: it.disabled ? 0.45 : 1,
            color: it.danger ? 'var(--danger-600)' : it.selected ? 'var(--brand-700)' : 'var(--color-fg-primary)',
          }}>
            <span style={{ flex: 1 }}>{it.label}</span>
            {it.shortcut && <span style={{ fontSize: 12, color: 'var(--color-fg-tertiary)', fontFamily: 'var(--font-mono)' }}>{it.shortcut}</span>}
            {it.selected && <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 6.5L4.8 9.2 10 3.5" fill="none" stroke="var(--brand-600)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path></svg>}
          </button>
        );
      })}
    </div>
  );
}
