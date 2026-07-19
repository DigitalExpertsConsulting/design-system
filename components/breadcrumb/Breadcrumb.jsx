'use client';
/* global React */
export function Breadcrumb({ items = [], style }) {
  return (
    <nav aria-label="브레드크럼" style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontFamily: 'var(--font-sans)', flexWrap: 'wrap', ...style }}>
      {items.map((it, i) => {
        const item = typeof it === 'string' ? { label: it } : it;
        const last = i === items.length - 1;
        return (
          <React.Fragment key={i}>
            {i > 0 && <span aria-hidden="true" style={{ color: 'var(--neutral-300)' }}>/</span>}
            {last
              ? <span aria-current="page" style={{ fontWeight: 600, color: 'var(--color-fg-primary)' }}>{item.label}</span>
              : <a href={item.href || '#'} style={{ color: 'var(--color-fg-tertiary)', textDecoration: 'none' }}>{item.label}</a>}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
