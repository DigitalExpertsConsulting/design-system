'use client';
/* global React */
const NP_TONES = { brand: 'var(--brand-600)', success: 'var(--success-600)', warning: 'var(--warning-600)', danger: 'var(--danger-600)', purple: 'var(--purple-600)', neutral: 'var(--neutral-400)' };
export function NotificationPanel({ title = '알림', items = [], onRead, onReadAll, onClose, width = 360, emptyText = '새 알림이 없습니다', style }) {
  const unread = items.filter((i) => i.unread).length;
  return (
    <div role="region" aria-label={title} style={{
      width, maxWidth: '100%', background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border-default)',
      borderRadius: 14, boxShadow: 'var(--shadow-md)', overflow: 'hidden', fontFamily: 'var(--font-sans)', display: 'flex', flexDirection: 'column', ...style,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '13px 16px', borderBottom: '1px solid var(--color-border-default)' }}>
        <span style={{ fontSize: 15, fontWeight: 700, color: 'var(--color-fg-primary)' }}>{title}</span>
        {unread > 0 && <span style={{ background: 'var(--brand-600)', color: 'var(--color-fg-on-brand)', fontSize: 11, fontWeight: 700, padding: '1px 7px', borderRadius: 999, fontVariantNumeric: 'tabular-nums' }}>{unread}</span>}
        <span style={{ flex: 1 }}></span>
        {onReadAll && unread > 0 && <button onClick={onReadAll} style={{ border: 0, background: 'transparent', color: 'var(--color-fg-link)', fontSize: 12, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit', padding: 0 }}>모두 읽음</button>}
        {onClose && <button onClick={onClose} aria-label="닫기" style={{ border: 0, background: 'var(--neutral-100)', color: 'var(--color-fg-secondary)', width: 26, height: 26, borderRadius: 999, fontSize: 13, cursor: 'pointer', fontFamily: 'inherit' }}>✕</button>}
      </div>
      <div style={{ overflowY: 'auto', maxHeight: 420 }}>
        {items.length === 0 && <div style={{ padding: '28px 16px', textAlign: 'center', fontSize: 13, color: 'var(--color-fg-tertiary)' }}>{emptyText}</div>}
        {items.map((it, i) => (
          <button key={i} onClick={() => onRead && onRead(i)} style={{
            display: 'flex', gap: 10, width: '100%', textAlign: 'left', fontFamily: 'inherit', border: 0,
            padding: '12px 16px', cursor: 'pointer', alignItems: 'flex-start',
            background: it.unread ? 'var(--brand-50)' : 'transparent',
            borderBottom: i === items.length - 1 ? 'none' : '1px solid var(--neutral-100)',
          }}>
            <span aria-hidden="true" style={{ width: 8, height: 8, borderRadius: 999, marginTop: 6, flexShrink: 0, background: it.unread ? (NP_TONES[it.tone || 'brand'] || NP_TONES.brand) : 'var(--neutral-300)' }}></span>
            <span style={{ minWidth: 0, flex: 1 }}>
              <span style={{ display: 'block', fontSize: 13, fontWeight: it.unread ? 700 : 600, color: 'var(--color-fg-primary)' }}>{it.title}</span>
              {it.description && <span style={{ display: 'block', fontSize: 12, lineHeight: 1.55, color: 'var(--color-fg-secondary)', marginTop: 2, wordBreak: 'keep-all' }}>{it.description}</span>}
              {it.time && <span style={{ display: 'block', fontSize: 11, color: 'var(--color-fg-tertiary)', marginTop: 3, fontVariantNumeric: 'tabular-nums' }}>{it.time}</span>}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
