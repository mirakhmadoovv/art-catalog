import React from 'react';

const TONES = {
  neutral: { color: 'var(--text-muted)', border: 'var(--line-soft)', bg: 'transparent' },
  brass: { color: 'var(--brass-300)', border: 'var(--gild-line)', bg: 'rgba(212,180,87,.07)' },
  oxblood: { color: 'var(--parchment-100)', border: 'var(--oxblood-500)', bg: 'var(--oxblood-700)' },
  verdigris: { color: 'var(--verdigris-500)', border: 'rgba(78,127,107,.45)', bg: 'rgba(78,127,107,.10)' },
  lapis: { color: '#8AA6CE', border: 'rgba(63,92,135,.5)', bg: 'rgba(63,92,135,.14)' },
};

export function Badge({ tone = 'neutral', children, style, ...rest }) {
  const t = TONES[tone] || TONES.neutral;
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 9px',
      font: 'var(--type-label)', textTransform: 'uppercase', letterSpacing: 'var(--ls-label)',
      color: t.color, background: t.bg, border: `1px solid ${t.border}`,
      borderRadius: 'var(--radius-none)', whiteSpace: 'nowrap', ...style,
    }} {...rest}>{children}</span>
  );
}
