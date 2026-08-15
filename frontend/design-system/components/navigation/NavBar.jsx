import React from 'react';
import { LanguageSwitcher } from './LanguageSwitcher.jsx';
import { IconButton } from '../core/IconButton.jsx';

/** Sticky gallery header: wordmark, section links, language switcher, tools. */
export function NavBar({ brand = 'ЖИВОЙ МУЗЕЙ', items = [], active, onNavigate, lang = 'RU', onLang, right, style }) {
  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 'var(--z-sticky)',
      height: 'var(--header-h)', display: 'flex', alignItems: 'center', gap: 'var(--sp-6)',
      padding: '0 var(--page-margin)',
      background: 'rgba(11,9,7,.82)', backdropFilter: 'var(--blur-chrome)', WebkitBackdropFilter: 'var(--blur-chrome)',
      borderBottom: '1px solid var(--line-hairline)', ...style,
    }}>
      <div style={{
        fontFamily: 'var(--font-display)', fontSize: 'var(--fs-title-3)', fontWeight: 'var(--fw-medium)',
        letterSpacing: '0.16em', color: 'var(--parchment-100)', whiteSpace: 'nowrap',
      }}>{brand}</div>
      <nav style={{ display: 'flex', gap: 'var(--sp-5)', marginLeft: 'var(--sp-4)', flex: 1 }}>
        {items.map((it) => {
          const item = typeof it === 'string' ? { value: it, label: it } : it;
          const on = item.value === active;
          return (
            <button key={item.value} onClick={() => onNavigate && onNavigate(item.value)}
              style={{
                background: 'transparent', border: 0, padding: '4px 0', cursor: 'pointer',
                color: on ? 'var(--brass-300)' : 'var(--text-muted)',
                borderBottom: `1px solid ${on ? 'var(--gild-line-strong)' : 'transparent'}`,
                font: 'var(--type-label)', letterSpacing: 'var(--ls-label)', textTransform: 'uppercase',
                transition: 'color var(--transition-base), border-color var(--transition-base)',
              }}>{item.label}</button>
          );
        })}
      </nav>
      {right}
      <LanguageSwitcher value={lang} onChange={onLang} />
      <IconButton icon="search" label="Search" size="sm" variant="bare" />
    </header>
  );
}
