"use client";

import { useLocale, useTranslations } from "next-intl";
import { NavBar } from "@ds/components/navigation/NavBar.jsx";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

/**
 * Шапка сайта. Компоненты дизайн-системы держат состояние наведения через
 * useState, поэтому граница клиента проходит здесь.
 */
export function SiteNav() {
  const t = useTranslations();
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const items = [
    { value: "catalog", label: t("nav.catalog") },
    { value: "authors", label: t("nav.authors") },
  ];

  return (
    <NavBar
      brand={t("site.title")}
      items={items}
      active={pathname.startsWith("/authors") ? "authors" : "catalog"}
      onNavigate={(value: string) => router.push(value === "authors" ? "/authors" : "/")}
      lang={locale.toUpperCase()}
      onLang={(next: string) => {
        const target = next.toLowerCase();
        if (routing.locales.includes(target as (typeof routing.locales)[number])) {
          // Тот же путь, другая локаль — next-intl подставит префикс сам.
          router.replace(pathname, { locale: target as (typeof routing.locales)[number] });
        }
      }}
    />
  );
}
