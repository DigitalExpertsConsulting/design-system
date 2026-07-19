'use client';
/* global React */
export function Toggle({ checked, defaultChecked = false, onChange, label, disabled, style }) {
  const [internal, setInternal] = React.useState(defaultChecked);
  const isOn = checked !== undefined ? checked : internal;
  const flip = () => {
    if (disabled) return;
    if (checked === undefined) setInternal(!isOn);
    if (onChange) onChange(!isOn);
  };
  return (
    <label style={{ display: 'inline-flex', alignItems: 'center', gap: 10, cursor: disabled ? 'not-allowed' : 'pointer', fontFamily: 'var(--font-sans)', opacity: disabled ? 0.5 : 1, ...style }} onClick={flip}>
      <span style={{
        width: 40, height: 24, borderRadius: 999, position: 'relative', flexShrink: 0,
        background: isOn ? 'var(--color-bg-brand)' : 'var(--neutral-300)',
        transition: 'background 150ms var(--ease-standard)',
      }}>
        <span style={{
          position: 'absolute', top: 3, left: isOn ? 19 : 3, width: 18, height: 18, borderRadius: 999,
          background: 'var(--color-bg-elevated)', boxShadow: 'var(--shadow-sm)',
          transition: 'left 150ms var(--ease-standard)',
        }}></span>
      </span>
      {label && <span style={{ fontSize: 14, color: 'var(--color-fg-primary)' }}>{label}</span>}
    </label>
  );
}
