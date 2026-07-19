'use client';
/* global React */
function TreeNode({ node, depth, expanded, toggle, selected, onSelect }) {
  const hasKids = node.children && node.children.length > 0;
  const isOpen = expanded.includes(node.id);
  const isSel = selected === node.id;
  return (
    <div>
      <div onClick={() => { if (hasKids) toggle(node.id); if (onSelect) onSelect(node.id); }} style={{
        display: 'flex', alignItems: 'center', gap: 6, padding: '6px 8px', paddingLeft: 8 + depth * 18,
        borderRadius: 8, cursor: 'pointer', fontSize: 13,
        background: isSel ? 'var(--brand-50)' : 'transparent',
        color: isSel ? 'var(--brand-700)' : 'var(--color-fg-primary)',
        fontWeight: isSel ? 600 : 500,
      }}>
        <span aria-hidden="true" style={{ width: 12, flexShrink: 0, fontSize: 9, color: 'var(--color-fg-tertiary)', transform: isOpen ? 'rotate(90deg)' : 'none', transition: 'transform 120ms var(--ease-standard)', display: 'inline-flex', justifyContent: 'center' }}>{hasKids ? '▶' : ''}</span>
        <span aria-hidden="true" style={{ width: 16, height: 13, flexShrink: 0, borderRadius: '2px 3px 3px 3px', background: hasKids ? 'var(--brand-200)' : 'var(--neutral-200)', position: 'relative' }}>
          {hasKids && <span style={{ position: 'absolute', top: -3, left: 0, width: 7, height: 3, borderRadius: '2px 2px 0 0', background: 'var(--brand-200)' }}></span>}
        </span>
        <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{node.label}</span>
        {node.count !== undefined && <span style={{ marginLeft: 'auto', fontSize: 11, color: 'var(--color-fg-tertiary)', fontVariantNumeric: 'tabular-nums' }}>{node.count}</span>}
      </div>
      {hasKids && isOpen && node.children.map((c) => (
        <TreeNode key={c.id} node={c} depth={depth + 1} expanded={expanded} toggle={toggle} selected={selected} onSelect={onSelect} />
      ))}
    </div>
  );
}
export function Tree({ items = [], defaultExpanded = [], selected, onSelect, style }) {
  const [expanded, setExpanded] = React.useState(defaultExpanded);
  const [internalSel, setInternalSel] = React.useState(selected);
  const toggle = (id) => setExpanded((cur) => cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]);
  const sel = selected !== undefined ? selected : internalSel;
  const pick = (id) => { if (selected === undefined) setInternalSel(id); if (onSelect) onSelect(id); };
  return (
    <div role="tree" style={{ fontFamily: 'var(--font-sans)', ...style }}>
      {items.map((n) => <TreeNode key={n.id} node={n} depth={0} expanded={expanded} toggle={toggle} selected={sel} onSelect={pick} />)}
    </div>
  );
}
