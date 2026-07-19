'use client';
/* global React */
export function Stack({ direction = 'column', gap = 16, align, justify, wrap, children, style }) {
  return <div style={{ display: 'flex', flexDirection: direction, gap, alignItems: align, justifyContent: justify, flexWrap: wrap ? 'wrap' : undefined, ...style }}>{children}</div>;
}
