import React from 'react';
import { Icon } from '../core/Icon.jsx';

/** Wide catalogue search field — the primary way into the collection. */
export function SearchField({ placeholder = 'Search the collection', value, onChange, size = 'md', style, ...rest }) {
  const [focus, setFocus] = React.useState(false);
  const pad = size === 'lg' ? '18px 18px' : '12px 14px';
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 12, padding: pad,
      background: 'rgba(7,5,4,.6)',
      borderTop: '1px solid var(--line-hairline)', borderBottom: `1px solid ${focus ? 'var(--gild-line-strong)' : 'var(--line-strong)'}`,
      borderLeft: '1px solid var(--line-hairline)', borderRight: '1px solid var(--line-hairline)',
      transition: 'border-color var(--transition-base)', ...style,
    }}>
      <Icon name="search" size={size === 'lg' ? 20 : 16} style={{ color: focus ? 'var(--brass-400)' : 'var(--text-faint)' }} />
      <input
        value={value} onChange={onChange} placeholder={placeholder}
        onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
        style={{
          flex: 1, background: 'transparent', border: 0, outline: 'none', color: 'var(--text-display)',
          fontFamily: size === 'lg' ? 'var(--font-display)' : 'var(--font-body)',
          fontSize: size === 'lg' ? 'var(--fs-title-2)' : 'var(--fs-body)',
          fontWeight: size === 'lg' ? 'var(--fw-light)' : 'var(--fw-regular)',
        }}
        {...rest}
      />
    </div>
  );
}
