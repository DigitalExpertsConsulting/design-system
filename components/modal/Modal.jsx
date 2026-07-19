'use client';
/* global React */
export function Modal({ open = true, title, onClose, footer, width = 480, children, style }) {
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
    <div onClick={onClose} style={{
      position: 'fixed', inset: 0, background: 'var(--color-backdrop)', zIndex: 'var(--z-overlay)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24, fontFamily: 'var(--font-sans)',
    }}>
      <div onClick={(e) => e.stopPropagation()} ref={panelRef} tabIndex={-1} role="dialog" aria-modal="true" aria-label={title} style={{
        background: 'var(--color-bg-elevated)', borderRadius: 20, boxShadow: 'var(--shadow-lg)', width, maxWidth: '100%',
        display: 'flex', flexDirection: 'column', overflow: 'hidden', outline: 'none', ...style,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', padding: '18px 24px', borderBottom: '1px solid var(--color-border-default)' }}>
          <div style={{ fontSize: 17, fontWeight: 700, color: 'var(--color-fg-primary)', flex: 1 }}>{title}</div>
          {onClose && <button onClick={onClose} aria-label="닫기" style={{
            border: 0, background: 'var(--neutral-100)', color: 'var(--color-fg-secondary)', cursor: 'pointer',
            width: 30, height: 30, borderRadius: 999, fontSize: 15, lineHeight: 1, fontFamily: 'inherit',
          }}>✕</button>}
        </div>
        <div style={{ padding: 24 }}>{children}</div>
        {footer && <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, padding: '16px 24px', borderTop: '1px solid var(--color-border-default)', background: 'var(--neutral-50)' }}>{footer}</div>}
      </div>
    </div>
  );
}
