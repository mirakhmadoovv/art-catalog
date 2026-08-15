import React from 'react';
import { Icon } from '../core/Icon.jsx';

export function Input({ label, hint, error, icon, type = 'text', style, ...rest }) {
  const [focus, setFocus] = React.useState(false);
  return (
    <label style={{ display: 'block', ...style }}>
      {label && (
        <span style={{
          display: 'block', font: 'var(--type-label)', textTransform: 'uppercase',
          letterSpacing: 'var(--ls-label)', color: 'var(--text-muted)', marginBottom: 'var(--sp-2)',
        }}>{label}</span>
      )}
      <span style={{
        display: 'flex', alignItems: 'center', gap: 10, padding: '0 12px',
        background: 'var(--surface-inset)',
        border: `1px solid ${error ? 'var(--rust-500)' : focus ? 'var(--gild-line-strong)' : 'var(--line-soft)'}`,
        boxShadow: focus ? 'inset 0 1px 10px rgba(0,0,0,.6)' : 'inset 0 1px 6px rgba(0,0,0,.45)',
        transition: 'border-color var(--transition-base)',
      }}>
        {icon && <Icon name={icon} size={16} style={{ color: 'var(--text-faint)' }} />}
        <input
          type={type}
          onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
          style={{
            flex: 1, padding: '11px 0', background: 'transparent', border: 0, outline: 'none',
            color: 'var(--text-display)', fontFamily: 'var(--font-body)', fontSize: 'var(--fs-body)',
          }}
          {...rest}
        />
      </span>
      {(hint || error) && (
        <span style={{ display: 'block', marginTop: 6, fontSize: 'var(--fs-caption)', color: error ? 'var(--rust-500)' : 'var(--text-faint)' }}>{error || hint}</span>
      )}
    </label>
  );
}
