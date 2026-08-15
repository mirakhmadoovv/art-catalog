import React from 'react';

export function Switch({ label, checked = false, onChange, disabled = false, style }) {
  return (
    <label style={{ display: 'inline-flex', alignItems: 'center', gap: 12, cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? .4 : 1, ...style }}>
      <span
        onClick={() => !disabled && onChange && onChange(!checked)}
        style={{
          width: 40, height: 20, flex: '0 0 auto', position: 'relative', display: 'block',
          background: checked ? 'var(--oxblood-700)' : 'var(--surface-inset)',
          border: `1px solid ${checked ? 'var(--oxblood-500)' : 'var(--line-soft)'}`,
          transition: 'all var(--transition-base)',
        }}
      >
        <span style={{
          position: 'absolute', top: 2, left: checked ? 21 : 2, width: 15, height: 14,
          background: checked ? 'var(--brass-400)' : 'var(--parchment-400)',
          transition: 'left var(--transition-base), background var(--transition-base)',
        }} />
      </span>
      {label && <span style={{ fontSize: 'var(--fs-body-sm)', color: 'var(--text-body)' }}>{label}</span>}
    </label>
  );
}
