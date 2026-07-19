'use client';
/* global React */
const ORG_TONES = { brand: ['var(--brand-600)', 'var(--color-fg-on-brand)'], light: ['var(--brand-50)', 'var(--brand-700)'], neutral: ['var(--color-bg-elevated)', 'var(--color-fg-primary)'] };
function OrgNode({ node, isRoot }) {
  const kids = node.children || [];
  const [bg, fg] = ORG_TONES[node.tone || (isRoot ? 'brand' : 'neutral')] || ORG_TONES.neutral;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div style={{
        background: bg, color: fg, border: '1px solid ' + (bg === 'var(--color-bg-elevated)' ? 'var(--color-border-default)' : 'transparent'),
        borderRadius: 12, padding: '10px 16px', textAlign: 'center', minWidth: 96,
        boxShadow: 'var(--shadow-sm)',
      }}>
        <div style={{ fontSize: 13, fontWeight: 700, whiteSpace: 'nowrap' }}>{node.name}</div>
        {node.title && <div style={{ fontSize: 11, opacity: bg === 'var(--color-bg-elevated)' ? 0.6 : 0.85, marginTop: 2, whiteSpace: 'nowrap' }}>{node.title}</div>}
      </div>
      {kids.length > 0 && (
        <React.Fragment>
          <div style={{ width: 1, height: 14, background: 'var(--neutral-300)' }}></div>
          <div style={{ display: 'flex' }}>
            {kids.map((c, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '0 8px', position: 'relative' }}>
                <div style={{
                  position: 'absolute', top: 0, height: 1, background: 'var(--neutral-300)',
                  left: i === 0 ? '50%' : 0, right: i === kids.length - 1 ? '50%' : 0,
                  display: kids.length === 1 ? 'none' : 'block',
                }}></div>
                <div style={{ width: 1, height: 14, background: 'var(--neutral-300)' }}></div>
                <OrgNode node={c} />
              </div>
            ))}
          </div>
        </React.Fragment>
      )}
    </div>
  );
}
export function OrgChart({ root, style }) {
  if (!root) return null;
  return <div style={{ display: 'inline-flex', fontFamily: 'var(--font-sans)', overflowX: 'auto', maxWidth: '100%', ...style }}><OrgNode node={root} isRoot /></div>;
}
