'use client';
/* global React */
export function Combobox({ label, placeholder = '검색 또는 선택…', options = [], value, defaultValue, onChange, multi = false, defaultOpen = false, noResults = '검색 결과가 없습니다', style }) {
  const [query, setQuery] = React.useState('');
  const [open, setOpen] = React.useState(defaultOpen);
  const [internal, setInternal] = React.useState(defaultValue !== undefined ? defaultValue : (multi ? [] : undefined));
  const ref = React.useRef(null);
  React.useEffect(() => {
    const close = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);
  const current = value !== undefined ? value : internal;
  const selArr = multi ? (current || []) : [];
  const opts = options.map((o) => (typeof o === 'string' ? { value: o, label: o } : o));
  const filtered = opts.filter((o) => o.label.toLowerCase().includes(query.toLowerCase()));
  const commit = (v) => { if (value === undefined) setInternal(v); if (onChange) onChange(v); };
  const pick = (v) => {
    if (multi) {
      commit(selArr.includes(v) ? selArr.filter((x) => x !== v) : [...selArr, v]);
      setQuery('');
    } else { commit(v); setQuery(''); setOpen(false); }
  };
  const labelOf = (v) => (opts.find((o) => o.value === v) || { label: v }).label;
  const shown = !multi && current ? labelOf(current) : '';
  return (
    <div ref={ref} style={{ display: 'flex', flexDirection: 'column', gap: 6, position: 'relative', fontFamily: 'var(--font-sans)', ...style }}>
      {label && <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-fg-primary)' }}>{label}</label>}
      <div onClick={() => setOpen(true)} style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 6, padding: multi && selArr.length ? '6px 12px' : '0 12px', minHeight: 40, background: 'var(--color-bg-elevated)', borderRadius: 10, boxSizing: 'border-box', border: '1px solid ' + (open ? 'var(--brand-500)' : 'var(--color-border-strong)'), outline: open ? '3px solid var(--brand-100)' : 'none', cursor: 'text' }}>
        {multi && selArr.map((v) => (
          <span key={v} style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: 'var(--brand-100)', color: 'var(--brand-700)', padding: '3px 8px', borderRadius: 7, fontSize: 12, fontWeight: 600, whiteSpace: 'nowrap' }}>
            {labelOf(v)}
            <button onClick={(e) => { e.stopPropagation(); pick(v); }} aria-label={labelOf(v) + ' 제거'} style={{ border: 0, background: 'transparent', color: 'inherit', cursor: 'pointer', padding: 0, fontSize: 10, lineHeight: 1, fontFamily: 'inherit', opacity: 0.7 }}>✕</button>
          </span>
        ))}
        <input value={open ? query : shown} placeholder={multi && selArr.length ? '' : placeholder} aria-expanded={open}
          onFocus={() => setOpen(true)} onChange={(e) => { setQuery(e.target.value); setOpen(true); }}
          style={{ border: 0, outline: 'none', flex: 1, minWidth: 60, fontSize: 14, fontFamily: 'inherit', color: 'var(--color-fg-primary)', background: 'transparent', padding: multi && selArr.length ? '4px 0' : '10px 0' }} />
        <span aria-hidden="true" style={{ fontSize: 10, color: 'var(--color-fg-tertiary)', transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 150ms var(--ease-standard)', marginLeft: 'auto' }}>▼</span>
      </div>
      {open && <div role="listbox" aria-multiselectable={multi || undefined} style={{ position: 'absolute', top: '100%', left: 0, right: 0, marginTop: 6, zIndex: 'var(--z-dropdown)', maxHeight: 220, overflowY: 'auto', background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border-default)', borderRadius: 12, boxShadow: 'var(--shadow-md)', padding: 6 }}>
        {filtered.length === 0 && <div style={{ padding: '12px 10px', fontSize: 13, color: 'var(--color-fg-tertiary)', textAlign: 'center' }}>{noResults}</div>}
        {filtered.map((o) => {
          const isSel = multi ? selArr.includes(o.value) : o.value === current;
          return (
            <button key={o.value} role="option" aria-selected={isSel} onClick={() => pick(o.value)} style={{
              display: 'flex', alignItems: 'center', gap: 8, width: '100%', padding: '9px 10px', border: 0, borderRadius: 8,
              background: isSel && !multi ? 'var(--brand-50)' : 'transparent', textAlign: 'left', cursor: 'pointer',
              fontFamily: 'inherit', fontSize: 14, fontWeight: isSel ? 600 : 500,
              color: isSel ? 'var(--brand-700)' : 'var(--color-fg-primary)',
            }}>
              {multi && <span aria-hidden="true" style={{ width: 16, height: 16, borderRadius: 5, flexShrink: 0, boxSizing: 'border-box', border: isSel ? '1px solid var(--brand-600)' : '1px solid var(--color-border-strong)', background: isSel ? 'var(--brand-600)' : 'var(--color-bg-elevated)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                {isSel && <svg width="10" height="10" viewBox="0 0 12 12"><path d="M2 6.5L4.8 9.2 10 3.5" fill="none" stroke="var(--color-fg-on-brand)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path></svg>}
              </span>}
              <span style={{ flex: 1 }}>{o.label}</span>
              {!multi && isSel && <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 6.5L4.8 9.2 10 3.5" fill="none" stroke="var(--brand-600)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path></svg>}
            </button>
          );
        })}
      </div>}
    </div>
  );
}
