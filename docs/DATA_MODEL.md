# Data Model

> Бизнес-смысл сущностей — см. docs/PRODUCT.md. Здесь — техническая схема.

## Локали (i18n plugin)
`uz` (основной, контент заполняется в первую очередь) / `ru` / `en`

## Content Types

### Artwork
| Поле | Тип | i18n | Примечание |
|---|---|---|---|
| title | Text | ✅ | |
| description | Long text / Rich text | ✅ | |
| painted_year | Number | — | |
| image | Media (single) | — | |
| author | Relation → Author (many-to-one) | — | |
| museum | Relation → Museum (many-to-one) | — | |
| category | Relation → Category (many-to-one) | — | |

### Author
| Поле | Тип | i18n | Примечание |
|---|---|---|---|
| name | Text | ✅ | |
| bio | Long text | ✅ | |
| country | Relation → Country (many-to-one) | — | |

### Museum
| Поле | Тип | i18n | Примечание |
|---|---|---|---|
| name | Text | ✅ | |
| city | Text | — | |

### Category
| Поле | Тип | i18n | Примечание |
|---|---|---|---|
| name | Text | ✅ | уникальное — облегчает будущий bulk import |

### Country
| Поле | Тип | i18n | Примечание |
|---|---|---|---|
| name | Text | ✅ | уникальное — облегчает будущий bulk import |

## Инфраструктура

- **Backend:** Strapi (headless CMS), TypeScript
- **DB:** PostgreSQL 16
- **Оркестрация:** Docker Compose, сервисы:
  - `strapi` — сама CMS, порт 1337, читает конфиг подключения из `backend/.env`
  - `strapi_db` — Postgres, с healthcheck
- **Volumes:** `strapi_db_data` (данные БД), `strapi_uploads` (загруженные изображения)
- **Важно:** код в `backend/` не проброшен как live volume в контейнер — после изменения схемы/кода нужен пересбор: `docker compose up --build -d`

## Планируемое (не реализовано)

- Frontend: Next.js + Tailwind + next-intl, роутинг `/uz /ru /en`
- Bulk import: Excel → Artwork/Author/Museum/Category/Country, с поиском существующих записей по `name`
