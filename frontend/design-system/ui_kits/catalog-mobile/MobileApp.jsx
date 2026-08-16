const { LanguageSwitcher, IconButton, Rule } = window.DesignSystem_9b75da || {};

function MobileApp() {
  const t = T.UZ;
  const [lang, setLang] = React.useState('UZ');
  const [menu, setMenu] = React.useState(false);
  const [route, setRoute] = React.useState({ name: 'catalog' });
  const go = (r) => { setRoute(r); setMenu(false); window.scrollTo(0, 0); };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', overflowX: 'hidden' }}>
      <header style={{
        position: 'sticky', top: 0, zIndex: 'calc(var(--z-sticky) + 1)', height: 56, flex: '0 0 auto',
        display: 'flex', alignItems: 'center', gap: 12, padding: '0 12px 0 16px',
        background: 'rgba(11,9,7,.9)', backdropFilter: 'var(--blur-chrome)', WebkitBackdropFilter: 'var(--blur-chrome)',
        borderBottom: '1px solid var(--line-hairline)',
      }}>
        {route.name === 'catalog' ? (
          <IconButton icon="menu" label="Menyu" size="sm" variant="bare" onClick={() => setMenu(true)} />
        ) : (
          <IconButton icon="chevron-left" label="Orqaga" size="sm" variant="bare" onClick={() => go({ name: 'catalog' })} />
        )}
        <div onClick={() => go({ name: 'catalog' })} style={{
          flex: 1, fontFamily: 'var(--font-display)', fontSize: 'var(--fs-body-lg)', fontWeight: 'var(--fw-medium)',
          letterSpacing: '0.14em', color: 'var(--parchment-100)', cursor: 'pointer',
        }}>JONLI MUZEY</div>
        <LanguageSwitcher value={lang} onChange={setLang} variant="menu" />
      </header>

      {lang !== 'UZ' && (
        <div style={{ padding: '9px 16px', background: 'var(--oxblood-900)', borderBottom: '1px solid var(--oxblood-700)', font: 'var(--type-plate)', color: 'var(--parchment-300)' }}>
          {lang} lokali hali to‘ldirilmagan — matnlar uz lokalida.
        </div>
      )}

      <div style={{ flex: 1 }}>
        {route.name === 'catalog' && <MobileCatalog onOpenWork={(id) => go({ name: 'work', id })} onOpenAuthor={(id) => go({ name: 'author', id })} />}
        {route.name === 'work' && <MobileWork work={WORKS.find((w) => w.id === route.id)}
          onOpenWork={(id) => go({ name: 'work', id })} onOpenAuthor={(id) => go({ name: 'author', id })} onCatalog={() => go({ name: 'catalog' })} />}
        {route.name === 'author' && <MobileAuthor author={AUTHORS[route.id]}
          onOpenWork={(id) => go({ name: 'work', id })} onCatalog={() => go({ name: 'catalog' })} />}
      </div>

      {route.name === 'catalog' && (
        <footer style={{ borderTop: '1px solid var(--line-hairline)', background: 'var(--ink-1000)', padding: '24px 16px 28px' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--fs-body-lg)', letterSpacing: '0.14em', color: 'var(--parchment-100)' }}>JONLI MUZEY</div>
          <p style={{ margin: '10px 0 0', fontSize: 'var(--fs-body-sm)', color: 'var(--text-faint)' }}>
            To‘plamning raqamli katalogi. Ma’lumotlar Strapi’dan olinadi.
          </p>
        </footer>
      )}

      {menu && (
        <div style={{ position: 'fixed', top: 0, bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: 390, zIndex: 'var(--z-overlay)', background: 'var(--surface-overlay)', backdropFilter: 'var(--blur-overlay)', WebkitBackdropFilter: 'var(--blur-overlay)' }} onClick={() => setMenu(false)}>
          <nav onClick={(e) => e.stopPropagation()} style={{
            width: '82%', maxWidth: 320, height: '100%', padding: '18px 20px',
            background: 'var(--espresso-700)', backgroundImage: 'var(--texture-paper)',
            borderRight: '1px solid var(--gild-line)', boxShadow: 'var(--shadow-overlay)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 26 }}>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--fs-body-lg)', letterSpacing: '0.14em', color: 'var(--parchment-100)' }}>JONLI MUZEY</span>
              <IconButton icon="x" label="Yopish" size="sm" variant="bare" onClick={() => setMenu(false)} />
            </div>
            {[t.catalog, t.authors, t.museums, t.about].map((l, i) => (
              <div key={l} onClick={() => go({ name: 'catalog' })} style={{
                padding: '15px 0', borderTop: i ? '1px solid var(--line-hairline)' : 'none',
                fontFamily: 'var(--font-display)', fontSize: 'var(--fs-title-2)', fontWeight: 'var(--fw-light)',
                color: i === 0 ? 'var(--brass-300)' : 'var(--text-body)', cursor: 'pointer',
              }}>{l}</div>
            ))}
            <Rule gilded style={{ margin: '24px 0 16px' }} />
            <LanguageSwitcher value={lang} onChange={setLang} />
          </nav>
        </div>
      )}
    </div>
  );
}

Object.assign(window, { MobileApp });
