'use client';
/* global React */
export function ImageViewer({ open = true, images = [], defaultIndex = 0, index, onChange, onClose, style }) {
  const [internal, setInternal] = React.useState(defaultIndex);
  const cur = index !== undefined ? index : internal;
  const go = (i) => {
    const n = (i + images.length) % Math.max(images.length, 1);
    if (index === undefined) setInternal(n);
    if (onChange) onChange(n);
  };
  React.useEffect(() => {
    if (!open) return;
    const key = (e) => {
      if (e.key === 'Escape' && onClose) onClose();
      if (e.key === 'ArrowRight') go(cur + 1);
      if (e.key === 'ArrowLeft') go(cur - 1);
    };
    document.addEventListener('keydown', key);
    return () => document.removeEventListener('keydown', key);
  });
  if (!open || !images.length) return null;
  const img = images[cur] || {};
  const nav = { position: 'absolute', top: '50%', transform: 'translateY(-50%)', width: 40, height: 40, borderRadius: 999, border: 0, background: 'rgba(255,255,255,0.14)', color: '#fff', fontSize: 18, cursor: 'pointer', fontFamily: 'inherit', zIndex: 2 };
  const frame = (im, big) => im.src
    ? <img src={im.src} alt={im.label || ''} style={{ width: '100%', height: '100%', objectFit: big ? 'contain' : 'cover' }} />
    : <span style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'repeating-linear-gradient(45deg, var(--navy-700) 0 12px, var(--navy-800) 12px 24px)', color: 'rgba(255,255,255,0.55)', fontFamily: 'var(--font-mono)', fontSize: big ? 13 : 8 }}>{im.label || 'image'}</span>;
  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, background: 'rgba(7, 15, 34, 0.92)', zIndex: 'var(--z-overlay)', display: 'flex', flexDirection: 'column', fontFamily: 'var(--font-sans)', ...style }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 20px', color: '#fff', flexShrink: 0 }} onClick={(e) => e.stopPropagation()}>
        <span style={{ fontSize: 14, fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{img.label}</span>
        <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)', fontVariantNumeric: 'tabular-nums' }}>{cur + 1} / {images.length}</span>
        {onClose && <button onClick={onClose} aria-label="닫기" style={{ marginLeft: 'auto', border: 0, background: 'rgba(255,255,255,0.14)', color: '#fff', width: 32, height: 32, borderRadius: 999, fontSize: 15, cursor: 'pointer', fontFamily: 'inherit' }}>✕</button>}
      </div>
      <div style={{ flex: 1, minHeight: 0, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 64px' }} onClick={(e) => e.stopPropagation()}>
        {images.length > 1 && <button onClick={() => go(cur - 1)} aria-label="이전" style={{ ...nav, left: 16 }}>‹</button>}
        <div style={{ width: '100%', height: '100%', maxWidth: 900, borderRadius: 12, overflow: 'hidden' }}>{frame(img, true)}</div>
        {images.length > 1 && <button onClick={() => go(cur + 1)} aria-label="다음" style={{ ...nav, right: 16 }}>›</button>}
      </div>
      {images.length > 1 && <div style={{ display: 'flex', gap: 8, justifyContent: 'center', padding: 16, flexShrink: 0 }} onClick={(e) => e.stopPropagation()}>
        {images.map((im, i) => (
          <button key={i} onClick={() => go(i)} aria-label={(im.label || '이미지') + ' 보기'} aria-current={i === cur} style={{
            width: 56, height: 40, borderRadius: 8, overflow: 'hidden', padding: 0, cursor: 'pointer',
            border: i === cur ? '2px solid var(--brand-400)' : '2px solid transparent', opacity: i === cur ? 1 : 0.55, background: 'transparent',
          }}>{frame(im)}</button>
        ))}
      </div>}
    </div>
  );
}
