'use client';
/* global React */
const FLUENT_CACHE = {};
function fluentFetch(name, size, variant) {
  const key = name + '_' + size + '_' + variant;
  if (!FLUENT_CACHE[key]) {
    FLUENT_CACHE[key] = fetch(((typeof window !== 'undefined' && window.DEX_FLUENT_BASE) || 'https://unpkg.com/@fluentui/svg-icons/icons/') + key + '.svg')
      .then((r) => { if (!r.ok) throw new Error(key); return r.text(); })
      .then((t) => t.replace(/fill="#[0-9a-fA-F]{3,6}"/g, 'fill="currentColor"'));
  }
  return FLUENT_CACHE[key];
}
export function Icon({ name = 'circle', size = 20, variant = 'regular', color = 'currentColor', style }) {
  const ref = React.useRef(null);
  const assetSize = size <= 16 ? 16 : size <= 20 ? 20 : size <= 24 ? 24 : 32;
  React.useEffect(() => {
    let alive = true;
    fluentFetch(name.replace(/-/g, '_'), assetSize, variant)
      .then((svg) => {
        if (!alive || !ref.current) return;
        ref.current.innerHTML = svg;
        const el = ref.current.firstChild;
        if (el) {
          el.setAttribute('width', size); el.setAttribute('height', size);
          el.querySelectorAll('[fill]').forEach((p) => { if (p.getAttribute('fill') !== 'none') p.setAttribute('fill', 'currentColor'); });
          el.querySelectorAll('path:not([fill])').forEach((p) => p.setAttribute('fill', 'currentColor'));
        }
      })
      .catch(() => {});
    return () => { alive = false; };
  }, [name, size, variant, assetSize]);
  return <span ref={ref} aria-hidden="true" style={{ display: 'inline-flex', width: size, height: size, flexShrink: 0, color, ...style }}></span>;
}
