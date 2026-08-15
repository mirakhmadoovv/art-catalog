import React from 'react';

export function Checkbox({ label, count, checked = false, onChange, disabled = false, style, ...rest }) {
  const [hover, setHover] = React.useState(false);
  return (
    <label
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: 10, cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? .4 : 1, padding: '5px 0', ...style,
      }}
    >
      <input type="checkbox" checked={checked} onChange={onChange} disabled={disabled}
        style={{ position: 'absolute', opacity: 0, width: 0, height: 0 }} {...rest} />
      <span style={{
        width: 15, height: 15, flex: '0 0 auto', display: 'grid', placeItems: 'center',
        background: checked ? 'var(--accent)' : 'var(--surface-inset)',
        border: `1px solid ${checked ? 'var(--oxblood-500)' : hover ? 'var(--gild-line)' : 'var(--line-soft)'}`,
        transition: 'all var(--transition-base)',
      }}>
        {checked && <span style={{ width: 7, height: 4, borderLeft: '1.5px solid var(--parchment-50)', borderBottom: '1.5px solid var(--parchment-50)', transform: 'rotate(-45deg) translate(1px,-1px)' }} />}
      </span>
      <span style={{ flex: 1, fontSize: 'var(--fs-body-sm)', color: checked ? 'var(--text-display)' : 'var(--text-body)' }}>{label}</span>
      {count != null && <span style={{ font: 'var(--type-plate)', color: 'var(--text-faint)' }}>{count}</span>}
    </label>
  );
}
