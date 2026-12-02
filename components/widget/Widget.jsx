'use client';
/* global React */
const WIDGET_COPY = {
  empty: ['표시할 데이터가 없습니다', '조회 기간이나 필터를 바꿔 보세요.'],
  error: ['데이터를 불러오지 못했습니다', '잠시 후 다시 시도해 주세요.'],
  forbidden: ['조회 권한이 없습니다', '권한이 필요하면 관리자에게 요청해 주세요.'],
};
export function Widget({ title, subtitle, state = 'ready', size = 'medium', density = 'default', actions, footer, updatedAt, minHeight, emptyTitle, emptyDescription, emptyAction, errorMessage, onRetry, forbiddenMessage, children, style }) {
  const pad = density === 'compact' ? 'var(--space-4)' : 'var(--space-5)';
  const titleId = React.useId ? React.useId() : undefined;
  const message = (kind, t, d, extra) => (
    <div role={kind === 'error' ? 'alert' : 'status'} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-1)', textAlign: 'center', height: '100%', minHeight: 96, padding: 'var(--space-4) 0' }}>
      <div style={{ fontSize: 14, fontWeight: 700, color: kind === 'error' ? 'var(--danger-700)' : 'var(--color-fg-primary)' }}>{t}</div>
      <div style={{ fontSize: 12, lineHeight: 1.6, color: 'var(--color-fg-tertiary)', wordBreak: 'keep-all' }}>{d}</div>
      {extra && <div style={{ marginTop: 'var(--space-2)' }}>{extra}</div>}
    </div>
  );
  const bar = (w, h) => <span style={{ display: 'block', width: w, height: h, borderRadius: 6, background: 'var(--neutral-200)', animation: 'ds-pulse 1.4s ease-in-out infinite' }}></span>;
  let body = children;
  if (state === 'loading') body = (
    <div aria-hidden="true" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
      {size === 'kpi' ? <React.Fragment>{bar('56%', 32)}{bar('38%', 12)}</React.Fragment> : <React.Fragment>{bar('100%', Math.max((minHeight || 200) - 80, 64))}{bar('72%', 12)}{bar('44%', 12)}</React.Fragment>}
    </div>
  );
  else if (state === 'empty') body = message('empty', emptyTitle || WIDGET_COPY.empty[0], emptyDescription || WIDGET_COPY.empty[1], emptyAction);
  else if (state === 'error') body = message('error', WIDGET_COPY.error[0], errorMessage || WIDGET_COPY.error[1], onRetry && (
    <button type="button" onClick={onRetry} style={{ font: 'inherit', fontSize: 13, fontWeight: 600, height: 34, padding: '0 var(--space-3)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border-strong)', background: 'var(--color-bg-elevated)', color: 'var(--color-fg-primary)', cursor: 'pointer' }}>다시 시도</button>
  ));
  else if (state === 'forbidden') body = message('forbidden', WIDGET_COPY.forbidden[0], forbiddenMessage || WIDGET_COPY.forbidden[1]);
  return (
    <section className="dex-widget" data-size={size} data-state={state} aria-labelledby={titleId} aria-busy={state === 'loading' ? 'true' : undefined} style={{ background: 'var(--color-bg-elevated)', border: '1px solid var(--card-border)', borderRadius: 'var(--card-radius)', boxShadow: 'var(--card-shadow)', fontFamily: 'var(--font-sans)', display: 'flex', flexDirection: 'column', minWidth: 0, minHeight, ...style }}>
      <header style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-3)', padding: pad, paddingBottom: 0 }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <h3 id={titleId} style={{ margin: 0, fontSize: 14, fontWeight: 700, lineHeight: 1.4, color: 'var(--color-fg-primary)', wordBreak: 'keep-all' }}>{title}</h3>
          {subtitle && <div style={{ fontSize: 12, lineHeight: 1.5, color: 'var(--color-fg-tertiary)' }}>{subtitle}</div>}
        </div>
        {actions && state !== 'forbidden' && <div style={{ display: 'flex', gap: 'var(--space-2)', flexShrink: 0 }}>{actions}</div>}
      </header>
      <div style={{ padding: pad, paddingTop: 'var(--space-4)', flex: 1, minWidth: 0 }}>{body}</div>
      {(footer || updatedAt) && state === 'ready' && (
        <footer style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-3)', padding: 'var(--space-3) ' + pad, borderTop: '1px solid var(--color-border-default)', fontSize: 12, color: 'var(--color-fg-tertiary)' }}>
          <span>{footer}</span>{updatedAt && <span style={{ fontVariantNumeric: 'tabular-nums' }}>기준 {updatedAt}</span>}
        </footer>
      )}
    </section>
  );
}
