import React from 'react';

/** UZ / RU / EN switcher. Inline segmented form for the header, menu form for narrow chrome. */
export function LanguageSwitcher({ value = 'RU', languages = ['UZ', 'RU', 'EN'], onChange, variant = 'inline', style }) {
  const [open, setOpen] = React.useState(false);
  if (variant === 'inline') {
    return (
      <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--line-hairline)', ...style }}>
        {languages.map((l, i) => {
          const on = l === value;
          return (
            <button key={l} onClick={() => onChange && onChange(l)}
              style={{
                padding: '6px 11px', background: on ? 'rgba(212,180,87,.10)' : 'transparent',
                border: 0, borderLeft: i ? '1px solid var(--line-hairline)' : 0,
                color: on ? 'var(--brass-300)' : 'var(--text-faint)',
                font: 'var(--type-label)', letterSpacing: 'var(--ls-label)', textTransform: 'uppercase',
                cursor: 'pointer', transition: 'all var(--transition-base)',
              }}>{l}</button>
          );
        })}
      </div>
    );
  }
  return (
    <div style={{ position: 'relative', ...style }}>
      <button onClick={() => setOpen(!open)} style={{
        display: 'inline-flex', alignItems: 'center', gap: 8, padding: '7px 12px',
        background: 'transparent', border: '1px solid var(--line-hairline)', color: 'var(--text-muted)',
        font: 'var(--type-label)', letterSpacing: 'var(--ls-label)', textTransform: 'uppercase', cursor: 'pointer',
      }}>{value}<span style={{ fontSize: 9, opacity: .7 }}>▾</span></button>
      {open && (
        <div style={{ position: 'absolute', right: 0, top: '100%', marginTop: 4, background: 'var(--espresso-700)', border: '1px solid var(--gild-line)', boxShadow: 'var(--shadow-lifted)', zIndex: 'var(--z-overlay)', minWidth: 96 }}>
          {languages.map((l) => (
            <button key={l} onClick={() => { onChange && onChange(l); setOpen(false); }}
              style={{
                display: 'block', width: '100%', textAlign: 'left', padding: '9px 14px', background: 'transparent',
                border: 0, color: l === value ? 'var(--brass-300)' : 'var(--text-body)',
                font: 'var(--type-label)', letterSpacing: 'var(--ls-label)', textTransform: 'uppercase', cursor: 'pointer',
              }}>{l}</button>
          ))}
        </div>
      )}
    </div>
  );
}
