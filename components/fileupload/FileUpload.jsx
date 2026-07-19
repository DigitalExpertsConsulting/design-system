'use client';
/* global React */
const FU_ICONS = { done: ['var(--success-100)', 'var(--success-700)'], uploading: ['var(--brand-100)', 'var(--brand-700)'], error: ['var(--danger-100)', 'var(--danger-700)'] };
export function FileUpload({ hint = 'PDF, PNG, XLSX · 최대 10MB', files = [], onFiles, onRemove, multiple = true, accept, style }) {
  const inputRef = React.useRef(null);
  const [drag, setDrag] = React.useState(false);
  const handle = (list) => { if (onFiles && list && list.length) onFiles([...list]); };
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontFamily: 'var(--font-sans)', ...style }}>
      <div onClick={() => inputRef.current && inputRef.current.click()}
        onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => { e.preventDefault(); setDrag(false); handle(e.dataTransfer.files); }}
        style={{
          border: '1.5px dashed ' + (drag ? 'var(--brand-500)' : 'var(--brand-300)'), borderRadius: 12,
          background: drag ? 'var(--brand-100)' : 'var(--brand-50)', padding: '26px 16px',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, cursor: 'pointer', textAlign: 'center',
          transition: 'background 150ms var(--ease-standard)',
        }}>
        <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--brand-700)' }}>파일을 끌어다 놓거나 클릭하여 업로드</span>
        <span style={{ fontSize: 12, color: 'var(--color-fg-tertiary)' }}>{hint}</span>
        <input ref={inputRef} type="file" multiple={multiple} accept={accept} onChange={(e) => handle(e.target.files)} style={{ display: 'none' }} />
      </div>
      {files.map((f, i) => {
        const [bg, fg] = FU_ICONS[f.status || 'done'] || FU_ICONS.done;
        return (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '9px 12px', border: '1px solid var(--color-border-default)', borderRadius: 10, background: 'var(--color-bg-elevated)' }}>
            <span style={{ width: 30, height: 30, borderRadius: 8, background: bg, color: fg, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700, flexShrink: 0, fontFamily: 'var(--font-mono)' }}>{(f.name || '').split('.').pop().slice(0, 4).toUpperCase()}</span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-fg-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{f.name}</div>
              <div style={{ fontSize: 11, color: f.status === 'error' ? 'var(--danger-600)' : 'var(--color-fg-tertiary)' }}>{f.status === 'error' ? (f.message || '업로드 실패') : f.status === 'uploading' ? '업로드 중…' : (f.size || '완료')}</div>
            </div>
            {onRemove && <button onClick={() => onRemove(i)} aria-label="파일 제거" style={{ border: 0, background: 'transparent', color: 'var(--color-fg-tertiary)', cursor: 'pointer', fontSize: 12, padding: 4, fontFamily: 'inherit', flexShrink: 0 }}>✕</button>}
          </div>
        );
      })}
    </div>
  );
}
