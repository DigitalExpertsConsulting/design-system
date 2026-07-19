'use client';
/* global React */
export function VerticalNav({ groups = [], active, onNavigate, style }) {
  return (
    <nav style={{ display: 'flex', flexDirection: 'column', gap: 4, fontFamily: 'var(--font-sans)', ...style }}>
      {groups.map((g, gi) => (
        <div key={gi} style={{ marginTop: gi > 0 ? 12 : 0 }}>
          {g.label && <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--color-fg-tertiary)', padding: '8px 8px 6px' }}>{g.label}</div>}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            {g.items.map((i) => {
              const isActive = active === i.id;
              return (
                <button key={i.id} onClick={() => onNavigate && onNavigate(i.id)} aria-current={isActive ? 'page' : undefined} style={{
                  display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px',
                  border: 0, background: isActive ? 'var(--brand-50)' : 'transparent',
                  color: isActive ? 'var(--brand-700)' : 'var(--color-fg-secondary)',
                  fontWeight: isActive ? 600 : 500, fontSize: 13, borderRadius: 8,
                  cursor: 'pointer', fontFamily: 'inherit', textAlign: 'left', width: '100%',
                }}>
                  <span style={{ width: 3, height: 16, borderRadius: 2, background: isActive ? 'var(--brand-600)' : 'transparent', flexShrink: 0 }}></span>
                  <span style={{ flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{i.label}</span>
                  {i.badge && <span style={{
                    fontSize: 12, fontWeight: 600, padding: '1px 7px', borderRadius: 999, minWidth: 20, textAlign: 'center',
                    background: isActive ? 'var(--brand-600)' : 'var(--neutral-100)',
                    color: isActive ? 'var(--color-fg-on-brand)' : 'var(--color-fg-tertiary)',
                  }}>{i.badge}</span>}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );
}
