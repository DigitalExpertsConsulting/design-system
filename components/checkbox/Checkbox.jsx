'use client';
/* global React */
export function Checkbox({ checked, defaultChecked = false, onChange, label, disabled, style }) {
  const [internal, setInternal] = React.useState(defaultChecked);
  const isOn = checked !== undefined ? checked : internal;
  const flip = () => {
    if (disabled) return;
    if (checked === undefined) setInternal(!isOn);
    if (onChange) onChange(!isOn);
  };
  return (
    <label style={{ display: 'inline-flex', alignItems: 'center', gap: 9, cursor: disabled ? 'not-allowed' : 'pointer', fontFamily: 'var(--font-sans)', opacity: disabled ? 0.5 : 1, minHeight: 24, ...style }}>
      <input type="checkbox" checked={isOn} disabled={disabled} onChange={flip} style={{ position: 'absolute', opacity: 0, width: 1, height: 1 }} />
      <span aria-hidden="true" style={{
        width: 20, height: 20, borderRadius: 6, flexShrink: 0, boxSizing: 'border-box',
        border: isOn ? '1px solid var(--brand-600)' : '1px solid var(--color-border-strong)',
        background: isOn ? 'var(--brand-600)' : 'var(--color-bg-elevated)',
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        transition: 'background 120ms var(--ease-standard)',
      }}>
        {isOn && <svg width="12" height="12" viewBox="0 0 12 12"><path d="M2 6.5L4.8 9.2 10 3.5" fill="none" stroke="var(--color-fg-on-brand)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path></svg>}
      </span>
      {label && <span style={{ fontSize: 14, color: 'var(--color-fg-primary)' }}>{label}</span>}
    </label>
  );
}
