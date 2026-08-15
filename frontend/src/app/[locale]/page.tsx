import { getTranslations, setRequestLocale } from "next-intl/server";

import { ArtworkGrid } from "@/components/ArtworkGrid";
import { FacetFilters } from "@/components/FacetFilters";
import { LocaleNotice } from "@/components/LocaleNotice";
import { getArtworks, getFacets, type ArtworkFilters } from "@/lib/strapi";

type SearchParams = Record<string, string | string[] | undefined>;

const one = (value: string | string[] | undefined) =>
  Array.isArray(value) ? value[0] : value;

export default async function CatalogPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<SearchParams>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const query = await searchParams;
  const filters: ArtworkFilters = {
    category: one(query.category),
    country: one(query.country),
    museum: one(query.museum),
    technique: one(query.technique),
  };

  const [artworks, facets, t] = await Promise.all([
    getArtworks(locale, filters),
    getFacets(locale),
    getTranslations(),
  ]);

  const filtered = Object.values(filters).some(Boolean);

  return (
    <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 220px) minmax(0, 1fr)", gap: "var(--sp-8)", alignItems: "start" }}>
      <FacetFilters facets={facets} active={filters} />

      <section style={{ display: "grid", gap: "var(--sp-6)" }}>
        <p style={{ font: "var(--type-plate)", color: "var(--text-muted)", margin: 0 }}>
          {t("catalog.results", { count: artworks.length })}
        </p>

        {artworks.length > 0 ? (
          <ArtworkGrid artworks={artworks} />
        ) : filtered ? (
          <div>
            <h2>{t("catalog.empty")}</h2>
            <p style={{ color: "var(--text-muted)" }}>{t("catalog.emptyBody")}</p>
          </div>
        ) : (
          <LocaleNotice />
        )}
      </section>
    </div>
  );
}
