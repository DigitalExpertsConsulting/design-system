'use client';
/* global React */
export function Accordion({ items = [], defaultOpen, allowMultiple = false, style }) {
  const [open, setOpen] = React.useState(defaultOpen ? [defaultOpen] : []);
  const toggle = (id) => setOpen((cur) => cur.includes(id)
    ? cur.filter((x) => x !== id)
    : allowMultiple ? [...cur, id] : [id]);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', border: '1px solid var(--color-border-default)', borderRadius: 14, background: 'var(--color-bg-elevated)', overflow: 'hidden', fontFamily: 'var(--font-sans)', ...style }}>
      {items.map((it, i) => {
        const isOpen = open.includes(it.id);
        return (
          <div key={it.id} style={{ borderTop: i > 0 ? '1px solid var(--color-border-default)' : 'none' }}>
            <button onClick={() => toggle(it.id)} aria-expanded={isOpen} style={{
              display: 'flex', alignItems: 'center', gap: 10, width: '100%', padding: '15px 20px',
              background: 'transparent', border: 0, cursor: 'pointer', textAlign: 'left', fontFamily: 'inherit',
              fontSize: 15, fontWeight: 600, color: 'var(--color-fg-primary)',
            }}>
              <span style={{ flex: 1 }}>{it.title}</span>
              <span aria-hidden="true" style={{ fontSize: 11, color: 'var(--color-fg-tertiary)', transform: isOpen ? 'rotate(180deg)' : 'none', transition: 'transform 150ms var(--ease-standard)' }}>▼</span>
            </button>
            {isOpen && <div style={{ padding: '0 20px 16px', fontSize: 14, lineHeight: 1.65, color: 'var(--color-fg-secondary)' }}>{it.content}</div>}
          </div>
        );
      })}
    </div>
  );
}
