'use client';
/* global React */
const CAL_TONES = { brand: ['var(--brand-100)', 'var(--brand-700)'], purple: ['var(--purple-100)', 'var(--purple-700)'], teal: ['var(--teal-100)', 'var(--teal-700)'], orange: ['var(--orange-100)', 'var(--orange-700)'], success: ['var(--success-100)', 'var(--success-700)'], danger: ['var(--danger-100)', 'var(--danger-700)'] };
const KD = ['일', '월', '화', '수', '목', '금', '토'];
export function Calendar({ month, events = [], onSelectDate, onPrev, onNext, style }) {
  const base = month ? new Date(Number(month.slice(0, 4)), Number(month.slice(5, 7)) - 1, 1) : new Date();
  const [view, setView] = React.useState({ y: base.getFullYear(), m: base.getMonth() });
  const first = new Date(view.y, view.m, 1);
  const startPad = first.getDay();
  const days = new Date(view.y, view.m + 1, 0).getDate();
  const today = new Date();
  const fmt = (d) => view.y + '-' + String(view.m + 1).padStart(2, '0') + '-' + String(d).padStart(2, '0');
  const byDate = {};
  for (const e of events) (byDate[e.date] = byDate[e.date] || []).push(e);
  const move = (d) => { setView(({ y, m }) => { const n = new Date(y, m + d, 1); return { y: n.getFullYear(), m: n.getMonth() }; }); if (d < 0 && onPrev) onPrev(); if (d > 0 && onNext) onNext(); };
  const cells = startPad + days;
  const rows = Math.ceil(cells / 7);
  const navBtn = { border: 0, background: 'var(--neutral-100)', color: 'var(--color-fg-secondary)', width: 30, height: 30, borderRadius: 8, cursor: 'pointer', fontSize: 14, fontFamily: 'inherit' };
  return (
    <div style={{ background: 'var(--color-bg-elevated)', border: '1px solid var(--card-border)', borderRadius: 14, overflow: 'hidden', fontFamily: 'var(--font-sans)', boxShadow: 'var(--card-shadow)', ...style }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '14px 18px', borderBottom: '1px solid var(--color-border-default)' }}>
        <span style={{ flex: 1, fontSize: 16, fontWeight: 700, color: 'var(--color-fg-primary)', fontVariantNumeric: 'tabular-nums' }}>{view.y}년 {view.m + 1}월</span>
        <button onClick={() => move(-1)} aria-label="이전 달" style={navBtn}>‹</button>
        <button onClick={() => move(1)} aria-label="다음 달" style={navBtn}>›</button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', borderBottom: '1px solid var(--color-border-default)' }}>
        {KD.map((d, i) => <div key={d} style={{ padding: '8px 0', textAlign: 'center', fontSize: 11, fontWeight: 600, color: i === 0 ? 'var(--danger-600)' : 'var(--color-fg-tertiary)' }}>{d}</div>)}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gridAutoRows: 'minmax(84px, auto)' }}>
        {Array.from({ length: rows * 7 }).map((_, i) => {
          const d = i - startPad + 1;
          const inMonth = d >= 1 && d <= days;
          const dateStr = inMonth ? fmt(d) : null;
          const isToday = inMonth && today.getFullYear() === view.y && today.getMonth() === view.m && today.getDate() === d;
          const evs = (dateStr && byDate[dateStr]) || [];
          return (
            <div key={i} onClick={inMonth && onSelectDate ? () => onSelectDate(dateStr) : undefined} style={{
              borderRight: (i % 7 === 6) ? 'none' : '1px solid var(--neutral-100)',
              borderBottom: i >= (rows - 1) * 7 ? 'none' : '1px solid var(--neutral-100)',
              padding: 6, minWidth: 0, background: inMonth ? 'var(--color-bg-elevated)' : 'var(--neutral-50)',
              cursor: inMonth && onSelectDate ? 'pointer' : 'default', display: 'flex', flexDirection: 'column', gap: 4,
            }}>
              {inMonth && <span style={{
                fontSize: 12, fontWeight: isToday ? 700 : 500, fontVariantNumeric: 'tabular-nums',
                color: isToday ? 'var(--color-fg-on-brand)' : i % 7 === 0 ? 'var(--danger-600)' : 'var(--color-fg-secondary)',
                background: isToday ? 'var(--brand-600)' : 'transparent',
                width: 22, height: 22, borderRadius: 999, display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              }}>{d}</span>}
              {evs.slice(0, 3).map((e, j) => {
                const [bg, fg] = CAL_TONES[e.tone || 'brand'] || CAL_TONES.brand;
                return <span key={j} title={e.label} style={{ background: bg, color: fg, fontSize: 11, fontWeight: 600, padding: '2px 6px', borderRadius: 5, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{e.label}</span>;
              })}
              {evs.length > 3 && <span style={{ fontSize: 10, color: 'var(--color-fg-tertiary)' }}>+{evs.length - 3}건</span>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
