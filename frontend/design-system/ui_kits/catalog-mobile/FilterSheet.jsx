const { Checkbox, Button, IconButton, Rule } = window.DesignSystem_9b75da || {};

/** Full-height filter sheet, entered from the sticky toolbar. */
function FilterSheet({ open, sel, onToggle, onReset, onClose, resultCount }) {
  const t = T.UZ;
  if (!open) return null;
  const countFor = (key, v) => WORKS.filter((w) => w[key] === v
    && FACETS.every((f) => f.key === key || !sel[f.key].length || sel[f.key].includes(w[f.key]))).length;

  return (
    <div style={{
      position: 'fixed', top: 0, bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: 390,
      zIndex: 'var(--z-overlay)', display: 'flex', flexDirection: 'column',
      background: 'var(--ink-900)', backgroundImage: 'var(--texture-paper)',
    }}>
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--sp-4)',
        padding: '14px 16px', borderBottom: '1px solid var(--gild-line)', flex: '0 0 auto',
      }}>
        <span style={{ font: 'var(--type-label)', textTransform: 'uppercase', letterSpacing: 'var(--ls-eyebrow)', color: 'var(--brass-400)' }}>{t.filters}</span>
        <IconButton icon="x" label="Yopish" size="sm" variant="bare" onClick={onClose} />
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '4px 16px 20px' }}>
        {FACETS.map((f, i) => (
          <div key={f.key} style={{ padding: 'var(--sp-5) 0', borderBottom: i === FACETS.length - 1 ? 'none' : '1px solid var(--line-hairline)' }}>
            <div style={{ font: 'var(--type-label)', textTransform: 'uppercase', letterSpacing: 'var(--ls-label)', color: 'var(--text-faint)', marginBottom: 'var(--sp-3)' }}>{f.label}</div>
            {f.values.map((v) => (
              <Checkbox key={v} label={f.labelOf ? f.labelOf(v) : v} count={countFor(f.key, v)}
                checked={sel[f.key].includes(v)} onChange={() => onToggle(f.key, v)}
                style={{ padding: '11px 0' }} />
            ))}
          </div>
        ))}
      </div>

      <div style={{
        flex: '0 0 auto', display: 'flex', gap: 'var(--sp-3)', padding: '12px 16px',
        borderTop: '1px solid var(--line-hairline)', background: 'var(--ink-1000)',
      }}>
        <Button variant="quiet" size="lg" onClick={onReset} style={{ flex: '0 0 auto' }}>{t.reset}</Button>
        <Button variant="primary" size="lg" fullWidth onClick={onClose}>
          {String(resultCount).padStart(2, '0')} {t.results}
        </Button>
      </div>
    </div>
  );
}

Object.assign(window, { FilterSheet });
