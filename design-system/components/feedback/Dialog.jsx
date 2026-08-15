import React from 'react';
import { IconButton } from '../core/IconButton.jsx';

export function Dialog({ open = true, title, eyebrow, onClose, footer, width = 520, children, style }) {
  if (!open) return null;
  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 'var(--z-overlay)', display: 'grid', placeItems: 'center',
      background: 'var(--surface-overlay)', backdropFilter: 'var(--blur-overlay)', WebkitBackdropFilter: 'var(--blur-overlay)',
      padding: 'var(--sp-6)',
    }}>
      <div style={{
        width, maxWidth: '100%', background: 'var(--espresso-700)', backgroundImage: 'var(--texture-paper)',
        border: '1px solid var(--gild-line)', boxShadow: 'var(--shadow-overlay)', ...style,
      }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--sp-4)', padding: 'var(--sp-5)', borderBottom: '1px solid var(--line-hairline)' }}>
          <div style={{ flex: 1 }}>
            {eyebrow && <div style={{ font: 'var(--type-label)', textTransform: 'uppercase', letterSpacing: 'var(--ls-eyebrow)', color: 'var(--brass-400)', marginBottom: 8 }}>{eyebrow}</div>}
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--fw-light)', fontSize: 'var(--fs-title-1)', color: 'var(--text-display)', lineHeight: 1.15 }}>{title}</div>
          </div>
          {onClose && <IconButton icon="x" label="Close" size="sm" variant="bare" onClick={onClose} />}
        </div>
        <div style={{ padding: 'var(--sp-5)', color: 'var(--text-body)', fontSize: 'var(--fs-body)' }}>{children}</div>
        {footer && <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 'var(--sp-3)', padding: 'var(--sp-5)', borderTop: '1px solid var(--line-hairline)' }}>{footer}</div>}
      </div>
    </div>
  );
}
