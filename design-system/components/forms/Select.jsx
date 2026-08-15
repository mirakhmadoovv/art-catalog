import React from 'react';
import { Icon } from '../core/Icon.jsx';

export function Select({ label, options = [], value, onChange, style, ...rest }) {
  return (
    <label style={{ display: 'block', ...style }}>
      {label && (
        <span style={{
          display: 'block', font: 'var(--type-label)', textTransform: 'uppercase',
          letterSpacing: 'var(--ls-label)', color: 'var(--text-muted)', marginBottom: 'var(--sp-2)',
        }}>{label}</span>
      )}
      <span style={{ position: 'relative', display: 'block' }}>
        <select
          value={value} onChange={onChange}
          style={{
            width: '100%', appearance: 'none', padding: '11px 36px 11px 12px',
            background: 'var(--surface-inset)', border: '1px solid var(--line-soft)',
            color: 'var(--text-display)', fontFamily: 'var(--font-body)', fontSize: 'var(--fs-body)',
            borderRadius: 'var(--radius-none)', outline: 'none', cursor: 'pointer',
            boxShadow: 'inset 0 1px 6px rgba(0,0,0,.45)',
          }}
          {...rest}
        >
          {options.map((o) => {
            const opt = typeof o === 'string' ? { value: o, label: o } : o;
            return <option key={opt.value} value={opt.value} style={{ background: 'var(--espresso-700)' }}>{opt.label}</option>;
          })}
        </select>
        <Icon name="chevron-down" size={15} style={{ position: 'absolute', right: 12, top: '50%', marginTop: -7, color: 'var(--text-faint)', pointerEvents: 'none' }} />
      </span>
    </label>
  );
}
