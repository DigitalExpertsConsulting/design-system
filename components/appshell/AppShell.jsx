'use client';
/* global React */
export function AppShell({ sidebar, header, sidebarWidth = 248, headerHeight = 60, background = 'var(--neutral-50)', collapseBelow = 640, fillViewport = false, mainStyle, children, style }) {
  const [narrow, setNarrow] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  React.useEffect(() => {
    if (!collapseBelow) return;
    const mq = window.matchMedia('(max-width: ' + collapseBelow + 'px)');
    const sync = () => setNarrow(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, [collapseBelow]);
  const showFixed = sidebar && !narrow;
  return (
    /* fillViewport=true — 뷰포트에 고정되고 내부 영역이 스크롤되는 앱형 레이아웃(데이터 그리드 등).
       기본(false)은 기존과 동일하게 내용만큼 늘어나고 창 전체가 스크롤된다. */
    <div style={{
      display: 'flex', fontFamily: 'var(--font-sans)', background,
      ...(fillViewport ? { height: '100dvh', overflow: 'hidden' } : { minHeight: '100vh' }),
      ...style,
    }}>
      {showFixed && <aside style={{
        width: sidebarWidth, flexShrink: 0, background: 'var(--color-bg-elevated)',
        borderRight: '1px solid var(--color-border-default)',
        display: 'flex', flexDirection: 'column', overflowY: 'auto',
        ...(fillViewport ? { height: '100%' } : { position: 'sticky', top: 0, height: '100vh' }),
      }}>{sidebar}</aside>}
      {sidebar && narrow && open && (
        <div onClick={() => setOpen(false)} style={{ position: 'fixed', inset: 0, background: 'var(--color-backdrop)', zIndex: 'var(--z-overlay)' }}>
          <aside onClick={(e) => e.stopPropagation()} style={{
            width: Math.min(sidebarWidth, 300), background: 'var(--color-bg-elevated)', height: '100%',
            boxShadow: 'var(--shadow-xl)', display: 'flex', flexDirection: 'column', overflowY: 'auto',
          }}>{sidebar}</aside>
        </div>
      )}
      <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
        {header && <header style={{
          height: headerHeight, flexShrink: 0, background: 'var(--color-bg-elevated)', borderBottom: '1px solid var(--color-border-default)',
          display: 'flex', alignItems: 'center', gap: 16, padding: '0 clamp(12px, 3vw, 24px)', position: 'sticky', top: 0, zIndex: 'var(--z-sticky)',
        }}>
          {sidebar && narrow && <button onClick={() => setOpen(true)} aria-label="메뉴 열기" style={{
            width: 36, height: 36, border: '1px solid var(--color-border-default)', background: 'var(--color-bg-elevated)', borderRadius: 10,
            cursor: 'pointer', display: 'inline-flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 3, flexShrink: 0,
          }}>
            <span style={{ width: 14, height: 2, borderRadius: 2, background: 'var(--color-fg-secondary)' }}></span>
            <span style={{ width: 14, height: 2, borderRadius: 2, background: 'var(--color-fg-secondary)' }}></span>
            <span style={{ width: 14, height: 2, borderRadius: 2, background: 'var(--color-fg-secondary)' }}></span>
          </button>}
          {header}
        </header>}
        {/* minHeight:0 — main이 flex 자식으로서 줄어들 수 있어야 내부 overflow가 동작한다.
            레이아웃을 직접 잡아야 하면 mainStyle로 display:flex·overflow 등을 덮어쓸 것 */}
        <main style={{
          flex: 1, minWidth: 0, minHeight: 0, padding: 'clamp(12px, 3vw, 24px)',
          ...(fillViewport ? { overflow: 'auto' } : null),
          ...mainStyle,
        }}>{children}</main>
      </div>
    </div>
  );
}
