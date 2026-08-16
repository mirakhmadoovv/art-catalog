import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { ArtworkFilters, Facets } from "@/lib/strapi";

const GROUPS = ["category", "country", "museum", "technique"] as const;
type Group = (typeof GROUPS)[number];

/**
 * Ссылка на тот же каталог с переключённым одним фильтром.
 * Поисковый запрос сохраняется, номер страницы — намеренно нет: после смены
 * фильтра выборка другая, и старая страница может оказаться за пределами.
 */
function hrefWith(active: ArtworkFilters, group: Group, slug: string | null) {
  const next = new URLSearchParams();
  for (const key of GROUPS) {
    const value = active[key];
    if (value) next.set(key, value);
  }
  if (active.search) next.set("q", active.search);

  if (slug === null || active[group] === slug) {
    next.delete(group);
  } else {
    next.set(group, slug);
  }

  const query = next.toString();
  return query ? `/?${query}` : "/";
}

/**
 * Панель фасетов. Сделана обычными ссылками, а не клиентским состоянием:
 * фильтр живёт в URL, страница рендерится на сервере и работает без JS.
 *
 * Ниже 1024px рейка превращается в шторку (макет —
 * `design-system/ui_kits/catalog-mobile/FilterSheet.jsx`). Переключатель —
 * нативный `<details>`, а не React-состояние: иначе фильтры перестали бы
 * открываться с отключённым JS. Раскладка обеих раскладок — в responsive.css.
 */
export async function FacetFilters({
  facets,
  active,
}: {
  facets: Facets;
  active: ArtworkFilters;
}) {
  const t = await getTranslations();
  const chosen = GROUPS.filter((group) => active[group]).length;
  const hasAny = chosen > 0 || Boolean(active.search);

  return (
    <details className="facet-sheet">
      {/* На десктопе прячется, панель раскрыта всегда. */}
      <summary className="facet-sheet-summary">
        <span>
          {t("catalog.filters")}
          {chosen > 0 ? ` · ${chosen}` : ""}
        </span>
      </summary>

      <aside className="facet-sheet-panel" style={{ display: "grid", gap: "var(--sp-5)" }}>
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
        <h2 style={{ font: "var(--type-label)", letterSpacing: "var(--ls-label)", textTransform: "uppercase", color: "var(--text-muted)" }}>
          {t("catalog.filters")}
        </h2>
        {hasAny && (
          <Link href="/" style={{ font: "var(--type-label)", borderBottom: "none" }}>
            {t("catalog.reset")}
          </Link>
        )}
      </div>

      {GROUPS.map((group) => (
        <div key={group}>
          <div
            style={{
              font: "var(--type-plate)",
              textTransform: "uppercase",
              letterSpacing: "var(--ls-label)",
              color: "var(--text-faint)",
              marginBottom: "var(--sp-2)",
            }}
          >
            {t(`facets.${group}`)}
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--sp-2)" }}>
            {facets[group].map((item) => {
              const selected = active[group] === item.slug;
              return (
                <Link
                  key={item.documentId}
                  href={hrefWith(active, group, item.slug)}
                  style={{
                    font: "var(--type-label)",
                    padding: "var(--sp-1) var(--sp-3)",
                    border: `1px solid ${selected ? "var(--gild-line-strong)" : "var(--line-hairline)"}`,
                    background: selected ? "var(--surface-raised)" : "transparent",
                    color: selected ? "var(--text-accent)" : "var(--text-muted)",
                  }}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>
        </div>
      ))}
      </aside>
    </details>
  );
}
