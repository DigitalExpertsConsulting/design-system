'use client';
/* global React */
const IB_CACHE = {};
function ibFetch(name, size, variant) {
  const key = name + '_' + size + '_' + variant;
  if (!IB_CACHE[key]) {
    IB_CACHE[key] = fetch(((typeof window !== 'undefined' && window.DEX_FLUENT_BASE) || 'https://unpkg.com/@fluentui/svg-icons/icons/') + key + '.svg')
      .then((r) => { if (!r.ok) throw new Error(key); return r.text(); })
      .then((t) => t.replace(/fill="#[0-9a-fA-F]{3,6}"/g, 'fill="currentColor"'));
  }
  return IB_CACHE[key];
}
export function IconButton({ icon = 'more_horizontal', label, variant = 'ghost', size = 'md', disabled, onClick, style }) {
  const dim = size === 'sm' ? 30 : size === 'lg' ? 44 : 36;
  const iconSize = size === 'sm' ? 16 : size === 'lg' ? 24 : 20;
  const variants = {
    ghost:     { background: 'transparent', color: 'var(--color-fg-secondary)', border: '1px solid transparent' },
    secondary: { background: 'var(--color-bg-elevated)', color: 'var(--color-fg-secondary)', border: '1px solid var(--color-border-strong)' },
    primary:   { background: 'var(--color-bg-brand)', color: 'var(--color-fg-on-brand)', border: '1px solid transparent' },
    tinted:    { background: 'var(--brand-50)', color: 'var(--brand-700)', border: '1px solid transparent' },
  };
  const ref = React.useRef(null);
  React.useEffect(() => {
    let alive = true;
    ibFetch(icon.replace(/-/g, '_'), iconSize <= 16 ? 16 : iconSize <= 20 ? 20 : 24, 'regular')
      .then((svg) => {
        if (!alive || !ref.current) return;
        ref.current.innerHTML = svg;
        const el = ref.current.firstChild;
        if (el) {
          el.setAttribute('width', iconSize); el.setAttribute('height', iconSize);
          el.querySelectorAll('[fill]').forEach((p) => { if (p.getAttribute('fill') !== 'none') p.setAttribute('fill', 'currentColor'); });
          el.querySelectorAll('path:not([fill])').forEach((p) => p.setAttribute('fill', 'currentColor'));
        }
      })
      .catch(() => {});
    return () => { alive = false; };
  }, [icon, iconSize]);
  return (
    <button onClick={disabled ? undefined : onClick} disabled={disabled} aria-label={label || icon} title={label} style={{
      width: dim, height: dim, borderRadius: 10, cursor: disabled ? 'not-allowed' : 'pointer',
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
      opacity: disabled ? 0.45 : 1, fontFamily: 'var(--font-sans)',
      ...(variants[variant] || variants.ghost), ...style,
    }}><span ref={ref} aria-hidden="true" style={{ display: 'inline-flex', width: iconSize, height: iconSize }}></span></button>
  );
}
