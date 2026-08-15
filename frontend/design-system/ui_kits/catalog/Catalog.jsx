const { SearchField, Select, Checkbox, Tag, Button, IconButton, ArtworkCard, Rule, EmptyState, Breadcrumb } = window.DesignSystem_9b75da || {};

function Catalog({ onOpenWork, onOpenAuthor }) {
  const t = T.UZ;
  const [sel, setSel] = React.useState({ genre: [], country: [], museum: [], technique: [] });
  const [q, setQ] = React.useState('');

  const toggle = (key, v) => setSel((s) => ({ ...s, [key]: s[key].includes(v) ? s[key].filter((x) => x !== v) : [...s[key], v] }));
  const reset = () => { setSel({ genre: [], country: [], museum: [], technique: [] }); setQ(''); };

  const match = (w) => FACETS.every((f) => !sel[f.key].length || sel[f.key].includes(w[f.key]))
    && (!q || `${w.title} ${AUTHORS[w.author].name} ${MUSEUMS[w.museum].name}`.toLowerCase().includes(q.toLowerCase()));
  const results = WORKS.filter(match);
  const countFor = (key, v) => WORKS.filter((w) => w[key] === v && FACETS.every((f) => f.key === key || !sel[f.key].length || sel[f.key].includes(w[f.key]))).length;
  const chips = FACETS.flatMap((f) => sel[f.key].map((v) => ({ key: f.key, v, label: f.labelOf ? f.labelOf(v) : v })));

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'var(--rail-w) minmax(0, 1fr)', maxWidth: 'var(--content-max)', margin: '0 auto', minHeight: '100%' }}>
      <aside style={{ borderRight: '1px solid var(--line-hairline)', padding: 'var(--sp-6) var(--sp-5) var(--sp-8)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 'var(--sp-5)' }}>
          <span style={{ font: 'var(--type-label)', textTransform: 'uppercase', letterSpacing: 'var(--ls-eyebrow)', color: 'var(--brass-400)' }}>{t.filters}</span>
          <span onClick={reset} style={{ font: 'var(--type-plate)', color: 'var(--text-faint)', cursor: 'pointer' }}>{t.reset}</span>
        </div>
        {FACETS.map((f, i) => (
          <div key={f.key} style={{ paddingBottom: 'var(--sp-5)', marginBottom: 'var(--sp-5)', borderBottom: i === FACETS.length - 1 ? 'none' : '1px solid var(--line-hairline)' }}>
            <div style={{ font: 'var(--type-label)', textTransform: 'uppercase', letterSpacing: 'var(--ls-label)', color: 'var(--text-faint)', marginBottom: 'var(--sp-3)' }}>{f.label}</div>
            {f.values.map((v) => (
              <Checkbox key={v} label={f.labelOf ? f.labelOf(v) : v} count={countFor(f.key, v)}
                checked={sel[f.key].includes(v)} onChange={() => toggle(f.key, v)} />
            ))}
          </div>
        ))}
      </aside>

      <main style={{ padding: 'var(--sp-6) var(--page-margin) var(--sp-8) var(--sp-6)' }}>
        <Breadcrumb items={[{ label: t.catalog }]} style={{ marginBottom: 'var(--sp-4)' }} />
        <div style={{ display: 'flex', gap: 'var(--sp-4)', alignItems: 'flex-end', marginBottom: 'var(--sp-5)' }}>
          <SearchField style={{ flex: 1 }} placeholder={t.search} value={q} onChange={(e) => setQ(e.target.value)} />
          <Select style={{ width: 200 }} options={t.sortOpts} />
          <div style={{ display: 'flex', gap: 4, paddingBottom: 1 }}>
            <IconButton icon="layout-grid" label="Grid" active />
            <IconButton icon="list" label="List" />
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', minHeight: 32, marginBottom: 'var(--sp-4)' }}>
          <span style={{ font: 'var(--type-plate)', color: 'var(--text-muted)' }}>{String(results.length).padStart(2, '0')} {t.results}</span>
          {chips.map((c) => <Tag key={c.key + c.v} selected onRemove={() => toggle(c.key, c.v)}>{c.label}</Tag>)}
        </div>
        <Rule style={{ marginBottom: 'var(--sp-5)' }} />

        {results.length ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 'var(--sp-4)' }}>
            {results.map((w) => (
              <ArtworkCard key={w.id} title={w.title} artist={AUTHORS[w.author].name} year={w.year}
                medium={w.genre} inventory={fmtSize(w)} ratio="4 / 3" contain={w.ratio}
                actions={<IconButton icon="user" label={AUTHORS[w.author].name} size="sm"
                  onClick={(e) => { e.stopPropagation(); onOpenAuthor(w.author); }} />}
                onClick={() => onOpenWork(w.id)} />
            ))}
          </div>
        ) : (
          <EmptyState title={t.empty} body={t.emptyBody} action={<Button variant="gilded" size="sm" onClick={reset}>{t.reset}</Button>} />
        )}
      </main>
    </div>
  );
}

Object.assign(window, { Catalog });
