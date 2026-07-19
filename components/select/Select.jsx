'use client';
/* global React */
export function Select({ label, options = [], value, defaultValue, onChange, disabled, style }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontFamily: 'var(--font-sans)', ...style }}>
      {label && <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-fg-primary)' }}>{label}</label>}
      <select value={value} defaultValue={defaultValue} disabled={disabled}
        onChange={onChange ? (e) => onChange(e.target.value) : undefined}
        style={{
          padding: '10px 12px', fontSize: 14, fontFamily: 'var(--font-sans)', color: 'var(--color-fg-primary)',
          background: disabled ? 'var(--neutral-100)' : 'var(--color-bg-elevated)', borderRadius: 10, width: '100%',
          border: '1px solid var(--color-border-strong)', outline: 'none', cursor: disabled ? 'not-allowed' : 'pointer',
        }}>
        {options.map((o) => {
          const opt = typeof o === 'string' ? { value: o, label: o } : o;
          return <option key={opt.value} value={opt.value}>{opt.label}</option>;
        })}
      </select>
    </div>
  );
}
