'use client';
/* global React */
export function FileViewer({ open = true, name = '문서.pdf', meta, page = 1, totalPages = 1, onPage, onDownload, onClose, children, style }) {
  React.useEffect(() => {
    if (!open) return;
    const key = (e) => { if (e.key === 'Escape' && onClose) onClose(); };
    document.addEventListener('keydown', key);
    return () => document.removeEventListener('keydown', key);
  }, [open, onClose]);
  if (!open) return null;
  const tb = { border: '1px solid var(--color-border-strong)', background: 'var(--color-bg-elevated)', color: 'var(--color-fg-secondary)', width: 30, height: 30, borderRadius: 8, cursor: 'pointer', fontSize: 13, fontFamily: 'inherit' };
  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, background: 'var(--color-backdrop)', zIndex: 'var(--z-overlay)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24, fontFamily: 'var(--font-sans)' }}>
      <div onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label={name} style={{ width: 860, maxWidth: '100%', height: '86vh', background: 'var(--color-bg-elevated)', borderRadius: 16, boxShadow: 'var(--shadow-lg)', display: 'flex', flexDirection: 'column', overflow: 'hidden', ...style }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 18px', borderBottom: '1px solid var(--color-border-default)', flexShrink: 0 }}>
          <span style={{ width: 30, height: 30, borderRadius: 8, background: 'var(--danger-100)', color: 'var(--file-pdf)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700, fontFamily: 'var(--font-mono)', flexShrink: 0 }}>{(name.split('.').pop() || '').slice(0, 4).toUpperCase()}</span>
          <span style={{ minWidth: 0, flex: 1 }}>
            <span style={{ display: 'block', fontSize: 14, fontWeight: 700, color: 'var(--color-fg-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{name}</span>
            {meta && <span style={{ display: 'block', fontSize: 12, color: 'var(--color-fg-tertiary)' }}>{meta}</span>}
          </span>
          {onDownload && <button onClick={onDownload} style={{ background: 'var(--brand-50)', color: 'var(--brand-700)', border: 0, padding: '8px 14px', borderRadius: 9, fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit', whiteSpace: 'nowrap' }}>다운로드</button>}
          {onClose && <button onClick={onClose} aria-label="닫기" style={{ border: 0, background: 'var(--neutral-100)', color: 'var(--color-fg-secondary)', width: 30, height: 30, borderRadius: 999, fontSize: 14, cursor: 'pointer', fontFamily: 'inherit', flexShrink: 0 }}>✕</button>}
        </div>
        <div style={{ flex: 1, minHeight: 0, background: 'var(--neutral-100)', overflow: 'auto', display: 'flex', alignItems: 'flex-start', justifyContent: 'center', padding: 24 }}>
          {children || <div style={{ width: 560, maxWidth: '100%', aspectRatio: '1 / 1.414', background: 'repeating-linear-gradient(45deg, var(--neutral-50) 0 10px, var(--color-bg-elevated) 10px 20px)', border: '1px solid var(--color-border-default)', borderRadius: 4, boxShadow: 'var(--shadow-sm)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--color-fg-tertiary)' }}>document preview</div>}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, padding: '10px 18px', borderTop: '1px solid var(--color-border-default)', flexShrink: 0 }}>
          <button onClick={() => onPage && page > 1 && onPage(page - 1)} aria-label="이전 페이지" style={tb}>‹</button>
          <span style={{ fontSize: 13, color: 'var(--color-fg-secondary)', fontVariantNumeric: 'tabular-nums' }}>{page} / {totalPages}</span>
          <button onClick={() => onPage && page < totalPages && onPage(page + 1)} aria-label="다음 페이지" style={tb}>›</button>
          <span style={{ width: 1, height: 18, background: 'var(--color-border-default)', margin: '0 6px' }}></span>
          <button aria-label="축소" style={tb}>−</button>
          <span style={{ fontSize: 13, color: 'var(--color-fg-secondary)', fontVariantNumeric: 'tabular-nums' }}>100%</span>
          <button aria-label="확대" style={tb}>+</button>
        </div>
      </div>
    </div>
  );
}
