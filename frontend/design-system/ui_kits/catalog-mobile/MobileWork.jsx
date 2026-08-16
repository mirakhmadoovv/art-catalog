const { ImageFrame, WallPlate, Badge, Button, IconButton, Breadcrumb, Rule, ArtworkCard, Icon } = window.DesignSystem_9b75da || {};

function MobileWork({ work, onOpenWork, onOpenAuthor, onCatalog }) {
  const t = T.UZ;
  const [saved, setSaved] = React.useState(false);
  const author = AUTHORS[work.author];
  const museum = MUSEUMS[work.museum];
  const more = WORKS.filter((w) => w.author === work.author && w.id !== work.id);

  return (
    <div style={{ paddingBottom: 84 }}>
      <div style={{ padding: '14px 16px 12px' }}>
        <Breadcrumb items={[{ label: t.catalog, onClick: onCatalog }, { label: author.name, onClick: () => onOpenAuthor(author.id) }]} />
      </div>

      <div style={{ position: 'relative', padding: '0 16px' }}>
        <ImageFrame src={work.image} alt={work.title} ratio="4 / 3" contain={work.ratio} />
        <div style={{ position: 'absolute', top: 14, left: 30 }}><Badge tone="brass">{work.genre}</Badge></div>
        <div style={{ position: 'absolute', right: 30, bottom: 14, display: 'flex', gap: 6 }}>
          <IconButton icon="zoom-in" label="Kattalashtirish" variant="solid" />
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 16px 0', font: 'var(--type-plate)', color: 'var(--text-faint)' }}>
        <span>{fmtSize(work)}</span><span>{work.ratio.toFixed(2)} : 1</span>
      </div>

      <div style={{ padding: '22px 16px 0' }}>
        <div style={{ font: 'var(--type-label)', textTransform: 'uppercase', letterSpacing: 'var(--ls-eyebrow)', color: 'var(--brass-400)' }}>{work.year}</div>
        <h1 style={{ margin: '12px 0 0', fontFamily: 'var(--font-display)', fontWeight: 'var(--fw-light)', fontSize: 'var(--fs-title-1)', lineHeight: 1.1, color: 'var(--text-display)', textWrap: 'pretty' }}>{work.title}</h1>
        <div onClick={() => onOpenAuthor(author.id)} style={{ marginTop: 12, display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 0', cursor: 'pointer', fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 'var(--fs-body-lg)', color: 'var(--brass-300)', borderBottom: '1px solid var(--gild-line)' }}>
          {author.name}<Icon name="arrow-right" size={13} />
        </div>

        <p style={{ marginTop: 18, fontSize: 'var(--fs-body)', color: 'var(--text-body)' }}>{work.description}</p>

        <WallPlate dense style={{ marginTop: 4 }}
          rows={[
            { label: t.genre, value: work.genre },
            { label: t.technique, value: work.technique },
            { label: t.size, value: fmtSize(work) },
            { label: t.museum, value: museum.name },
            { label: t.city, value: work.city },
            { label: t.country, value: work.country },
          ]} />
      </div>

      {more.length > 0 && (
        <div style={{ padding: '28px 16px 0' }}>
          <Rule gilded style={{ marginBottom: 20 }} />
          <div style={{ font: 'var(--type-label)', textTransform: 'uppercase', letterSpacing: 'var(--ls-eyebrow)', color: 'var(--brass-400)', marginBottom: 14 }}>{t.allWorks}</div>
          <div style={{ display: 'flex', gap: 14, overflowX: 'auto', paddingBottom: 4 }}>
            {more.map((w) => (
              <ArtworkCard key={w.id} title={w.title} artist={String(w.year)} medium={w.genre}
                ratio="4 / 3" contain={w.ratio} reserveTitleLines={2}
                onClick={() => onOpenWork(w.id)} style={{ padding: 0, flex: '0 0 62%' }} />
            ))}
          </div>
        </div>
      )}

      <div style={{
        position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: 390,
        zIndex: 'var(--z-sticky)',
        display: 'flex', gap: 10, padding: '12px 16px',
        background: 'rgba(7,5,4,.94)', backdropFilter: 'var(--blur-chrome)', WebkitBackdropFilter: 'var(--blur-chrome)',
        borderTop: '1px solid var(--line-hairline)',
      }}>
        <Button variant="primary" size="lg" fullWidth>Tasvir so‘rash</Button>
        <IconButton icon="bookmark" label="Saqlash" size="lg" active={saved} onClick={() => setSaved(!saved)} />
        <IconButton icon="share-2" label="Ulashish" size="lg" />
      </div>
    </div>
  );
}

Object.assign(window, { MobileWork });
