'use client';
/* global React */
export function Grid({ columns = 3, minItemWidth, gap = 24, children, style }) {
  return <div style={{
    display: 'grid', gap,
    gridTemplateColumns: minItemWidth ? `repeat(auto-fit, minmax(${typeof minItemWidth === 'number' ? minItemWidth + 'px' : minItemWidth}, 1fr))` : `repeat(${columns}, 1fr)`,
    ...style,
  }}>{children}</div>;
}
