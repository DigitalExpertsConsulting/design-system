'use client';
/* global React */
export function Path({ stages = [], current = 0, onSelect, style }) {
  return (
    <div role="list" aria-label="단계" style={{ display: 'flex', gap: 4, fontFamily: 'var(--font-sans)', ...style }}>
      {stages.map((s, i) => {
        const stage = typeof s === 'string' ? { label: s } : s;
        const done = i < current, active = i === current;
        const bg = active ? 'var(--brand-600)' : done ? 'var(--brand-100)' : 'var(--neutral-100)';
        const fg = active ? 'var(--color-fg-on-brand)' : done ? 'var(--brand-700)' : 'var(--color-fg-tertiary)';
        const clip = 'polygon(0 0, calc(100% - 12px) 0, 100% 50%, calc(100% - 12px) 100%, 0 100%, 12px 50%)';
        return (
          <button key={i} role="listitem" aria-current={active ? 'step' : undefined}
            onClick={onSelect ? () => onSelect(i) : undefined} style={{
            flex: 1, border: 0, padding: '9px 18px', cursor: onSelect ? 'pointer' : 'default',
            background: bg, color: fg, fontSize: 13, fontWeight: active ? 700 : 600, fontFamily: 'inherit',
            clipPath: i === 0 ? 'polygon(0 0, calc(100% - 12px) 0, 100% 50%, calc(100% - 12px) 100%, 0 100%)' : clip,
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6, whiteSpace: 'nowrap',
            transition: 'background 150ms var(--ease-standard)',
          }}>
            {done && <svg width="11" height="11" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 6.5L4.8 9.2 10 3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path></svg>}
            {stage.label}
          </button>
        );
      })}
    </div>
  );
}
