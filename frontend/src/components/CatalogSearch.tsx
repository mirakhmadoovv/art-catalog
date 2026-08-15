"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { SearchField } from "@ds/components/forms/SearchField.jsx";
import { usePathname, useRouter } from "@/i18n/navigation";

/**
 * Поиск по каталогу. Запрос уходит в URL (?q=...), а не остаётся в состоянии:
 * ссылкой на результат можно поделиться, и она переживает перезагрузку.
 * Поиск идёт по названию работы, имени автора и названию музея.
 */
export function CatalogSearch({ initialValue }: { initialValue: string }) {
  const t = useTranslations("catalog");
  const router = useRouter();
  const pathname = usePathname();
  const [value, setValue] = useState(initialValue);

  const submit = (next: string) => {
    const params = new URLSearchParams(window.location.search);
    const query = next.trim();
    if (query) {
      params.set("q", query);
    } else {
      params.delete("q");
    }
    // Новый запрос — всегда с первой страницы, иначе можно попасть на пустую.
    params.delete("page");
    const search = params.toString();
    router.push(search ? `${pathname}?${search}` : pathname);
  };

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        // Значение читаем из самой формы, а не из состояния: так поиск не
        // зависит от того, дошёл ли onChange (автозаполнение, вставка,
        // программный ввод меняют value в обход React).
        const entered = new FormData(event.currentTarget).get("q");
        submit(typeof entered === "string" ? entered : "");
      }}
      role="search"
    >
      <SearchField
        name="q"
        value={value}
        placeholder={t("searchPlaceholder")}
        aria-label={t("searchPlaceholder")}
        onChange={(event: React.ChangeEvent<HTMLInputElement>) => setValue(event.target.value)}
      />
    </form>
  );
}
