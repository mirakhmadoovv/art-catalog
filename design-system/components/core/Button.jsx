import React from 'react';

const SIZES = {
  sm: { padding: '7px 16px', fontSize: '11px', letterSpacing: 'var(--ls-label)' },
  md: { padding: '11px 24px', fontSize: '12px', letterSpacing: 'var(--ls-label)' },
  lg: { padding: '15px 34px', fontSize: '13px', letterSpacing: 'var(--ls-label)' },
};

const VARIANTS = {
  primary: {
    background: 'var(--accent)', color: 'var(--text-on-accent)',
    border: '1px solid var(--oxblood-500)', boxShadow: 'var(--shadow-plate)',
  },
  gilded: {
    background: 'transparent', color: 'var(--brass-300)',
    border: '1px solid var(--gild-line-strong)', boxShadow: 'none',
  },
  quiet: {
    background: 'transparent', color: 'var(--text-body)',
    border: '1px solid var(--line-soft)', boxShadow: 'none',
  },
  ghost: {
    background: 'transparent', color: 'var(--text-muted)',
    border: '1px solid transparent', boxShadow: 'none',
  },
};

const HOVER = {
  primary: { background: 'var(--accent-hover)', color: 'var(--parchment-50)', borderColor: 'var(--oxblood-400)' },
  gilded: { background: 'rgba(212,180,87,.10)', color: 'var(--brass-200)', borderColor: 'var(--brass-300)' },
  quiet: { background: 'rgba(226,213,190,.06)', color: 'var(--text-display)', borderColor: 'var(--line-strong)' },
  ghost: { background: 'rgba(226,213,190,.05)', color: 'var(--text-body)', borderColor: 'transparent' },
};

export function Button({
  variant = 'primary', size = 'md', fullWidth = false, disabled = false,
  iconLeft, iconRight, as = 'button', children, style, ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const [press, setPress] = React.useState(false);
  const Tag = as;
  const base = {
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
    font: 'var(--type-label)', fontWeight: 'var(--fw-medium)',
    textTransform: 'uppercase', textDecoration: 'none',
    borderRadius: 'var(--radius-none)', cursor: disabled ? 'not-allowed' : 'pointer',
    width: fullWidth ? '100%' : 'auto', opacity: disabled ? 0.38 : 1,
    transition: 'background var(--transition-base), color var(--transition-base), border-color var(--transition-base), transform var(--dur-fast) var(--ease-gallery)',
    transform: press && !disabled ? 'translateY(1px)' : 'none',
    ...SIZES[size], ...VARIANTS[variant],
    ...(hover && !disabled ? HOVER[variant] : null),
    ...style,
  };
  return (
    <Tag
      style={base} disabled={Tag === 'button' ? disabled : undefined}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => { setHover(false); setPress(false); }}
      onMouseDown={() => setPress(true)} onMouseUp={() => setPress(false)}
      {...rest}
    >
      {iconLeft}{children}{iconRight}
    </Tag>
  );
}
