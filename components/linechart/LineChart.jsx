'use client';
/* global React */
const LINE_SEQ = ['var(--chart-1)', 'var(--chart-3)', 'var(--chart-4)', 'var(--chart-5)', 'var(--chart-6)', 'var(--chart-7)'];
const lineFmt = (v) => (Math.round(v * 10) / 10).toLocaleString('ko-KR');
export function LineChart({ labels = [], series = [], height = 220, showValues, highlightLast = true, target, targetLabel = '목표', area = false, unit = '', yTicks = 3, formatValue = lineFmt, ariaLabel, style }) {
  const ref = React.useRef(null);
  const [width, setWidth] = React.useState(600);
  const [hover, setHover] = React.useState(-1);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const measure = () => { const w = el.clientWidth; if (w > 0) setWidth(w); };
    measure();
    if (typeof ResizeObserver === 'undefined') return undefined;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const n = labels.length;
  const main = series.filter((s) => !s.muted);
  const all = series.flatMap((s) => s.data).filter((v) => typeof v === 'number');
  const rawMax = Math.max(...all, target || 0, 1);
  const rawMin = Math.min(...all, target === undefined ? Infinity : target, 0);
  const step = Math.pow(10, Math.floor(Math.log10((rawMax - rawMin) / Math.max(yTicks, 1) || 1)));
  const nice = [1, 2, 2.5, 5, 10].map((m) => m * step).find((m) => Math.ceil(rawMax / m) - Math.floor(rawMin / m) <= yTicks + 1) || step * 10;
  const yMax = Math.ceil(rawMax / nice) * nice, yMin = Math.floor(rawMin / nice) * nice;
  const pad = { l: 40, r: 20, t: 20, b: 26 };
  const iw = Math.max(width - pad.l - pad.r, 10), ih = Math.max(height - pad.t - pad.b, 10);
  const x = (i) => pad.l + (n <= 1 ? iw / 2 : (i / (n - 1)) * iw);
  const y = (v) => pad.t + (1 - (v - yMin) / Math.max(yMax - yMin, 1e-9)) * ih;
  const ticks = [];
  for (let v = yMin; v <= yMax + nice / 1000; v += nice) ticks.push(v);
  const labelEvery = Math.max(1, Math.ceil(n / Math.max(Math.floor(iw / 56), 1)));
  const mode = showValues === undefined ? (main.length <= 1 && n <= 20 ? 'all' : 'last') : showValues === true ? 'all' : showValues === false ? 'none' : showValues;
  const colorOf = (s, i) => s.color || (s.muted ? 'var(--chart-neutral)' : LINE_SEQ[main.indexOf(s) % LINE_SEQ.length]);
  const summary = ariaLabel || (series.map((s) => s.name + ' ' + formatValue(s.data[s.data.length - 1]) + unit).join(', ') + (n ? ' (' + labels[0] + '부터 ' + labels[n - 1] + '까지)' : ''));
  const onMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = e.clientX - rect.left;
    setHover(Math.max(0, Math.min(n - 1, Math.round(((px - pad.l) / iw) * (n - 1)))));
  };
  return (
    <div ref={ref} style={{ fontFamily: 'var(--font-sans)', position: 'relative', ...style }}>
      {series.length > 1 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginBottom: 8, fontSize: 12, color: 'var(--color-fg-secondary)' }}>
          {series.map((s, i) => (
            <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <span aria-hidden="true" style={{ width: 14, height: 0, borderTop: '2px ' + (s.muted || s.dashed ? 'dashed ' : 'solid ') + colorOf(s, i) }}></span>{s.name}
            </span>
          ))}
        </div>
      )}
      <svg width={width} height={height} role="img" aria-label={summary} onMouseMove={onMove} onMouseLeave={() => setHover(-1)} style={{ display: 'block', overflow: 'visible' }}>
        {ticks.map((v, i) => (
          <g key={i}>
            <line x1={pad.l} x2={width - pad.r} y1={y(v)} y2={y(v)} stroke="var(--color-border-default)" strokeWidth="1"></line>
            <text x={pad.l - 8} y={y(v) + 4} textAnchor="end" fontSize="11" fill="var(--color-fg-tertiary)" style={{ fontVariantNumeric: 'tabular-nums' }}>{formatValue(v)}</text>
          </g>
        ))}
        {labels.map((l, i) => (i % labelEvery === 0 || i === n - 1) && (n - 1 - i >= labelEvery / 2 || i === n - 1) && (
          <text key={i} x={x(i)} y={height - 6} textAnchor="middle" fontSize="11" fill="var(--color-fg-tertiary)">{l}</text>
        ))}
        {target !== undefined && (
          <g>
            <line x1={pad.l} x2={width - pad.r} y1={y(target)} y2={y(target)} stroke="var(--color-fg-primary)" strokeWidth="1" strokeDasharray="4 3"></line>
            <text x={width - pad.r} y={y(target) - 5} textAnchor="end" fontSize="11" fontWeight="600" fill="var(--color-fg-primary)">{targetLabel} {formatValue(target)}{unit}</text>
          </g>
        )}
        {hover >= 0 && <line x1={x(hover)} x2={x(hover)} y1={pad.t} y2={pad.t + ih} stroke="var(--color-border-strong)" strokeWidth="1"></line>}
        {series.map((s, si) => {
          const c = colorOf(s, si);
          const pts = s.data.map((v, i) => x(i) + ',' + y(v)).join(' ');
          const isMain = !s.muted && main.indexOf(s) === 0;
          const last = s.data.length - 1;
          return (
            <g key={si}>
              {area && isMain && main.length === 1 && <polygon points={x(0) + ',' + y(yMin) + ' ' + pts + ' ' + x(last) + ',' + y(yMin)} fill={c} opacity="0.1"></polygon>}
              <polyline points={pts} fill="none" stroke={c} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" strokeDasharray={s.muted || s.dashed ? '5 4' : undefined}></polyline>
              {!s.muted && s.data.map((v, i) => {
                const hi = highlightLast && isMain && i === last;
                const show = mode === 'all' ? isMain || main.length === 1 : mode === 'last' ? i === last : false;
                return (
                  <g key={i}>
                    {(n <= 24 || hi || i === hover) && <circle cx={x(i)} cy={y(v)} r={hi ? 5 : 3} fill={hi ? 'var(--chart-accent)' : c} stroke="var(--color-bg-elevated)" strokeWidth="2"></circle>}
                    {show && <text x={x(i)} y={y(v) - 9} textAnchor={i === last ? 'end' : i === 0 ? 'start' : 'middle'} fontSize="11" fontWeight={hi ? 700 : 600} fill="var(--color-fg-primary)" style={{ fontVariantNumeric: 'tabular-nums' }}>{formatValue(v)}{hi ? unit : ''}</text>}
                  </g>
                );
              })}
            </g>
          );
        })}
      </svg>
      {hover >= 0 && (
        <div role="presentation" style={{ position: 'absolute', top: 0, left: Math.min(Math.max(x(hover) + 10, 0), Math.max(width - 150, 0)), background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border-default)', borderRadius: 10, boxShadow: 'var(--shadow-md)', padding: '8px 10px', fontSize: 12, pointerEvents: 'none', minWidth: 110, zIndex: 2 }}>
          <div style={{ fontWeight: 700, color: 'var(--color-fg-primary)', marginBottom: 4 }}>{labels[hover]}</div>
          {series.map((s, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', gap: 12, color: 'var(--color-fg-secondary)' }}>
              <span>{s.name}</span><span style={{ fontVariantNumeric: 'tabular-nums', color: 'var(--color-fg-primary)', fontWeight: 600 }}>{formatValue(s.data[hover])}{unit}</span>
            </div>
          ))}
        </div>
      )}
      <table style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap' }}>
        <caption>{summary}</caption>
        <thead><tr><th scope="col">구분</th>{series.map((s, i) => <th key={i} scope="col">{s.name}</th>)}</tr></thead>
        <tbody>{labels.map((l, i) => <tr key={i}><th scope="row">{l}</th>{series.map((s, j) => <td key={j}>{formatValue(s.data[i])}{unit}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}
