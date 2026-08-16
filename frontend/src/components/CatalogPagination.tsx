"use client";

import { Pagination } from "@ds/components/navigation/Pagination.jsx";
import { usePathname, useRouter } from "@/i18n/navigation";

/**
 * Постраничная навигация. Номер страницы живёт в URL, как и фильтры с поиском.
 * При единственной странице не рендерится вовсе.
 */
export function CatalogPagination({ page, pageCount }: { page: number; pageCount: number }) {
  const router = useRouter();
  const pathname = usePathname();

  if (pageCount <= 1) return null;

  const goTo = (next: number) => {
    const params = new URLSearchParams(window.location.search);
    if (next <= 1) {
      params.delete("page");
    } else {
      params.set("page", String(next));
    }
    const search = params.toString();
    router.push(search ? `${pathname}?${search}` : pathname);
  };

  return (
    <div
      className="catalog-pagination"
      style={{ display: "flex", justifyContent: "center", paddingTop: "var(--sp-6)" }}
    >
      <Pagination page={page} pages={pageCount} onChange={goTo} />
    </div>
  );
}
