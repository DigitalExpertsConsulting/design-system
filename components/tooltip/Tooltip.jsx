'use client';
/* global React */
export function Tooltip({ content, position = 'top', open, children, style }) {
  const [hover, setHover] = React.useState(false);
  const show = open !== undefined ? open : hover;
  const pos = {
    top:    { bottom: '100%', left: '50%', transform: 'translate(-50%, -6px)' },
    bottom: { top: '100%', left: '50%', transform: 'translate(-50%, 6px)' },
    left:   { right: '100%', top: '50%', transform: 'translate(-6px, -50%)' },
    right:  { left: '100%', top: '50%', transform: 'translate(6px, -50%)' },
  };
  return (
    <span onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} onFocus={() => setHover(true)} onBlur={() => setHover(false)}
      style={{ position: 'relative', display: 'inline-flex', ...style }}>
      {children}
      {show && <span role="tooltip" style={{
        position: 'absolute', zIndex: 'var(--z-tooltip)', ...pos[position] || pos.top,
        background: 'var(--neutral-900)', color: 'var(--color-fg-on-brand)', fontSize: 12, fontWeight: 500, lineHeight: 1.5,
        padding: '6px 10px', borderRadius: 8, whiteSpace: 'nowrap', fontFamily: 'var(--font-sans)',
        boxShadow: 'var(--shadow-md)', pointerEvents: 'none',
      }}>{content}</span>}
    </span>
  );
}
