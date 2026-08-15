import React from 'react';
import { Icon } from './Icon.jsx';

export function IconButton({ icon, label, size = 'md', variant = 'quiet', active = false, disabled = false, style, ...rest }) {
  const [hover, setHover] = React.useState(false);
  const box = size === 'sm' ? 30 : size === 'lg' ? 46 : 38;
  const glyph = size === 'sm' ? 14 : size === 'lg' ? 22 : 18;
  const on = active || hover;
  return (
    <button
      aria-label={label} title={label} disabled={disabled}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        width: box, height: box, display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        borderRadius: 'var(--radius-none)', cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.35 : 1,
        background: variant === 'solid' ? (on ? 'var(--accent-hover)' : 'var(--accent)') : on ? 'rgba(226,213,190,.07)' : 'transparent',
        border: variant === 'bare' ? '1px solid transparent' : `1px solid ${on ? 'var(--gild-line)' : 'var(--line-hairline)'}`,
        color: variant === 'solid' ? 'var(--text-on-accent)' : on ? 'var(--brass-300)' : 'var(--text-muted)',
        transition: 'all var(--transition-base)',
        ...style,
      }}
      {...rest}
    >
      {typeof icon === 'string' ? <Icon name={icon} size={glyph} /> : icon}
    </button>
  );
}
