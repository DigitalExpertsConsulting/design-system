'use client';
/* global React */
const GANTT_TONES = { brand: 'var(--chart-1)', purple: 'var(--purple-600)', teal: 'var(--teal-600)', orange: 'var(--orange-600)', pink: 'var(--pink-600)', success: 'var(--success-600)', danger: 'var(--danger-600)' };
const D = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d).getTime(); };
const DAY = 86400000;
export function Gantt({ tasks = [], start, end, today, labelWidth = 160, rowHeight = 36, style }) {
  if (!tasks.length) return null;
  const min = start ? D(start) : Math.min(...tasks.map((t) => D(t.start)));
  const max = end ? D(end) : Math.max(...tasks.map((t) => D(t.end)));
  const span = Math.max(max - min, DAY);
  const pct = (t) => ((t - min) / span) * 100;
  const months = [];
  for (let t = new Date(min); t.getTime() <= max; t.setMonth(t.getMonth() + 1, 1)) {
    const ts = t.getTime();
    if (ts >= min) months.push({ x: pct(ts), label: (t.getMonth() + 1) + '월' });
    if (months.length > 24) break;
  }
  return (
    <div style={{ fontFamily: 'var(--font-sans)', fontSize: 13, ...style }}>
      <div style={{ display: 'flex', height: 28 }}>
        <div style={{ width: labelWidth, flexShrink: 0 }}></div>
        <div style={{ flex: 1, position: 'relative', borderBottom: '1px solid var(--color-border-default)' }}>
          {months.map((m, i) => <span key={i} style={{ position: 'absolute', left: m.x + '%', bottom: 4, fontSize: 11, color: 'var(--color-fg-tertiary)', fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap', transform: m.x > 92 ? 'translateX(-100%)' : 'none' }}>{m.label}</span>)}
        </div>
      </div>
      <div style={{ position: 'relative' }}>
        {tasks.map((t, i) => {
          const x = pct(D(t.start)), w = Math.max(((D(t.end) - D(t.start)) / span) * 100, 1);
          const color = GANTT_TONES[t.tone || 'brand'] || GANTT_TONES.brand;
          return (
            <div key={i} style={{ display: 'flex', alignItems: 'center', height: rowHeight, borderBottom: i === tasks.length - 1 ? 'none' : '1px solid var(--neutral-100)' }}>
              <div style={{ width: labelWidth, flexShrink: 0, paddingRight: 12, boxSizing: 'border-box', fontWeight: 600, color: 'var(--color-fg-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{t.label}</div>
              <div style={{ flex: 1, position: 'relative', height: '100%' }}>
                {months.map((m, j) => <span key={j} style={{ position: 'absolute', left: m.x + '%', top: 0, bottom: 0, width: 1, background: 'var(--neutral-100)' }}></span>)}
                <div title={t.label + ' · ' + t.start + ' ~ ' + t.end} style={{ position: 'absolute', left: x + '%', width: w + '%', top: '50%', transform: 'translateY(-50%)', height: 14, borderRadius: 999, background: color, opacity: 0.35 }}></div>
                {t.progress !== undefined && <div style={{ position: 'absolute', left: x + '%', width: (w * Math.min(Math.max(t.progress, 0), 100) / 100) + '%', top: '50%', transform: 'translateY(-50%)', height: 14, borderRadius: 999, background: color }}></div>}
                {t.progress === undefined && <div style={{ position: 'absolute', left: x + '%', width: w + '%', top: '50%', transform: 'translateY(-50%)', height: 14, borderRadius: 999, background: color }}></div>}
              </div>
            </div>
          );
        })}
        {today && <div style={{ position: 'absolute', top: 0, bottom: 0, left: 'calc(' + labelWidth + 'px + (100% - ' + labelWidth + 'px) * ' + ((D(today) - min) / span) + ')', width: 0, borderLeft: '2px dashed var(--danger-600)' }}><span style={{ position: 'absolute', top: -2, left: 4, fontSize: 10, fontWeight: 700, color: 'var(--danger-600)', whiteSpace: 'nowrap' }}>오늘</span></div>}
      </div>
    </div>
  );
}
