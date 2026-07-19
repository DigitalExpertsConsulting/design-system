'use client';
/* global React */
export function PageHeader({ title, subtitle, breadcrumb, actions, tabs, style }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14, padding: '24px 0 0', fontFamily: 'var(--font-sans)', borderBottom: tabs ? 'none' : '1px solid var(--color-border-default)', paddingBottom: tabs ? 0 : 20, ...style }}>
      {breadcrumb}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, flex: 1, minWidth: 0 }}>
          <h1 style={{ margin: 0, fontSize: 24, fontWeight: 700, color: 'var(--color-fg-primary)', letterSpacing: '-0.01em' }}>{title}</h1>
          {subtitle && <p style={{ margin: 0, fontSize: 14, color: 'var(--color-fg-tertiary)' }}>{subtitle}</p>}
        </div>
        {actions && <div style={{ display: 'flex', gap: 10, flexShrink: 0 }}>{actions}</div>}
      </div>
      {tabs}
    </div>
  );
}
