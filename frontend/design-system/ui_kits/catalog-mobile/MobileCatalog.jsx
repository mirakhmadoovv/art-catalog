const { SearchField, Tag, Button, IconButton, ArtworkCard, Rule, EmptyState, Icon } = window.DesignSystem_9b75da || {};

function MobileCatalog({ onOpenWork, onOpenAuthor }) {
  const t = T.UZ;
  const [sel, setSel] = React.useState({ genre: [], country: [], museum: [], technique: [] });
  const [q, setQ] = React.useState('');
  const [sheet, setSheet] = React.useState(false);

  const toggle = (key, v) => setSel((s) => ({ ...s, [key]: s[key].includes(v) ? s[key].filter((x) => x !== v) : [...s[key], v] }));
  const reset = () => { setSel({ genre: [], country: [], museum: [], technique: [] }); setQ(''); };
  const results = WORKS.filter((w) => FACETS.every((f) => !sel[f.key].length || sel[f.key].includes(w[f.key]))
    && (!q || `${w.title} ${AUTHORS[w.author].name} ${MUSEUMS[w.museum].name}`.toLowerCase().includes(q.toLowerCase())));
  const chips = FACETS.flatMap((f) => sel[f.key].map((v) => ({ key: f.key, v, label: f.labelOf ? f.labelOf(v) : v })));

  return (
    <div>
      <div style={{
        position: 'sticky', top: 56, zIndex: 'var(--z-sticky)',
        padding: '12px 16px', background: 'rgba(11,9,7,.94)', backdropFilter: 'var(--blur-chrome)',
        WebkitBackdropFilter: 'var(--blur-chrome)', borderBottom: '1px solid var(--line-hairline)',
      }}>
        <div style={{ display: 'flex', gap: 8, alignItems: 'stretch' }}>
          <SearchField style={{ flex: 1, minWidth: 0 }} placeholder={t.search} value={q} onChange={(e) => setQ(e.target.value)} />
          <Button variant={chips.length ? 'primary' : 'quiet'} size="md" onClick={() => setSheet(true)}
            iconLeft={<Icon name="sliders-horizontal" size={14} />} style={{ flex: '0 0 auto', padding: '0 14px' }}>
            {chips.length ? String(chips.length) : t.filters}
          </Button>
        </div>
        {chips.length > 0 && (
          <div style={{ display: 'flex', gap: 8, marginTop: 10, overflowX: 'auto', paddingBottom: 2 }}>
            {chips.map((c) => (
              <Tag key={c.key + c.v} selected onRemove={() => toggle(c.key, c.v)} style={{ flex: '0 0 auto' }}>{c.label}</Tag>
            ))}
          </div>
        )}
      </div>

      <div style={{ padding: '16px 16px 32px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 10, font: 'var(--type-plate)', color: 'var(--text-muted)' }}>
          <span>{String(results.length).padStart(2, '0')} {t.results}</span>
          <span onClick={reset} style={{ color: 'var(--text-faint)', cursor: 'pointer', display: chips.length || q ? 'block' : 'none' }}>{t.reset}</span>
        </div>
        <Rule style={{ marginBottom: 16 }} />

        {results.length ? (
          <div style={{ display: 'grid', gap: 'var(--sp-5)' }}>
            {results.map((w) => (
              <ArtworkCard key={w.id} title={w.title} artist={AUTHORS[w.author].name} year={w.year}
                medium={w.genre} inventory={fmtSize(w)} ratio="4 / 3" contain={w.ratio}
                reserveTitleLines={0} onClick={() => onOpenWork(w.id)}
                style={{ padding: 0 }} />
            ))}
          </div>
        ) : (
          <EmptyState title={t.empty} body={t.emptyBody} action={<Button variant="gilded" size="sm" onClick={reset}>{t.reset}</Button>} style={{ padding: 'var(--sp-7) var(--sp-4)' }} />
        )}
      </div>

      <FilterSheet open={sheet} sel={sel} onToggle={toggle} onReset={reset} onClose={() => setSheet(false)} resultCount={results.length} />
    </div>
  );
}

Object.assign(window, { MobileCatalog });
