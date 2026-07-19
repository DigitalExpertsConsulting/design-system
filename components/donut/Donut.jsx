'use client';
/* global React */
const DONUT_SEQ = ['var(--chart-1)', 'var(--chart-2)', 'var(--chart-3)', 'var(--chart-4)', 'var(--chart-5)', 'var(--chart-6)'];
export function Donut({ data = [], size = 160, thickness = 22, centerLabel, centerValue, showLegend = true, style }) {
  const total = data.reduce((s, d) => s + d.value, 0) || 1;
  const r = (size - thickness) / 2;
  const C = 2 * Math.PI * r;
  let acc = 0;
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 20, fontFamily: 'var(--font-sans)', ...style }}>
      <div style={{ position: 'relative', width: size, height: size, flexShrink: 0 }}>
        <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }} aria-hidden="true">
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--neutral-100)" strokeWidth={thickness}></circle>
          {data.map((d, i) => {
            const frac = d.value / total;
            const el = <circle key={i} cx={size / 2} cy={size / 2} r={r} fill="none"
              stroke={d.color || DONUT_SEQ[i % DONUT_SEQ.length]} strokeWidth={thickness}
              strokeDasharray={(frac * C - 2) + ' ' + (C - frac * C + 2)} strokeDashoffset={-acc * C}></circle>;
            acc += frac;
            return el;
          })}
        </svg>
        {(centerLabel || centerValue) && <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 2 }}>
          {centerValue && <span style={{ fontSize: Math.round(size * 0.16), fontWeight: 700, color: 'var(--color-fg-primary)', fontVariantNumeric: 'tabular-nums' }}>{centerValue}</span>}
          {centerLabel && <span style={{ fontSize: 12, color: 'var(--color-fg-tertiary)' }}>{centerLabel}</span>}
        </div>}
      </div>
      {showLegend && <div style={{ display: 'flex', flexDirection: 'column', gap: 8, minWidth: 0 }}>
        {data.map((d, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
            <span style={{ width: 8, height: 8, borderRadius: 3, background: d.color || DONUT_SEQ[i % DONUT_SEQ.length], flexShrink: 0 }}></span>
            <span style={{ fontWeight: 600, color: 'var(--color-fg-primary)', whiteSpace: 'nowrap' }}>{d.label}</span>
            <span style={{ color: 'var(--color-fg-tertiary)', fontVariantNumeric: 'tabular-nums', marginLeft: 'auto' }}>{Math.round((d.value / total) * 100)}%</span>
          </div>
        ))}
      </div>}
    </div>
  );
}
