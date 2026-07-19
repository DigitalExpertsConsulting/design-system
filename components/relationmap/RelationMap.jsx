'use client';
/* global React */
const RM_TONES = {
  brand:  ['var(--brand-600)', 'var(--color-fg-on-brand)', 'var(--brand-600)'],
  light:  ['var(--brand-50)', 'var(--brand-700)', 'var(--brand-200)'],
  neutral:['var(--color-bg-elevated)', 'var(--color-fg-primary)', 'var(--color-border-strong)'],
  purple: ['var(--purple-100)', 'var(--purple-700)', 'var(--purple-600)'],
  teal:   ['var(--teal-100)', 'var(--teal-700)', 'var(--teal-600)'],
  orange: ['var(--orange-100)', 'var(--orange-700)', 'var(--orange-600)'],
};
export function RelationMap({ nodes = [], links = [], center, layout = 'flow', width = 640, height = 360, style }) {
  if (!nodes.length) return null;
  const centerId = center || nodes[0].id;
  const rootNode = nodes.find((n) => n.id === centerId) || nodes[0];
  const pos = {};
  if (layout === 'radial') {
    const others = nodes.filter((n) => n.id !== rootNode.id);
    const cx = width / 2, cy = height / 2;
    const rx = width / 2 - 90, ry = height / 2 - 46;
    pos[rootNode.id] = { x: cx, y: cy };
    others.forEach((n, i) => {
      const a = (i / others.length) * 2 * Math.PI - Math.PI / 2;
      pos[n.id] = { x: cx + Math.cos(a) * rx, y: cy + Math.sin(a) * ry };
    });
  } else {
    // flow: 좌→우 마인드맵. BFS depth from root over undirected links.
    const depth = { [rootNode.id]: 0 };
    let frontier = [rootNode.id];
    while (frontier.length) {
      const next = [];
      for (const id of frontier) {
        for (const l of links) {
          const nb = l.from === id ? l.to : l.to === id ? l.from : null;
          if (nb && depth[nb] === undefined) { depth[nb] = depth[id] + 1; next.push(nb); }
        }
      }
      frontier = next;
    }
    nodes.forEach((n) => { if (depth[n.id] === undefined) depth[n.id] = 1; });
    const maxDepth = Math.max(...nodes.map((n) => depth[n.id]), 1);
    const cols = {};
    nodes.forEach((n) => { (cols[depth[n.id]] = cols[depth[n.id]] || []).push(n); });
    const xFor = (d) => 90 + (maxDepth ? (d / maxDepth) * (width - 190) : 0);
    Object.entries(cols).forEach(([d, list]) => {
      list.forEach((n, i) => {
        pos[n.id] = { x: xFor(Number(d)), y: ((i + 1) / (list.length + 1)) * height };
      });
    });
  }
  return (
    <div style={{ position: 'relative', width, height, maxWidth: '100%', fontFamily: 'var(--font-sans)', ...style }}>
      <svg width="100%" height="100%" viewBox={'0 0 ' + width + ' ' + height} style={{ position: 'absolute', inset: 0 }} aria-hidden="true">
        {links.map((l, i) => {
          const a = pos[l.from], b = pos[l.to];
          if (!a || !b) return null;
          const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
          const d = layout === 'flow'
            ? 'M ' + a.x + ' ' + a.y + ' C ' + mx + ' ' + a.y + ', ' + mx + ' ' + b.y + ', ' + b.x + ' ' + b.y
            : 'M ' + a.x + ' ' + a.y + ' L ' + b.x + ' ' + b.y;
          return (
            <g key={i}>
              <path d={d} fill="none" stroke="var(--neutral-300)" strokeWidth={l.strong ? 2 : 1.25} strokeDasharray={l.dashed ? '4 4' : 'none'}></path>
              {l.label && <g>
                <rect x={mx - String(l.label).length * 5.2 - 6} y={my - 10} width={String(l.label).length * 10.4 + 12} height={20} rx={10} fill="var(--color-bg-canvas)" stroke="var(--color-border-default)"></rect>
                <text x={mx} y={my + 4} textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--color-fg-tertiary)" fontFamily="var(--font-sans)">{l.label}</text>
              </g>}
            </g>
          );
        })}
      </svg>
      {nodes.map((n) => {
        const p = pos[n.id];
        const isCenter = n.id === rootNode.id;
        const [bg, fg, border] = RM_TONES[n.tone || (isCenter ? 'brand' : 'neutral')] || RM_TONES.neutral;
        return (
          <div key={n.id} title={n.label} style={{
            position: 'absolute', left: p.x, top: p.y, transform: 'translate(-50%, -50%)',
            background: bg, color: fg, border: '1px solid ' + border, borderRadius: 12,
            padding: isCenter ? '12px 18px' : '8px 14px', textAlign: 'center',
            boxShadow: isCenter ? 'var(--shadow-md)' : 'var(--shadow-xs)', maxWidth: 170,
          }}>
            <div style={{ fontSize: isCenter ? 14 : 13, fontWeight: 700, whiteSpace: 'nowrap' }}>{n.label}</div>
            {n.sublabel && <div style={{ fontSize: 11, opacity: 0.75, marginTop: 1, whiteSpace: 'nowrap' }}>{n.sublabel}</div>}
          </div>
        );
      })}
    </div>
  );
}
