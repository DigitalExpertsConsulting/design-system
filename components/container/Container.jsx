'use client';
/* global React */
export function Container({ width = 'app', padding = '0 clamp(16px, 4vw, 40px)', children, style }) {
  const max = width === 'marketing' ? 1200 : width === 'app' ? 1440 : width;
  return <div style={{ maxWidth: max, margin: '0 auto', padding, boxSizing: 'border-box', width: '100%', ...style }}>{children}</div>;
}
