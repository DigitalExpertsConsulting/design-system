'use client';
/* global React */
const TOAST_TONES = {
  info:    ['var(--brand-600)'],
  success: ['var(--success-600)'],
  warning: ['var(--warning-600)'],
  danger:  ['var(--danger-600)'],
};
export function Toast({ tone = 'info', title, children, action, onClose, style }) {
  const [accent] = TOAST_TONES[tone] || TOAST_TONES.info;
  return (
    <div role="status" style={{
      display: 'flex', alignItems: 'flex-start', gap: 12, width: 380, maxWidth: '100%', boxSizing: 'border-box',
      background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border-default)', borderRadius: 14,
      boxShadow: 'var(--shadow-md)', padding: '14px 16px', fontFamily: 'var(--font-sans)', ...style,
    }}>
      <span aria-hidden="true" style={{ width: 8, height: 8, borderRadius: 999, background: accent, marginTop: 6, flexShrink: 0 }}></span>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2, flex: 1, minWidth: 0 }}>
        {title && <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--color-fg-primary)' }}>{title}</div>}
        {children && <div style={{ fontSize: 13, lineHeight: 1.55, color: 'var(--color-fg-secondary)' }}>{children}</div>}
        {action && <div style={{ marginTop: 6 }}>{action}</div>}
      </div>
      {onClose && <button onClick={onClose} aria-label="닫기" style={{ border: 0, background: 'transparent', color: 'var(--color-fg-tertiary)', cursor: 'pointer', fontSize: 14, padding: 2, fontFamily: 'inherit', flexShrink: 0 }}>✕</button>}
    </div>
  );
}
