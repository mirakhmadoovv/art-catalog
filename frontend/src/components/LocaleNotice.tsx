import { getTranslations } from "next-intl/server";

/**
 * Контент пока наполняется только на узбекском, поэтому на ru/en каталог
 * пуст. Показываем честное объяснение вместо пустой сетки.
 */
export async function LocaleNotice() {
  const t = await getTranslations("localeNotice");

  return (
    <div
      style={{
        border: "1px solid var(--line-hairline)",
        background: "var(--surface-raised)",
        padding: "var(--sp-6)",
      }}
    >
      <h2 style={{ marginBottom: "var(--sp-3)" }}>{t("title")}</h2>
      <p style={{ color: "var(--text-muted)", margin: 0 }}>{t("body")}</p>
    </div>
  );
}
