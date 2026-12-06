'use client';
/* global React */
export function DashboardGrid({ density = 'default', children, style }) {
  return (
    <div className="dex-dash" style={{ containerType: 'inline-size', ...style }}>
      <div className="dex-dash-grid" data-density={density}>{children}</div>
    </div>
  );
}
