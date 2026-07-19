'use client';
/* global React */
export function DuelingPicklist({ options = [], value, defaultValue = [], onChange, titles = ['선택 가능', '선택됨'], height = 220, style }) {
  const [internal, setInternal] = React.useState(defaultValue);
  const chosen = value !== undefined ? value : internal;
  const [marked, setMarked] = React.useState([]);
  const opts = options.map((o) => (typeof o === 'string' ? { value: o, label: o } : o));
  const left = opts.filter((o) => !chosen.includes(o.value));
  const right = chosen.map((v) => opts.find((o) => o.value === v)).filter(Boolean);
  const commit = (next) => { if (value === undefined) setInternal(next); if (onChange) onChange(next); setMarked([]); };
  const move = (dir) => {
    if (dir === 'right') commit([...chosen, ...marked.filter((v) => !chosen.includes(v))]);
    else commit(chosen.filter((v) => !marked.includes(v)));
  };
  const toggleMark = (v) => setMarked((cur) => cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v]);
  const listStyle = { flex: 1, minWidth: 0, border: '1px solid var(--color-border-strong)', borderRadius: 12, background: 'var(--color-bg-elevated)', overflowY: 'auto', height, padding: 5 };
  const itemStyle = (isMarked) => ({
    display: 'flex', width: '100%', padding: '8px 10px', border: 0, borderRadius: 8, textAlign: 'left', fontFamily: 'inherit',
    fontSize: 13, fontWeight: isMarked ? 600 : 500, cursor: 'pointer', marginBottom: 1,
    background: isMarked ? 'var(--color-bg-selected)' : 'transparent',
    color: isMarked ? 'var(--color-fg-selected)' : 'var(--color-fg-primary)',
  });
  const arrowBtn = (dis) => ({
    width: 34, height: 34, borderRadius: 10, border: '1px solid var(--color-border-strong)',
    background: 'var(--color-bg-elevated)', cursor: dis ? 'not-allowed' : 'pointer', fontSize: 13,
    color: dis ? 'var(--color-fg-disabled)' : 'var(--color-fg-secondary)', fontFamily: 'inherit',
  });
  const markedInLeft = marked.some((v) => left.find((o) => o.value === v));
  const markedInRight = marked.some((v) => chosen.includes(v));
  const col = (title, items) => (
    <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
      <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-fg-primary)' }}>{title} <span style={{ color: 'var(--color-fg-tertiary)', fontWeight: 500, fontVariantNumeric: 'tabular-nums' }}>({items.length})</span></div>
      <div role="listbox" aria-multiselectable="true" style={listStyle}>
        {items.map((o) => (
          <button key={o.value} role="option" aria-selected={marked.includes(o.value)} onClick={() => toggleMark(o.value)} style={itemStyle(marked.includes(o.value))}>{o.label}</button>
        ))}
        {items.length === 0 && <div style={{ padding: '14px 10px', fontSize: 12, color: 'var(--color-fg-tertiary)', textAlign: 'center' }}>항목 없음</div>}
      </div>
    </div>
  );
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'stretch', fontFamily: 'var(--font-sans)', ...style }}>
      {col(titles[0], left)}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, justifyContent: 'center' }}>
        <button onClick={() => markedInLeft && move('right')} disabled={!markedInLeft} aria-label="선택으로 이동" style={arrowBtn(!markedInLeft)}>▶</button>
        <button onClick={() => markedInRight && move('left')} disabled={!markedInRight} aria-label="선택 해제" style={arrowBtn(!markedInRight)}>◀</button>
      </div>
      {col(titles[1], right)}
    </div>
  );
}
