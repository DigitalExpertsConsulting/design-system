'use client';
/* global React */
export function FormField({ label, required, error, helper, children, style }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontFamily: 'var(--font-sans)', ...style }}>
      {label && <label style={{ fontSize: 13, fontWeight: 600, color: error ? 'var(--danger-600)' : 'var(--color-fg-primary)', display: 'inline-flex', gap: 3 }}>
        {label}{required && <span aria-hidden="true" style={{ color: 'var(--danger-600)' }}>*</span>}
      </label>}
      {children}
      {error && <div role="alert" style={{ fontSize: 12, color: 'var(--danger-600)' }}>{error}</div>}
      {!error && helper && <div style={{ fontSize: 12, color: 'var(--color-fg-tertiary)' }}>{helper}</div>}
    </div>
  );
}
