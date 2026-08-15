import React from 'react';
import { Icon } from '../core/Icon.jsx';

export function Pagination({ page = 1, pages = 1, onChange, style }) {
  const cell = (content, opts = {}) => (
    <button key={opts.key} disabled={opts.disabled} onClick={opts.onClick}
      style={{
        minWidth: 34, height: 34, padding: '0 8px',
        background: opts.active ? 'var(--oxblood-700)' : 'transparent',
        border: `1px solid ${opts.active ? 'var(--oxblood-500)' : 'var(--line-hairline)'}`,
        color: opts.active ? 'var(--parchment-50)' : opts.disabled ? 'var(--text-faint)' : 'var(--text-body)',
        fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-caption)',
        cursor: opts.disabled ? 'not-allowed' : 'pointer', opacity: opts.disabled ? .4 : 1,
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        transition: 'all var(--transition-base)',
      }}>{content}</button>
  );
  const nums = [];
  const from = Math.max(1, Math.min(page - 2, pages - 4));
  for (let p = from; p < from + 5 && p <= pages; p++) {
    nums.push(cell(String(p).padStart(2, '0'), { key: p, active: p === page, onClick: () => onChange && onChange(p) }));
  }
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6, ...style }}>
      {cell(<Icon name="chevron-left" size={14} />, { key: 'prev', disabled: page <= 1, onClick: () => onChange && onChange(page - 1) })}
      {nums}
      {cell(<Icon name="chevron-right" size={14} />, { key: 'next', disabled: page >= pages, onClick: () => onChange && onChange(page + 1) })}
    </div>
  );
}
