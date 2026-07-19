'use client';
/* global React */
export function Dropdown({ label = '메뉴', items = [], onSelect, align = 'left', defaultOpen = false, style }) {
  const [open, setOpen] = React.useState(defaultOpen);
  const ref = React.useRef(null);
  const menuRef = React.useRef(null);
  React.useEffect(() => {
    const close = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);
  const onKeyDown = (e) => {
    if (e.key === 'Escape') { setOpen(false); return; }
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    if (!open) { setOpen(true); return; }
    const btns = menuRef.current ? [...menuRef.current.querySelectorAll('button:not(:disabled)')] : [];
    if (!btns.length) return;
    const i = btns.indexOf(document.activeElement);
    const next = e.key === 'ArrowDown' ? (i + 1) % btns.length : (i - 1 + btns.length) % btns.length;
    btns[next].focus();
  };
  return (
    <div ref={ref} onKeyDown={onKeyDown} style={{ position: 'relative', display: 'inline-flex', fontFamily: 'var(--font-sans)', ...style }}>
      <button onClick={() => setOpen(!open)} aria-expanded={open} style={{
        display: 'inline-flex', alignItems: 'center', gap: 8, padding: '9px 14px', borderRadius: 10,
        background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border-strong)', color: 'var(--color-fg-primary)',
        fontSize: 14, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit',
      }}>{label}<span aria-hidden="true" style={{ fontSize: 10, color: 'var(--color-fg-tertiary)', transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 150ms var(--ease-standard)' }}>▼</span></button>
      {open && <div role="menu" ref={menuRef} style={{
        position: 'absolute', top: 'calc(100% + 6px)', [align === 'right' ? 'right' : 'left']: 0, zIndex: 'var(--z-dropdown)',
        minWidth: 180, background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border-default)',
        borderRadius: 12, boxShadow: 'var(--shadow-md)', padding: 6, display: 'flex', flexDirection: 'column',
      }}>
        {items.map((it, i) => it === '-' ? <div key={i} style={{ height: 1, background: 'var(--color-border-default)', margin: '6px 4px' }}></div> : (
          <button key={it.id || i} role="menuitem" onClick={() => { setOpen(false); if (onSelect) onSelect(it.id); }} disabled={it.disabled} style={{
            display: 'flex', alignItems: 'center', gap: 8, padding: '9px 10px', border: 0, borderRadius: 8,
            background: 'transparent', textAlign: 'left', cursor: it.disabled ? 'not-allowed' : 'pointer', fontFamily: 'inherit',
            fontSize: 14, fontWeight: 500, opacity: it.disabled ? 0.45 : 1,
            color: it.danger ? 'var(--danger-600)' : 'var(--color-fg-primary)',
          }}>{it.label}</button>
        ))}
      </div>}
    </div>
  );
}
