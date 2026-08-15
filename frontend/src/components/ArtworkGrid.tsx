"use client";

import { ArtworkCard } from "@ds/components/gallery/ArtworkCard.jsx";
import { Link } from "@/i18n/navigation";
import { imageRatio, imageUrl, type Artwork } from "@/lib/strapi";

/**
 * Сетка работ. Все рамки одной формы (4/3), каждая работа вписана внутрь по
 * своим пропорциям — так ряды выравниваются, хотя набор идёт от 0.79:1 до 1.70:1.
 * Ломать это правило нельзя, иначе сетка поедет.
 */
export function ArtworkGrid({ artworks }: { artworks: Artwork[] }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
        gap: "var(--sp-6)",
      }}
    >
      {artworks.map((artwork) => (
        <Link
          key={artwork.documentId}
          href={`/works/${artwork.slug}`}
          style={{ borderBottom: "none", color: "inherit" }}
        >
          <ArtworkCard
            title={artwork.title}
            artist={artwork.author?.name}
            year={artwork.painted_year ?? undefined}
            medium={artwork.technique?.name}
            image={imageUrl(artwork.image) ?? undefined}
            ratio="4 / 3"
            contain={imageRatio(artwork.image)}
            style={{ cursor: "pointer", height: "100%" }}
          />
        </Link>
      ))}
    </div>
  );
}
