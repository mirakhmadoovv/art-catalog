import React from 'react';
import { Icon } from '../core/Icon.jsx';

/** Empty result state — an empty frame on the wall, not an illustration. */
export function EmptyState({ icon = 'frame', title, body, action, style }) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center',
      padding: 'var(--sp-9) var(--sp-6)', border: '1px dashed var(--line-hairline)',
      background: 'var(--surface-card)', backgroundImage: 'var(--texture-paper)', ...style,
    }}>
      <div style={{
        width: 64, height: 78, display: 'grid', placeItems: 'center',
        border: '1px solid var(--gild-line)', boxShadow: 'var(--shadow-inset-mat)',
        color: 'var(--brass-700)', marginBottom: 'var(--sp-5)',
      }}><Icon name={icon} size={22} /></div>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--fs-title-2)', color: 'var(--text-display)' }}>{title}</div>
      {body && <p style={{ marginTop: 10, marginBottom: 0, maxWidth: '44ch', fontSize: 'var(--fs-body-sm)', color: 'var(--text-muted)' }}>{body}</p>}
      {action && <div style={{ marginTop: 'var(--sp-5)' }}>{action}</div>}
    </div>
  );
}
