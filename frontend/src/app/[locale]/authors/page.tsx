import { getTranslations, setRequestLocale } from "next-intl/server";

import { LocaleNotice } from "@/components/LocaleNotice";
import { Link } from "@/i18n/navigation";
import { getAuthors } from "@/lib/strapi";

export default async function AuthorsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const [authors, t] = await Promise.all([getAuthors(locale), getTranslations()]);

  if (authors.length === 0) {
    return <LocaleNotice />;
  }

  return (
    <div style={{ display: "grid", gap: "var(--sp-6)" }}>
      <h1>{t("nav.authors")}</h1>
      <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "var(--sp-5)" }}>
        {authors.map((author) => (
          <li key={author.documentId} style={{ borderTop: "1px solid var(--line-hairline)", paddingTop: "var(--sp-4)" }}>
            <Link href={`/authors/${author.slug}`} style={{ font: "var(--type-title)", borderBottom: "none" }}>
              {author.name}
            </Link>
            {author.country && (
              <div style={{ font: "var(--type-plate)", color: "var(--text-faint)", textTransform: "uppercase" }}>
                {author.country.name}
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
