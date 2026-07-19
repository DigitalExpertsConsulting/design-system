'use client';
/* global React */
export function Skeleton({ variant = 'text', width, height, size = 36, lines = 1, style }) {
  const base = { background: 'var(--neutral-200)', animation: 'ds-pulse 1.4s ease-in-out infinite' };
  if (variant === 'circle') return <span style={{ ...base, display: 'inline-block', width: size, height: size, borderRadius: 999, ...style }}></span>;
  if (variant === 'rect') return <span style={{ ...base, display: 'block', width: width || '100%', height: height || 80, borderRadius: 10, ...style }}></span>;
  return (
    <span style={{ display: 'flex', flexDirection: 'column', gap: 8, width: width || '100%', ...style }}>
      {Array.from({ length: lines }).map((_, i) => (
        <span key={i} style={{ ...base, display: 'block', height: height || 14, borderRadius: 6, width: i === lines - 1 && lines > 1 ? '62%' : '100%' }}></span>
      ))}
    </span>
  );
}
