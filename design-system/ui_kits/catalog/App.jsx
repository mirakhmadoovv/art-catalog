const { NavBar, LanguageSwitcher } = window.DesignSystem_9b75da || {};

function App() {
  const t = T.UZ;
  const [lang, setLang] = React.useState('UZ');
  const [route, setRoute] = React.useState({ name: 'catalog' });
  const go = (r) => { setRoute(r); window.scrollTo(0, 0); };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <NavBar brand="JONLI MUZEY" lang={lang} onLang={setLang}
        active={route.name === 'catalog' ? 'catalog' : route.name === 'author' ? 'authors' : 'catalog'}
        onNavigate={() => go({ name: 'catalog' })}
        items={[{ value: 'catalog', label: t.catalog }, { value: 'authors', label: t.authors },
                { value: 'museums', label: t.museums }, { value: 'about', label: t.about }]} />

      {lang !== 'UZ' && (
        <div style={{ padding: '10px var(--page-margin)', background: 'var(--oxblood-900)', borderBottom: '1px solid var(--oxblood-700)', font: 'var(--type-plate)', color: 'var(--parchment-300)' }}>
          {lang} lokali hali Strapi’da to‘ldirilmagan — matnlar uz lokalida ko‘rsatilmoqda.
        </div>
      )}

      <div style={{ flex: 1 }}>
        {route.name === 'catalog' && (
          <Catalog onOpenWork={(id) => go({ name: 'work', id })} onOpenAuthor={(id) => go({ name: 'author', id })} />
        )}
        {route.name === 'work' && (
          <Work work={WORKS.find((w) => w.id === route.id)}
            onOpenWork={(id) => go({ name: 'work', id })}
            onOpenAuthor={(id) => go({ name: 'author', id })}
            onCatalog={() => go({ name: 'catalog' })} />
        )}
        {route.name === 'author' && (
          <Author author={AUTHORS[route.id]}
            onOpenWork={(id) => go({ name: 'work', id })}
            onCatalog={() => go({ name: 'catalog' })} />
        )}
      </div>

      <Footer lang={lang} setLang={setLang} />
    </div>
  );
}

function Footer({ lang, setLang }) {
  const t = T.UZ;
  return (
    <footer style={{ borderTop: '1px solid var(--line-hairline)', background: 'var(--ink-1000)', padding: 'var(--sp-7) var(--page-margin)' }}>
      <div style={{ maxWidth: 'var(--content-max)', margin: '0 auto', display: 'grid', gridTemplateColumns: 'minmax(0, 2fr) 1fr 1fr auto', gap: 'var(--sp-6)' }}>
        <div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--fs-title-3)', letterSpacing: '0.16em', color: 'var(--parchment-100)' }}>JONLI MUZEY</div>
          <p style={{ marginTop: 'var(--sp-3)', maxWidth: '40ch', fontSize: 'var(--fs-body-sm)', color: 'var(--text-faint)' }}>
            To‘plamning raqamli katalogi. Ma’lumotlar Strapi’dan olinadi va uz / ru / en lokallarida yuritiladi.
          </p>
        </div>
        {[[t.catalog, [t.catalog, t.authors, t.museums]], [t.about, ['API', 'Huquqlar', 'Aloqa']]].map(([head, links]) => (
          <div key={head}>
            <div style={{ font: 'var(--type-label)', textTransform: 'uppercase', letterSpacing: 'var(--ls-label)', color: 'var(--text-faint)', marginBottom: 'var(--sp-3)' }}>{head}</div>
            {links.map((l) => <div key={l} style={{ padding: '4px 0', fontSize: 'var(--fs-body-sm)', color: 'var(--text-muted)', cursor: 'pointer' }}>{l}</div>)}
          </div>
        ))}
        <LanguageSwitcher value={lang} onChange={setLang} variant="menu" style={{ alignSelf: 'start' }} />
      </div>
    </footer>
  );
}

Object.assign(window, { App, Footer });
