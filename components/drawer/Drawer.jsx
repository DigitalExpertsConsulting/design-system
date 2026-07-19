'use client';
/* global React */
export function Drawer({ open = true, title, onClose, footer, width = 400, side = 'right', children, style }) {
  const panelRef = React.useRef(null);
  React.useEffect(() => {
    if (!open) return;
    if (panelRef.current) panelRef.current.focus();
    const key = (e) => { if (e.key === 'Escape' && onClose) onClose(); };
    document.addEventListener('keydown', key);
    return () => document.removeEventListener('keydown', key);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, background: 'var(--color-backdrop)', zIndex: 'var(--z-overlay)', display: 'flex', justifyContent: side === 'left' ? 'flex-start' : 'flex-end', fontFamily: 'var(--font-sans)' }}>
      <div onClick={(e) => e.stopPropagation()} ref={panelRef} tabIndex={-1} role="dialog" aria-modal="true" aria-label={title} style={{
        background: 'var(--color-bg-elevated)', width, maxWidth: '90vw', height: '100%', boxShadow: 'var(--shadow-xl)',
        display: 'flex', flexDirection: 'column', outline: 'none', ...style,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', padding: '18px 24px', borderBottom: '1px solid var(--color-border-default)', flexShrink: 0 }}>
          <div style={{ fontSize: 17, fontWeight: 700, color: 'var(--color-fg-primary)', flex: 1 }}>{title}</div>
          {onClose && <button onClick={onClose} aria-label="닫기" style={{ border: 0, background: 'var(--neutral-100)', color: 'var(--color-fg-secondary)', cursor: 'pointer', width: 30, height: 30, borderRadius: 999, fontSize: 15, lineHeight: 1, fontFamily: 'inherit' }}>✕</button>}
        </div>
        <div style={{ padding: 24, flex: 1, overflowY: 'auto' }}>{children}</div>
        {footer && <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, padding: '16px 24px', borderTop: '1px solid var(--color-border-default)', background: 'var(--neutral-50)', flexShrink: 0 }}>{footer}</div>}
      </div>
    </div>
  );
}
