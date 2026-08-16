const { ArtworkCard, Breadcrumb, Badge } = window.DesignSystem_9b75da || {};

function MobileAuthor({ author, onOpenWork, onCatalog }) {
  const t = T.UZ;
  const works = WORKS.filter((w) => w.author === author.id);
  const years = works.map((w) => w.year);

  return (
    <div style={{ padding: '14px 16px 32px' }}>
      <Breadcrumb items={[{ label: t.catalog, onClick: onCatalog }, { label: t.authors, onClick: onCatalog }]} />

      <div style={{ font: 'var(--type-label)', textTransform: 'uppercase', letterSpacing: 'var(--ls-eyebrow)', color: 'var(--brass-400)', marginTop: 24 }}>{author.country}</div>
      <h1 style={{ margin: '12px 0 0', fontFamily: 'var(--font-display)', fontWeight: 'var(--fw-light)', fontSize: 'var(--fs-display-3)', lineHeight: 1.06, color: 'var(--text-display)' }}>{author.name}</h1>
      <div style={{ marginTop: 8, font: 'var(--type-plate)', color: 'var(--text-muted)' }}>{author.dates}</div>
      <p style={{ marginTop: 16, fontSize: 'var(--fs-body-sm)', color: 'var(--text-muted)' }}>{author.note}</p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px var(--sp-5)', padding: '12px 0', borderTop: '1px solid var(--line-hairline)', borderBottom: '1px solid var(--line-hairline)', font: 'var(--type-plate)', color: 'var(--text-faint)' }}>
        <span>{String(works.length).padStart(2, '0')} {t.results}</span>
        <span>{Math.min(...years)}–{Math.max(...years)}</span>
      </div>

      <div style={{ font: 'var(--type-label)', textTransform: 'uppercase', letterSpacing: 'var(--ls-eyebrow)', color: 'var(--brass-400)', margin: '24px 0 14px' }}>{t.works}</div>
      <div style={{ display: 'grid', gap: 'var(--sp-5)' }}>
        {works.map((w) => (
          <ArtworkCard key={w.id} title={w.title} artist={MUSEUMS[w.museum].name} year={w.year}
            medium={w.technique} inventory={fmtSize(w)} ratio="4 / 3" contain={w.ratio}
            reserveTitleLines={0} badge={<Badge tone="neutral">{w.genre}</Badge>}
            onClick={() => onOpenWork(w.id)} style={{ padding: 0 }} />
        ))}
      </div>
    </div>
  );
}

Object.assign(window, { MobileAuthor });
