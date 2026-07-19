'use client';
/* global React */
export function Textarea({ label, placeholder, value, defaultValue, onChange, rows = 4, error, helper, disabled, maxLength, style }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontFamily: 'var(--font-sans)', ...style }}>
      {label && <label style={{ fontSize: 13, fontWeight: 600, color: error ? 'var(--danger-600)' : 'var(--color-fg-primary)' }}>{label}</label>}
      <textarea placeholder={placeholder} value={value} defaultValue={defaultValue} rows={rows} disabled={disabled} maxLength={maxLength}
        onChange={onChange ? (e) => onChange(e.target.value) : undefined}
        style={{
          padding: '10px 12px', fontSize: 14, fontFamily: 'var(--font-sans)', lineHeight: 1.6, color: 'var(--color-fg-primary)',
          background: disabled ? 'var(--neutral-100)' : 'var(--color-bg-elevated)', borderRadius: 10, boxSizing: 'border-box', width: '100%', resize: 'vertical',
          border: '1px solid ' + (error ? 'var(--danger-600)' : 'var(--color-border-strong)'), outline: 'none',
        }}></textarea>
      {error && <div style={{ fontSize: 12, color: 'var(--danger-600)' }}>{error}</div>}
      {!error && helper && <div style={{ fontSize: 12, color: 'var(--color-fg-tertiary)' }}>{helper}</div>}
    </div>
  );
}
