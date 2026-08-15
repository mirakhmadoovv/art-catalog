const { ArtworkCard, Breadcrumb, Rule, Badge, IconButton } = window.DesignSystem_9b75da || {};

function Author({ author, onOpenWork, onCatalog }) {
  const t = T.UZ;
  const works = WORKS.filter((w) => w.author === author.id);
  const years = works.map((w) => w.year);
  const museums = [...new Set(works.map((w) => w.museum))];

  return (
    <div style={{ maxWidth: 'var(--content-max)', margin: '0 auto', padding: 'var(--sp-6) var(--page-margin) var(--sp-9)' }}>
      <Breadcrumb items={[{ label: t.catalog, onClick: onCatalog }, { label: t.authors, onClick: onCatalog }, { label: author.name }]} style={{ marginBottom: 'var(--sp-6)' }} />

      <header style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.4fr) minmax(0, 1fr)', gap: 'var(--sp-7)', alignItems: 'end', paddingBottom: 'var(--sp-6)' }}>
        <div>
          <div style={{ font: 'var(--type-label)', textTransform: 'uppercase', letterSpacing: 'var(--ls-eyebrow)', color: 'var(--brass-400)' }}>{author.country}</div>
          <h1 style={{ margin: '18px 0 0', fontFamily: 'var(--font-display)', fontWeight: 'var(--fw-light)', fontSize: 'var(--fs-display-2)', lineHeight: 1.04, color: 'var(--text-display)' }}>{author.name}</h1>
          <div style={{ marginTop: 10, font: 'var(--type-plate)', color: 'var(--text-muted)' }}>{author.dates}</div>
        </div>
        <p style={{ margin: 0, fontSize: 'var(--fs-body)', color: 'var(--text-muted)' }}>{author.note}</p>
      </header>

      <div style={{ display: 'flex', gap: 'var(--sp-6)', padding: 'var(--sp-4) 0', borderTop: '1px solid var(--line-hairline)', borderBottom: '1px solid var(--line-hairline)', font: 'var(--type-plate)', color: 'var(--text-faint)' }}>
        <span>{String(works.length).padStart(2, '0')} {t.results}</span>
        <span>{Math.min(...years)}–{Math.max(...years)}</span>
        <span>{museums.map((m) => MUSEUMS[m].name).join(' · ')}</span>
      </div>

      <div style={{ font: 'var(--type-label)', textTransform: 'uppercase', letterSpacing: 'var(--ls-eyebrow)', color: 'var(--brass-400)', margin: 'var(--sp-6) 0 var(--sp-4)' }}>{t.works}</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 'var(--sp-4)' }}>
        {works.map((w) => (
          <ArtworkCard key={w.id} title={w.title} artist={MUSEUMS[w.museum].name} year={w.year}
            medium={w.technique} inventory={fmtSize(w)} ratio="4 / 3" contain={w.ratio}
            badge={<Badge tone="neutral">{w.genre}</Badge>}
            onClick={() => onOpenWork(w.id)} />
        ))}
      </div>
    </div>
  );
}

Object.assign(window, { Author });
