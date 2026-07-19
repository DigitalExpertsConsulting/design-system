'use client';
/* global React */
const KDAYS = ['일', '월', '화', '수', '목', '금', '토'];
export function DatePicker({ value, defaultValue, onChange, style }) {
  const parse = (s) => { if (!s) return null; const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const fmt = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const [internal, setInternal] = React.useState(defaultValue);
  const selected = parse(value !== undefined ? value : internal);
  const today = new Date();
  const [view, setView] = React.useState(() => { const b = selected || today; return { y: b.getFullYear(), m: b.getMonth() }; });
  const first = new Date(view.y, view.m, 1);
  const startPad = first.getDay();
  const daysInMonth = new Date(view.y, view.m + 1, 0).getDate();
  const move = (d) => setView(({ y, m }) => { const n = new Date(y, m + d, 1); return { y: n.getFullYear(), m: n.getMonth() }; });
  const pick = (day) => { const s = fmt(new Date(view.y, view.m, day)); if (value === undefined) setInternal(s); if (onChange) onChange(s); };
  const same = (a, y, m, d) => a && a.getFullYear() === y && a.getMonth() === m && a.getDate() === d;
  const navBtn = { border: 0, background: 'var(--neutral-100)', color: 'var(--color-fg-secondary)', width: 28, height: 28, borderRadius: 8, cursor: 'pointer', fontSize: 13, fontFamily: 'inherit' };
  return (
    <div style={{ width: 280, background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border-default)', borderRadius: 14, boxShadow: 'var(--shadow-sm)', padding: 16, fontFamily: 'var(--font-sans)', boxSizing: 'border-box', ...style }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <span style={{ flex: 1, fontSize: 15, fontWeight: 700, color: 'var(--color-fg-primary)', fontVariantNumeric: 'tabular-nums' }}>{view.y}년 {view.m + 1}월</span>
        <button onClick={() => move(-1)} aria-label="이전 달" style={navBtn}>‹</button>
        <button onClick={() => move(1)} aria-label="다음 달" style={navBtn}>›</button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 2, textAlign: 'center' }}>
        {KDAYS.map((d, i) => <div key={d} style={{ fontSize: 11, fontWeight: 600, color: i === 0 ? 'var(--danger-600)' : 'var(--color-fg-tertiary)', padding: '4px 0' }}>{d}</div>)}
        {Array.from({ length: startPad }).map((_, i) => <div key={'p' + i}></div>)}
        {Array.from({ length: daysInMonth }).map((_, i) => {
          const day = i + 1;
          const isSel = same(selected, view.y, view.m, day);
          const isToday = same(today, view.y, view.m, day);
          return (
            <button key={day} onClick={() => pick(day)} aria-pressed={isSel} style={{
              border: isToday && !isSel ? '1px solid var(--brand-300)' : '1px solid transparent',
              background: isSel ? 'var(--brand-600)' : 'transparent',
              color: isSel ? 'var(--color-fg-on-brand)' : (i + startPad) % 7 === 0 ? 'var(--danger-600)' : 'var(--color-fg-primary)',
              fontWeight: isSel || isToday ? 700 : 400, fontSize: 13, fontFamily: 'inherit',
              height: 32, borderRadius: 8, cursor: 'pointer', fontVariantNumeric: 'tabular-nums',
            }}>{day}</button>
          );
        })}
      </div>
    </div>
  );
}
