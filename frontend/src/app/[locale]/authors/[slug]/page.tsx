import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { ArtworkGrid } from "@/components/ArtworkGrid";
import { getArtworksByAuthor, getAuthor } from "@/lib/strapi";

export default async function AuthorPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const [author, works, t] = await Promise.all([
    getAuthor(locale, slug),
    getArtworksByAuthor(locale, slug),
    getTranslations(),
  ]);
  if (!author) notFound();

  return (
    <div style={{ display: "grid", gap: "var(--sp-8)" }}>
      <header style={{ display: "grid", gap: "var(--sp-3)", maxWidth: "var(--measure)" }}>
        <h1>{author.name}</h1>
        {author.country && (
          <div
            style={{
              font: "var(--type-plate)",
              textTransform: "uppercase",
              letterSpacing: "var(--ls-label)",
              color: "var(--text-faint)",
            }}
          >
            {author.country.name}
          </div>
        )}
        <p style={{ color: author.bio ? "var(--text-body)" : "var(--text-faint)" }}>
          {author.bio || t("author.noBio")}
        </p>
      </header>

      <section style={{ display: "grid", gap: "var(--sp-5)" }}>
        <h2>
          {t("author.works")} · {works.length}
        </h2>
        <ArtworkGrid artworks={works} />
      </section>
    </div>
  );
}
