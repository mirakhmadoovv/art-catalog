/**
 * Корневой layout намеренно пустой: `html` и `body` рендерит `[locale]/layout.tsx`,
 * потому что атрибут `lang` зависит от локали. Это рекомендованная схема next-intl.
 */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
