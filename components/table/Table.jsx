'use client';
/* global React */
export function Table({ columns = [], rows = [], compact, sortKey, sortDir, onSort, defaultSortKey, defaultSortDir = 'asc', minWidth, wrapperStyle, style }) {
  const pad = compact ? '10px 16px' : '14px 20px';
  const [iKey, setIKey] = React.useState(defaultSortKey);
  const [iDir, setIDir] = React.useState(defaultSortDir);
  const key = sortKey !== undefined ? sortKey : iKey;
  const dir = sortDir !== undefined ? sortDir : iDir;
  const cols = columns.map((c) => (typeof c === 'string' ? { key: c, label: c } : c));
  const click = (col) => {
    if (!col.sortable) return;
    const nextDir = key === col.key && dir === 'asc' ? 'desc' : 'asc';
    if (sortKey === undefined) { setIKey(col.key); setIDir(nextDir); }
    if (onSort) onSort(col.key, nextDir);
  };
  let sorted = rows;
  if (key && sortKey === undefined) {
    sorted = [...rows].sort((a, b) => {
      const av = a[key], bv = b[key];
      const cmp = typeof av === 'number' && typeof bv === 'number' ? av - bv : String(av).localeCompare(String(bv), 'ko', { numeric: true });
      return dir === 'desc' ? -cmp : cmp;
    });
  }
  return (
    // 가로 스크롤은 표 자체 컨테이너 안에서 — 컬럼이 많아도 바깥 레이아웃을 밀지 않는다.
    // 실제로 스크롤시키려면 minWidth를 지정(예: minWidth={880}). 미지정 시 기존과 동일하게 100% 폭.
    <div style={{ width: '100%', overflowX: 'auto', ...wrapperStyle }}>
    <table style={{ width: '100%', minWidth, borderCollapse: 'collapse', fontFamily: 'var(--font-sans)', fontSize: 14, ...style }}>
      <thead>
        <tr>
          {cols.map((col) => {
            const active = col.sortable && key === col.key;
            return <th key={col.key} onClick={() => click(col)}
              aria-sort={active ? (dir === 'asc' ? 'ascending' : 'descending') : undefined}
              title={col.sortable ? '클릭하여 정렬' : undefined}
              style={{
                textAlign: col.align || 'left', padding: pad, fontSize: 12, fontWeight: 600,
                color: active ? 'var(--brand-700)' : 'var(--color-fg-tertiary)',
                textTransform: 'uppercase', letterSpacing: '0.05em',
                borderBottom: '1px solid var(--color-border-default)', background: 'var(--neutral-50)', whiteSpace: 'nowrap',
                cursor: col.sortable ? 'pointer' : 'default', userSelect: 'none',
              }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                {col.label}
                {col.sortable && <span aria-hidden="true" style={{ display: 'inline-flex', flexDirection: 'column', lineHeight: 0.9, fontSize: 8 }}>
                  <span style={{ color: active && dir === 'asc' ? 'var(--brand-600)' : 'var(--neutral-300)' }}>▲</span>
                  <span style={{ color: active && dir === 'desc' ? 'var(--brand-600)' : 'var(--neutral-300)' }}>▼</span>
                </span>}
              </span>
            </th>;
          })}
        </tr>
      </thead>
      <tbody>
        {sorted.map((row, i) => (
          <tr key={i}>
            {cols.map((col) => (
              <td key={col.key} style={{
                padding: pad, textAlign: col.align || 'left', color: 'var(--color-fg-primary)',
                borderBottom: i === sorted.length - 1 ? 'none' : '1px solid var(--color-border-default)',
                fontVariantNumeric: 'tabular-nums',
              }}>{row[col.key]}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
    </div>
  );
}
