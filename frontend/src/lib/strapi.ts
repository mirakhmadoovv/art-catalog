/**
 * Доступ к Strapi. Все запросы идут с сервера (серверные компоненты), поэтому
 * CORS ни при чём — браузер ходит к Strapi только за картинками.
 *
 * Две ловушки, на которых легко потерять время:
 *  - без явного `populate` связи и изображение приходят пустыми;
 *  - без `locale` Strapi отдаёт дефолтную локаль `en`, а она у нас не заполнена.
 * Поэтому и то и другое проставляется здесь принудительно.
 */

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL ?? "http://localhost:1337";

export type StrapiImage = {
  url: string;
  width: number;
  height: number;
  alternativeText: string | null;
};

export type Reference = {
  documentId: string;
  name: string;
  slug: string | null;
};

export type Museum = Reference & { city: string | null };
export type Author = Reference & {
  bio: string | null;
  country: Reference | null;
};

export type Artwork = {
  documentId: string;
  title: string;
  slug: string | null;
  description: string | null;
  painted_year: number | null;
  height_cm: number | null;
  width_cm: number | null;
  image: StrapiImage | null;
  author: Author | null;
  museum: Museum | null;
  category: Reference | null;
  technique: Reference | null;
};

export type Facets = {
  category: Reference[];
  country: Reference[];
  museum: Reference[];
  technique: Reference[];
};

/** Фильтры витрины — значения это слаги справочников. */
export type ArtworkFilters = {
  category?: string;
  country?: string;
  museum?: string;
  technique?: string;
  /** Подстрока: ищется в названии работы, имени автора и названии музея. */
  search?: string;
};

export type Paginated<T> = {
  items: T[];
  page: number;
  pageCount: number;
  total: number;
};

/** Сколько работ на странице каталога. */
export const PAGE_SIZE = 12;

/** Абсолютный адрес картинки: Strapi отдаёт url относительным. */
export function imageUrl(image: StrapiImage | null): string | null {
  if (!image?.url) return null;
  return image.url.startsWith("http") ? image.url : `${STRAPI_URL}${image.url}`;
}

/** Пропорция работы (ширина / высота) — нужна рамке дизайн-системы. */
export function imageRatio(image: StrapiImage | null): number | undefined {
  if (!image?.width || !image?.height) return undefined;
  return image.width / image.height;
}

const ARTWORK_POPULATE: Record<string, string> = {
  "populate[author][populate][country]": "true",
  "populate[museum]": "true",
  "populate[category]": "true",
  "populate[technique]": "true",
  "populate[image]": "true",
};

type StrapiMeta = {
  pagination?: { page: number; pageCount: number; total: number };
};

async function fetchRaw<T>(
  path: string,
  params: Record<string, string>
): Promise<{ data: T; meta: StrapiMeta }> {
  const query = new URLSearchParams(params).toString();
  const url = `${STRAPI_URL}/api/${path}?${query}`;

  // no-store, пока идёт разработка: контент меняется в админке и хочется видеть
  // это сразу. Для продакшена заменить на { next: { revalidate: 60 } }.
  const response = await fetch(url, { cache: "no-store" });

  if (!response.ok) {
    throw new Error(
      `Strapi ответил ${response.status} на ${path}. ` +
        `Проверь, что контейнер поднят (docker compose ps) и публичной роли выданы права на чтение.`
    );
  }

  return (await response.json()) as { data: T; meta: StrapiMeta };
}

async function fetchStrapi<T>(path: string, params: Record<string, string>): Promise<T> {
  const { data } = await fetchRaw<T>(path, params);
  return data;
}

export async function getArtworks(
  locale: string,
  filters: ArtworkFilters = {},
  page = 1
): Promise<Paginated<Artwork>> {
  const params: Record<string, string> = {
    locale,
    // Порядок первой страницы задаётся из админки полем `featured_rank`:
    // 1 — первая работа, 2 — вторая и так далее, пустое поле — «не выделена».
    // Направление `asc` выбрано не для красоты: в Postgres при ASC пустые
    // значения уходят в конец сами, поэтому неотмеченные работы не всплывают
    // наверх и их не нужно заполнять нулями (а ноль в нелокализуемом поле
    // Strapi к тому же не разносит по локалям — см. CLAUDE.md).
    // Два поля — только раздельными `sort[0]`/`sort[1]`: перечисление через
    // запятую в одном `sort` Strapi 5 отвергает четырёхсотым.
    "sort[0]": "featured_rank:asc",
    "sort[1]": "painted_year:asc",
    "pagination[page]": String(Math.max(1, page)),
    "pagination[pageSize]": String(PAGE_SIZE),
    ...ARTWORK_POPULATE,
  };

  if (filters.category) params["filters[category][slug][$eq]"] = filters.category;
  if (filters.museum) params["filters[museum][slug][$eq]"] = filters.museum;
  if (filters.technique) params["filters[technique][slug][$eq]"] = filters.technique;
  // Страна привязана к автору, а не к работе — фильтруем через связь.
  if (filters.country) params["filters[author][country][slug][$eq]"] = filters.country;

  // Поиск: одна подстрока по трём полям сразу. $or — массив условий, каждое
  // со своим индексом; регистронезависимое совпадение даёт $containsi.
  const search = filters.search?.trim();
  if (search) {
    params["filters[$or][0][title][$containsi]"] = search;
    params["filters[$or][1][author][name][$containsi]"] = search;
    params["filters[$or][2][museum][name][$containsi]"] = search;
  }

  const { data, meta } = await fetchRaw<Artwork[]>("artworks", params);
  return {
    items: data,
    page: meta.pagination?.page ?? 1,
    pageCount: meta.pagination?.pageCount ?? 1,
    total: meta.pagination?.total ?? data.length,
  };
}

export async function getArtwork(locale: string, slug: string): Promise<Artwork | null> {
  const data = await fetchStrapi<Artwork[]>("artworks", {
    locale,
    "filters[slug][$eq]": slug,
    ...ARTWORK_POPULATE,
  });
  return data[0] ?? null;
}

export async function getAuthors(locale: string): Promise<Author[]> {
  return fetchStrapi<Author[]>("authors", {
    locale,
    sort: "name:asc",
    "pagination[pageSize]": "100",
    "populate[country]": "true",
  });
}

export async function getAuthor(locale: string, slug: string): Promise<Author | null> {
  const data = await fetchStrapi<Author[]>("authors", {
    locale,
    "filters[slug][$eq]": slug,
    "populate[country]": "true",
  });
  return data[0] ?? null;
}

export async function getArtworksByAuthor(
  locale: string,
  authorSlug: string
): Promise<Artwork[]> {
  return fetchStrapi<Artwork[]>("artworks", {
    locale,
    sort: "painted_year:asc",
    "filters[author][slug][$eq]": authorSlug,
    ...ARTWORK_POPULATE,
  });
}

/** Справочники для панели фильтров. Пустые (без работ) тоже придут — это нормально. */
export async function getFacets(locale: string): Promise<Facets> {
  const params = { locale, sort: "name:asc", "pagination[pageSize]": "100" };
  const [category, country, museum, technique] = await Promise.all([
    fetchStrapi<Reference[]>("categories", params),
    fetchStrapi<Reference[]>("countries", params),
    fetchStrapi<Reference[]>("museums", params),
    fetchStrapi<Reference[]>("techniques", params),
  ]);
  return { category, country, museum, technique };
}
