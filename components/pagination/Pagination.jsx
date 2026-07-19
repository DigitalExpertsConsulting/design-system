'use client';
/* global React */
export function Pagination({ page = 1, totalPages = 1, onChange, style }) {
  const go = (p) => { if (p >= 1 && p <= totalPages && onChange) onChange(p); };
  const pages = [];
  const win = 2;
  for (let p = 1; p <= totalPages; p++) {
    if (p === 1 || p === totalPages || Math.abs(p - page) <= win) pages.push(p);
    else if (pages[pages.length - 1] !== '…') pages.push('…');
  }
  const btn = (active) => ({
    minWidth: 34, height: 34, padding: '0 8px', borderRadius: 8, fontSize: 14, fontFamily: 'inherit',
    fontWeight: active ? 700 : 500, cursor: 'pointer', border: '1px solid ' + (active ? 'var(--brand-600)' : 'transparent'),
    background: active ? 'var(--brand-50)' : 'transparent', color: active ? 'var(--brand-700)' : 'var(--color-fg-secondary)',
    fontVariantNumeric: 'tabular-nums',
  });
  return (
    <nav aria-label="페이지" style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontFamily: 'var(--font-sans)', ...style }}>
      <button onClick={() => go(page - 1)} disabled={page <= 1} aria-label="이전" style={{ ...btn(false), opacity: page <= 1 ? 0.4 : 1, cursor: page <= 1 ? 'not-allowed' : 'pointer' }}>‹</button>
      {pages.map((p, i) => p === '…'
        ? <span key={'e' + i} style={{ padding: '0 6px', color: 'var(--color-fg-tertiary)' }}>…</span>
        : <button key={p} onClick={() => go(p)} aria-current={p === page ? 'page' : undefined} style={btn(p === page)}>{p}</button>)}
      <button onClick={() => go(page + 1)} disabled={page >= totalPages} aria-label="다음" style={{ ...btn(false), opacity: page >= totalPages ? 0.4 : 1, cursor: page >= totalPages ? 'not-allowed' : 'pointer' }}>›</button>
    </nav>
  );
}
