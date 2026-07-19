'use client';
/* global React */
export function Input({ label, placeholder, value, defaultValue, onChange, type = 'text', error, helper, disabled, style }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontFamily: 'var(--font-sans)', ...style }}>
      {label && <label style={{ fontSize: 13, fontWeight: 600, color: error ? 'var(--danger-600)' : 'var(--color-fg-primary)' }}>{label}</label>}
      <input type={type} placeholder={placeholder} value={value} defaultValue={defaultValue} disabled={disabled}
        onChange={onChange ? (e) => onChange(e.target.value) : undefined}
        style={{
          padding: '10px 12px', fontSize: 14, fontFamily: 'var(--font-sans)', color: 'var(--color-fg-primary)',
          background: disabled ? 'var(--neutral-100)' : 'var(--color-bg-elevated)', borderRadius: 10, boxSizing: 'border-box', width: '100%',
          border: '1px solid ' + (error ? 'var(--danger-600)' : 'var(--color-border-strong)'), outline: 'none',
        }} />
      {error && <div style={{ fontSize: 12, color: 'var(--danger-600)' }}>{error}</div>}
      {!error && helper && <div style={{ fontSize: 12, color: 'var(--color-fg-tertiary)' }}>{helper}</div>}
    </div>
  );
}
