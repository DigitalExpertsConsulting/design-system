'use client';
/* global React */
export function WelcomeMat({ open = true, title = '시작하기', subtitle, steps = [], onClose, onStep, style }) {
  React.useEffect(() => {
    if (!open) return;
    const key = (e) => { if (e.key === 'Escape' && onClose) onClose(); };
    document.addEventListener('keydown', key);
    return () => document.removeEventListener('keydown', key);
  }, [open, onClose]);
  if (!open) return null;
  const done = steps.filter((s) => s.done).length;
  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, background: 'var(--color-backdrop)', zIndex: 'var(--z-overlay)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24, fontFamily: 'var(--font-sans)' }}>
      <div onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label={title} style={{
        width: 760, maxWidth: '100%', maxHeight: '86vh', background: 'var(--color-bg-elevated)', borderRadius: 20,
        boxShadow: 'var(--shadow-lg)', display: 'flex', overflow: 'hidden', ...style,
      }}>
        <div style={{ width: '38%', flexShrink: 0, background: 'var(--gradient-cta)', color: 'var(--color-fg-on-brand)', padding: 32, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ fontSize: 22, fontWeight: 800, lineHeight: 1.3, wordBreak: 'keep-all' }}>{title}</div>
          {subtitle && <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: 'rgba(255,255,255,0.85)', wordBreak: 'keep-all' }}>{subtitle}</p>}
          <div style={{ marginTop: 'auto' }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.85)', marginBottom: 8 }}>{done} / {steps.length} 완료</div>
            <div style={{ height: 8, borderRadius: 999, background: 'rgba(255,255,255,0.25)', overflow: 'hidden' }}>
              <div style={{ width: (steps.length ? (done / steps.length) * 100 : 0) + '%', height: '100%', borderRadius: 999, background: 'var(--color-fg-on-brand)', transition: 'width 320ms var(--ease-standard)' }}></div>
            </div>
          </div>
        </div>
        <div style={{ flex: 1, minWidth: 0, padding: '20px 24px', overflowY: 'auto', position: 'relative' }}>
          {onClose && <button onClick={onClose} aria-label="닫기" style={{ position: 'absolute', top: 14, right: 14, border: 0, background: 'var(--neutral-100)', color: 'var(--color-fg-secondary)', width: 30, height: 30, borderRadius: 999, fontSize: 15, cursor: 'pointer', fontFamily: 'inherit' }}>✕</button>}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 24 }}>
            {steps.map((s, i) => (
              <button key={i} onClick={() => onStep && onStep(i)} style={{
                display: 'flex', gap: 12, alignItems: 'flex-start', textAlign: 'left', fontFamily: 'inherit',
                border: '1px solid var(--color-border-default)', borderRadius: 12, padding: '13px 14px',
                background: s.done ? 'var(--neutral-50)' : 'var(--color-bg-elevated)', cursor: 'pointer',
              }}>
                <span aria-hidden="true" style={{
                  width: 24, height: 24, borderRadius: 999, flexShrink: 0, boxSizing: 'border-box', marginTop: 1,
                  border: s.done ? '1px solid var(--success-600)' : '1px solid var(--color-border-strong)',
                  background: s.done ? 'var(--success-600)' : 'var(--color-bg-elevated)',
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 12, fontWeight: 700, color: s.done ? 'var(--color-fg-on-brand)' : 'var(--color-fg-tertiary)',
                }}>{s.done ? <svg width="12" height="12" viewBox="0 0 12 12"><path d="M2 6.5L4.8 9.2 10 3.5" fill="none" stroke="var(--color-fg-on-brand)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path></svg> : i + 1}</span>
                <span style={{ minWidth: 0 }}>
                  <span style={{ display: 'block', fontSize: 14, fontWeight: 700, color: 'var(--color-fg-primary)', textDecoration: s.done ? 'line-through' : 'none', opacity: s.done ? 0.6 : 1 }}>{s.title}</span>
                  {s.description && <span style={{ display: 'block', fontSize: 12, lineHeight: 1.55, color: 'var(--color-fg-tertiary)', marginTop: 2, wordBreak: 'keep-all' }}>{s.description}</span>}
                </span>
                <span aria-hidden="true" style={{ marginLeft: 'auto', color: 'var(--color-fg-tertiary)', fontSize: 12, alignSelf: 'center' }}>›</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
