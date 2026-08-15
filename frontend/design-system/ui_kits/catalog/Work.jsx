const { ImageFrame, WallPlate, Badge, Button, IconButton, Tooltip, Breadcrumb, Rule, ArtworkCard, Icon } = window.DesignSystem_9b75da || {};

function Work({ work, onOpenWork, onOpenAuthor, onCatalog }) {
  const t = T.UZ;
  const [saved, setSaved] = React.useState(false);
  const author = AUTHORS[work.author];
  const museum = MUSEUMS[work.museum];
  const more = WORKS.filter((w) => w.author === work.author && w.id !== work.id);

  return (
    <div style={{ maxWidth: 'var(--content-max)', margin: '0 auto', padding: 'var(--sp-6) var(--page-margin) var(--sp-9)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--sp-5)' }}>
        <Breadcrumb items={[{ label: t.catalog, onClick: onCatalog }, { label: author.name, onClick: () => onOpenAuthor(author.id) }, { label: String(work.year) }]} />
        <div style={{ display: 'flex', gap: 6 }}>
          <Tooltip label="Saqlash"><IconButton icon="bookmark" label="Saqlash" active={saved} onClick={() => setSaved(!saved)} /></Tooltip>
          <Tooltip label="Ulashish"><IconButton icon="share-2" label="Ulashish" /></Tooltip>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.5fr) minmax(0, 1fr)', gap: 'var(--sp-7)', alignItems: 'start' }}>
        <div>
          <div style={{ position: 'relative' }}>
            <ImageFrame src={work.image} alt={work.title} ratio="4 / 3" contain={work.ratio} />
            <div style={{ position: 'absolute', top: 20, left: 20 }}><Badge tone="brass">{work.genre}</Badge></div>
            <div style={{ position: 'absolute', right: 20, bottom: 20, display: 'flex', gap: 6 }}>
              <IconButton icon="zoom-in" label="Kattalashtirish" variant="solid" />
              <IconButton icon="maximize-2" label="To‘liq ekran" />
            </div>
          </div>
          <div style={{ marginTop: 'var(--sp-3)', display: 'flex', justifyContent: 'space-between', font: 'var(--type-plate)', color: 'var(--text-faint)' }}>
            <span>{fmtSize(work)} · {work.technique}</span>
            <span>{work.ratio.toFixed(2)} : 1</span>
          </div>
        </div>

        <div>
          <div style={{ font: 'var(--type-label)', textTransform: 'uppercase', letterSpacing: 'var(--ls-eyebrow)', color: 'var(--brass-400)' }}>{work.year}</div>
          <h1 style={{ margin: '16px 0 0', fontFamily: 'var(--font-display)', fontWeight: 'var(--fw-light)', fontSize: 'var(--fs-display-3)', lineHeight: 1.08, color: 'var(--text-display)', textWrap: 'pretty' }}>{work.title}</h1>
          <div onClick={() => onOpenAuthor(author.id)} style={{ marginTop: 12, display: 'inline-flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 'var(--fs-title-3)', color: 'var(--brass-300)', borderBottom: '1px solid var(--gild-line)' }}>
            {author.name}<Icon name="arrow-right" size={14} />
          </div>

          <p style={{ marginTop: 'var(--sp-5)', fontSize: 'var(--fs-body)', color: 'var(--text-body)' }}>{work.description}</p>

          <WallPlate
            rows={[
              { label: t.genre, value: work.genre },
              { label: t.technique, value: work.technique },
              { label: t.size, value: fmtSize(work) },
              { label: t.museum, value: museum.name },
              { label: t.city, value: work.city },
              { label: t.country, value: work.country },
            ]}
            style={{ marginTop: 'var(--sp-5)' }} />

          <div style={{ display: 'flex', gap: 'var(--sp-3)', marginTop: 'var(--sp-5)' }}>
            <Button variant="primary">Tasvir so‘rash</Button>
            <Button variant="gilded" iconLeft={<Icon name="quote" size={13} />}>Iqtibos</Button>
          </div>
        </div>
      </div>

      {more.length > 0 && (
        <>
          <Rule gilded style={{ margin: 'var(--sp-8) 0 var(--sp-6)' }} />
          <div style={{ font: 'var(--type-label)', textTransform: 'uppercase', letterSpacing: 'var(--ls-eyebrow)', color: 'var(--brass-400)', marginBottom: 'var(--sp-4)' }}>{t.allWorks}</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 'var(--sp-4)' }}>
            {more.map((w) => (
              <ArtworkCard key={w.id} title={w.title} artist={AUTHORS[w.author].name} year={w.year}
                medium={w.genre} inventory={fmtSize(w)} ratio="4 / 3" contain={w.ratio} onClick={() => onOpenWork(w.id)} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

Object.assign(window, { Work });
