"use client";

import { useLocale, useTranslations } from "next-intl";
import { NavBar } from "@ds/components/navigation/NavBar.jsx";
import { LanguageSwitcher } from "@ds/components/navigation/LanguageSwitcher.jsx";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

/**
 * Шапка сайта. Компоненты дизайн-системы держат состояние наведения через
 * useState, поэтому граница клиента проходит здесь.
 *
 * Шапок две, и рендерятся обе — какую показать, решает CSS (.site-nav-desktop
 * и .site-nav-mobile в responsive.css). Определять ширину через matchMedia
 * нельзя: разметка собирается на сервере, где вьюпорта нет, и расхождение
 * вылезло бы при гидрации.
 *
 * Почему на телефоне не NavBar. Он складывает в один ряд бренд без переносов,
 * разделы, переключатель языка тремя кнопками и лупу — минимум 617px против
 * 375px доступных. Ужать отступами не выходит: части дают ~530px даже после.
 * Правится это только в Claude Design, а выгрузка мобильную шапку отдала
 * отдельным прототипом (ui_kits/catalog-mobile/MobileApp.jsx) — его и повторяем.
 *
 * Разделы уехали в выдвижное меню, как в макете. Сначала я попробовал оставить
 * их в ряду — их всего два, — но замер показал, почему прототип так не делает:
 * на бренд оставалось 88px и он обрезался многоточием. Обрезать логотип
 * дизайн-система запрещает так же, как заголовки.
 *
 * Меню — тоже нативный `<details>`, без состояния: с отключённым JS иначе
 * пропала бы вся навигация. Панель начинается под шапкой, поэтому кнопка
 * остаётся видимой и вторым нажатием закрывает меню.
 *
 * Бургер нарисован тремя полосками, а не взят из `Icon`: тот грузит каждый
 * глиф с unpkg.com в рантайме, и недоступность CDN оставила бы сайт вообще
 * без навигации.
 */
export function SiteNav() {
  const t = useTranslations();
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const onAuthors = pathname.startsWith("/authors");

  const items = [
    { value: "catalog", label: t("nav.catalog") },
    { value: "authors", label: t("nav.authors") },
  ];

  const switchLocale = (next: string) => {
    const target = next.toLowerCase();
    if (routing.locales.includes(target as (typeof routing.locales)[number])) {
      // Тот же путь, другая локаль — next-intl подставит префикс сам.
      router.replace(pathname, { locale: target as (typeof routing.locales)[number] });
    }
  };

  return (
    <>
      <div className="site-nav-desktop">
        <NavBar
          brand={t("site.title")}
          items={items}
          active={onAuthors ? "authors" : "catalog"}
          onNavigate={(value: string) => router.push(value === "authors" ? "/authors" : "/")}
          lang={locale.toUpperCase()}
          onLang={switchLocale}
        />
      </div>

      <details className="site-nav-mobile">
        <summary className="site-nav-mobile-bar">
          <span className="site-nav-burger" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>

          <span
            style={{
              flex: 1,
              fontFamily: "var(--font-display)",
              fontSize: "var(--fs-body-lg)",
              fontWeight: "var(--fw-medium)",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "var(--parchment-100)",
              whiteSpace: "nowrap",
            }}
          >
            {t("site.title")}
          </span>
        </summary>

        <nav className="site-nav-drawer">
          {[
            { href: "/", label: t("nav.catalog"), on: !onAuthors },
            { href: "/authors", label: t("nav.authors"), on: onAuthors },
          ].map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              style={{
                display: "block",
                padding: "15px 0",
                borderTop: index ? "1px solid var(--line-hairline)" : "none",
                borderBottom: "none",
                fontFamily: "var(--font-display)",
                fontSize: "var(--fs-title-2)",
                fontWeight: "var(--fw-light)",
                color: item.on ? "var(--brass-300)" : "var(--text-body)",
              }}
            >
              {item.label}
            </Link>
          ))}

          {/* Вариант menu, а не inline: три кнопки языка в ряд забирают 125px,
              которых на телефоне нет. Компонент это предусматривает сам. */}
          <LanguageSwitcher
            value={locale.toUpperCase()}
            onChange={switchLocale}
            variant="menu"
            style={{ marginTop: "var(--sp-6)" }}
          />
        </nav>
      </details>
    </>
  );
}
