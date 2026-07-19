'use client';
/* global React */
export function SplitButton({ label = '실행', onClick, items = [], onSelect, variant = 'primary', size = 'md', align = 'left', disabled, style }) {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef(null);
  React.useEffect(() => {
    const close = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);
  const pad = size === 'sm' ? '7px 14px' : '10px 18px';
  const fs = size === 'sm' ? 13 : 14;
  const main = variant === 'secondary'
    ? { background: 'var(--color-bg-elevated)', color: 'var(--color-fg-secondary)', border: '1px solid var(--color-border-strong)' }
    : { background: 'var(--color-bg-brand)', color: 'var(--color-fg-on-brand)', border: '1px solid transparent' };
  const off = disabled ? { background: 'var(--neutral-200)', color: 'var(--neutral-400)', border: '1px solid transparent' } : main;
  return (
    <div ref={ref} style={{ position: 'relative', display: 'inline-flex', fontFamily: 'var(--font-sans)', ...style }}>
      <button onClick={disabled ? undefined : onClick} disabled={disabled} style={{
        ...off, padding: pad, fontSize: fs, fontWeight: 600, fontFamily: 'inherit',
        borderRadius: '10px 0 0 10px', cursor: disabled ? 'not-allowed' : 'pointer', whiteSpace: 'nowrap',
      }}>{label}</button>
      <button onClick={disabled ? undefined : () => setOpen(!open)} disabled={disabled} aria-label="추가 작업" aria-expanded={open} style={{
        ...off, padding: '0 10px', fontSize: 10, fontFamily: 'inherit',
        borderRadius: '0 10px 10px 0', cursor: disabled ? 'not-allowed' : 'pointer',
        borderLeft: '1px solid rgba(255,255,255,0.35)',
      }}>▼</button>
      {open && <div role="menu" style={{
        position: 'absolute', top: 'calc(100% + 6px)', [align === 'right' ? 'right' : 'left']: 0, zIndex: 'var(--z-dropdown)', minWidth: 170,
        background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border-default)', borderRadius: 12,
        boxShadow: 'var(--shadow-md)', padding: 6, display: 'flex', flexDirection: 'column',
      }}>
        {items.map((it, i) => (
          <button key={it.id || i} role="menuitem" onClick={() => { setOpen(false); if (onSelect) onSelect(it.id); }} style={{
            display: 'flex', padding: '9px 10px', border: 0, borderRadius: 8, background: 'transparent',
            textAlign: 'left', cursor: 'pointer', fontFamily: 'inherit', fontSize: 14, fontWeight: 500,
            color: it.danger ? 'var(--danger-600)' : 'var(--color-fg-primary)',
          }}>{it.label}</button>
        ))}
      </div>}
    </div>
  );
}
