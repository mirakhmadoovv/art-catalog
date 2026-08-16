import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { ImageFrame } from "@ds/components/gallery/ImageFrame.jsx";
import { WallPlate } from "@ds/components/gallery/WallPlate.jsx";
import { ArtworkGrid } from "@/components/ArtworkGrid";
import { Link } from "@/i18n/navigation";
import {
  getArtwork,
  getArtworksByAuthor,
  imageRatio,
  imageUrl,
} from "@/lib/strapi";

export default async function WorkPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const [artwork, t] = await Promise.all([getArtwork(locale, slug), getTranslations()]);
  if (!artwork) notFound();

  const authorSlug = artwork.author?.slug;
  const siblings = authorSlug
    ? (await getArtworksByAuthor(locale, authorSlug)).filter(
        (item) => item.documentId !== artwork.documentId
      )
    : [];

  const size =
    artwork.height_cm && artwork.width_cm
      ? `${artwork.height_cm} × ${artwork.width_cm} ${t("work.cm")}`
      : undefined;

  return (
    <article style={{ display: "grid", gap: "var(--sp-10)" }}>
      {/* Раскладка в .work-layout: на узкой ширине колонки складываются,
          иначе картина ужимается до трети экрана. */}
      <div className="work-layout">
        <ImageFrame
          src={imageUrl(artwork.image) ?? undefined}
          alt={artwork.title}
          ratio="4 / 3"
          contain={imageRatio(artwork.image)}
          gild
        />

        <div style={{ display: "grid", gap: "var(--sp-6)" }}>
          {/* Пропсы medium и dimensions не используем намеренно: WallPlate
              подписывает их зашитыми по-русски «Техника» и «Размер», что на
              узбекской странице выглядело бы как смесь языков. Передаём те же
              данные через rows с подписями из словаря. */}
          {/* Обёртка, а не className на компоненте: WallPlate не пробрасывает
              лишние пропсы, className до разметки бы не доехал. */}
          <div className="wall-plate">
          <WallPlate
            title={artwork.title}
            artist={artwork.author?.name}
            rows={[
              ...(artwork.technique
                ? [{ label: t("work.technique"), value: artwork.technique.name }]
                : []),
              ...(size ? [{ label: t("work.size"), value: size }] : []),
              ...(artwork.painted_year
                ? [{ label: t("work.year"), value: String(artwork.painted_year) }]
                : []),
              ...(artwork.category
                ? [{ label: t("work.category"), value: artwork.category.name }]
                : []),
              ...(artwork.museum
                ? [{ label: t("work.museum"), value: artwork.museum.name }]
                : []),
              ...(artwork.museum?.city
                ? [{ label: t("work.city"), value: artwork.museum.city }]
                : []),
            ]}
          />
          </div>

          {artwork.description && (
            <div>
              <h2 style={{ marginBottom: "var(--sp-3)" }}>{t("work.description")}</h2>
              <p style={{ color: "var(--text-body)" }}>{artwork.description}</p>
            </div>
          )}

          {authorSlug && (
            <Link href={`/authors/${authorSlug}`}>{t("author.allWorks")}</Link>
          )}
        </div>
      </div>

      {siblings.length > 0 && (
        <section style={{ display: "grid", gap: "var(--sp-5)" }}>
          <h2>{t("work.otherWorks")}</h2>
          <ArtworkGrid artworks={siblings} />
        </section>
      )}
    </article>
  );
}
