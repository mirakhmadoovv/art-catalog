import React from 'react';

/** Museum wall label: the canonical way to present a work's tombstone data. */
export function WallPlate({ title, artist, dates, medium, dimensions, inventory, credit, rows = [], dense = false, style }) {
  const line = (k, v) => v ? (
    <div key={k} style={dense
      ? { display: 'block', padding: '9px 0', borderTop: '1px solid var(--line-hairline)' }
      : { display: 'grid', gridTemplateColumns: '112px minmax(0, 1fr)', gap: 'var(--sp-3)', padding: '7px 0', borderTop: '1px solid var(--line-hairline)' }}>
      <span style={{ display: dense ? 'block' : 'inline', marginBottom: dense ? 4 : 0, font: 'var(--type-label)', textTransform: 'uppercase', letterSpacing: 'var(--ls-label)', color: 'var(--text-faint)' }}>{k}</span>
      <span style={{ display: dense ? 'block' : 'inline', fontSize: 'var(--fs-body-sm)', color: 'var(--text-body)' }}>{v}</span>
    </div>
  ) : null;
  return (
    <div style={{
      background: 'var(--surface-card)', backgroundImage: 'var(--texture-paper)',
      border: '1px solid var(--line-hairline)', borderLeft: '2px solid var(--gild-line)',
      padding: 'var(--sp-5)', ...style,
    }}>
      {title && <div style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--fs-title-2)', color: 'var(--text-display)', lineHeight: 1.2 }}>{title}</div>}
      {artist && <div style={{ marginTop: 6, marginBottom: 'var(--sp-4)', fontFamily: 'var(--font-display)', fontStyle: 'italic', color: 'var(--brass-300)' }}>{artist}{dates ? ` (${dates})` : ''}</div>}
      {line('Техника', medium)}
      {line('Размер', dimensions)}
      {line('Инв. №', inventory)}
      {line('Поступление', credit)}
      {rows.map((r) => line(r.label, r.value))}
    </div>
  );
}
