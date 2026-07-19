'use client';
/* global React */
export function Card({ title, subtitle, actions, footer, padding = 24, children, style }) {
  return (
    <div style={{
      background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border-default)', borderRadius: 14,
      boxShadow: 'var(--shadow-sm)', fontFamily: 'var(--font-sans)', overflow: 'hidden',
      display: 'flex', flexDirection: 'column', ...style,
    }}>
      {(title || actions) && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '16px 20px', borderBottom: '1px solid var(--color-border-default)' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2, flex: 1, minWidth: 0 }}>
            {title && <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--color-fg-primary)' }}>{title}</div>}
            {subtitle && <div style={{ fontSize: 13, color: 'var(--color-fg-tertiary)' }}>{subtitle}</div>}
          </div>
          {actions && <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>{actions}</div>}
        </div>
      )}
      <div style={{ padding, flex: 1 }}>{children}</div>
      {footer && <div style={{ padding: '14px 20px', borderTop: '1px solid var(--color-border-default)', background: 'var(--neutral-50)' }}>{footer}</div>}
    </div>
  );
}
