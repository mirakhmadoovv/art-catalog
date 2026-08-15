# Data Model

> Бизнес-смысл сущностей — см. docs/PRODUCT.md. Здесь — техническая схема.
> Источник истины — `backend/src/api/<entity>/content-types/<entity>/schema.json`.

## Что сидится в bootstrap

`backend/src/index.ts` при каждом старте доводит окружение до нужного состояния — идемпотентно, повторный запуск ничего не дублирует:

- **Локали** `ru` и `uz` (`ensureLocales`). `en` создаёт сам Strapi.
- **Права публичной роли** (`ensurePublicReadPermissions`): `find` и `findOne` на все шесть типов, то есть 12 разрешений. Записи (`create`/`update`/`delete`) анониму не выдаются сознательно. Добавили новый content-type — допишите его в `PUBLIC_READABLE_TYPES`, права выдадутся при следующем старте.

Права users-permissions хранятся в БД (`up_permissions` + `up_permissions_role_lnk`), а не в коде, поэтому при пересоздании тома `strapi_db_data` они пропали бы. Сидинг в bootstrap делает клон репозитория рабочим сразу, без похода в админку.

## Локали (i18n plugin)
`uz` / `ru` / `en`

Заведены все три, но по-разному: `en` Strapi создаёт сам при первом старте и она остаётся **дефолтной** (`plugin_i18n_default_locale = "en"`), а `ru` и `uz` досоздаёт bootstrap в `backend/src/index.ts` (массив `LOCALES_TO_ENSURE`). Контент заполняется в первую очередь на `uz`, но админка и REST без `?locale=` работают с `en`.

## Общее для всех content-types

- `draftAndPublish: true` — у каждой записи есть черновик и опубликованная версия. Это влияет и на API (нужен `status=published`, иначе контент не виден), и на семантику `unique` (см. ниже).
- i18n включён на уровне типа и на каждом переводимом поле.

## Content Types

### Artwork
| Поле | Тип | i18n | Примечание |
|---|---|---|---|
| title | string | ✅ | required, **не** unique — названия картин могут совпадать |
| slug | uid (targetField `title`) | ✅ | для URL вида `/uz/asarlar/urush-apofeozi` |
| description | richtext | ✅ | |
| painted_year | integer | — | |
| height_cm | decimal | — | высота полотна |
| width_cm | decimal | — | ширина полотна |
| image | media (single) | — | `allowedTypes: ["images"]` |
| wikidata_id | string | — | QID вида `Q45585` — стабильный ключ идемпотентности сидера вместо неуникального `title` |
| popularity | integer | — | число языковых версий Википедии на момент генерации; `default: 0`, чтобы `sort=popularity:desc` не сортировал по null |
| source_url | text | — | страница файла на Wikimedia Commons. `text`, а не `string`: ссылки с процентным кодированием (напр. японские названия файлов) вылезают за varchar(255) |
| license | string | — | напр. `Public domain` |
| credit | text | — | строка атрибуции с Commons; `text`, а не `string` — значения бывают длинными |
| author | relation manyToOne → Author | — | `inversedBy: artworks` |
| museum | relation manyToOne → Museum | — | `inversedBy: artworks` |
| category | relation manyToOne → Category | — | `inversedBy: artworks` |
| technique | relation manyToOne → Technique | — | `inversedBy: artworks` |

### Author
| Поле | Тип | i18n | Примечание |
|---|---|---|---|
| name | string | ✅ | required, **unique** |
| slug | uid (targetField `name`) | ✅ | для URL фильтра по автору |
| bio | text | ✅ | |
| wikidata_id | string | — | QID автора |
| country | relation manyToOne → Country | — | `inversedBy: authors` |
| artworks | relation oneToMany → Artwork | — | обратная сторона, `mappedBy: author` |

### Museum
| Поле | Тип | i18n | Примечание |
|---|---|---|---|
| name | string | ✅ | required, **unique** |
| slug | uid (targetField `name`) | ✅ | для URL фильтра по музею |
| city | string | ✅ | локализован: у нас есть `Parij` / `Париж` / `Paris` |
| wikidata_id | string | — | QID музея; дедупликация справочника идёт по нему, а не по названию |
| artworks | relation oneToMany → Artwork | — | обратная сторона, `mappedBy: museum` |

### Category
| Поле | Тип | i18n | Примечание |
|---|---|---|---|
| name | string | ✅ | required, **unique** |
| slug | uid (targetField `name`) | ✅ | для URL фильтра по жанру |
| artworks | relation oneToMany → Artwork | — | обратная сторона, `mappedBy: category` |

### Technique
Техника исполнения — холст/масло, гравюра на дереве и т.п. Выделена в справочник по той же причине, что и остальные: переводится на три языка, переиспользуется многими картинами и служит фильтром. Заодно честно разделяет живопись и печатную графику (напр. «Большая волна» Хокусая — гравюра, а не картина).

| Поле | Тип | i18n | Примечание |
|---|---|---|---|
| name | string | ✅ | required, **unique** |
| slug | uid (targetField `name`) | ✅ | для URL фильтра по технике |
| artworks | relation oneToMany → Artwork | — | обратная сторона, `mappedBy: technique` |

### Country
| Поле | Тип | i18n | Примечание |
|---|---|---|---|
| name | string | ✅ | required, **unique** |
| slug | uid (targetField `name`) | ✅ | для URL фильтра по стране |
| wikidata_id | string | — | QID страны |
| authors | relation oneToMany → Author | — | обратная сторона, `mappedBy: country` |

## Запросы, которые понадобятся витрине

Все проверены на живых данных. Обратите внимание: без явного `populate` связи и картинка приходят пустыми, а без `locale=uz` вернётся выборка по дефолтной `en`, то есть пустая.

```
# карточка по слагу
/api/artworks?locale=uz&filters[slug][$eq]=urush-apofeozi

# фильтры витрины
/api/artworks?locale=uz&filters[category][slug][$eq]=realizm
/api/artworks?locale=uz&filters[technique][slug][$eq]=yogoch-bosma
/api/artworks?locale=uz&filters[museum][slug][$eq]=marmottan-mone-muzeyi
/api/artworks?locale=uz&filters[author][country][slug][$eq]=rossiya   # через связь автора

# все работы автора
/api/artworks?locale=uz&filters[author][slug][$eq]=vasiliy-vereshchagin

# самые известные works вперёд (popularity — снимок числа языковых версий Википедии)
/api/artworks?locale=uz&sort=popularity:desc

# точечный поиск по источнику
/api/artworks?locale=uz&filters[wikidata_id][$eq]=Q45585

# полный набор связей для карточки
/api/artworks?locale=uz&populate[author][populate][country]=true&populate[museum]=true&populate[category]=true&populate[technique]=true&populate[image]=true
```

Полнотекстовый поиск не делался: на текущем объёме он не нужен, а когда понадобится — это отдельная задача (`filters[title][$containsi]=` как минимальный вариант).

## Как на самом деле работает `unique` в Strapi 5

Важно понимать до реализации bulk-импорта — проверено на практике:

- это **валидация на уровне приложения**, а не constraint в БД. Никакого unique-индекса на колонке `name` Postgres не создаёт (в таблицах только `*_pkey`, `*_documents_idx` и FK-индексы);
- проверка ограничена **текущей локалью** — одно и то же имя в `uz` и в `ru` допустимо, и это правильное поведение для переводимых справочников;
- проверка идёт **только среди опубликованных** записей, а для черновиков пропускается целиком.

Практический вывод: `unique` — страховка от опечаток при ручном вводе, а не гарантия целостности. Импорт из Excel обязан сам искать существующую запись по `name` (с учётом локали) перед созданием новой.

Отдельно про `slug`: поля типа **`uid` проверяются на уникальность всегда**, независимо от того, стоит ли у них `unique: true` (`entity-validator/validators.js`: условие выхода — `attr.type !== 'uid' && !attr.unique`). Там же действует регулярка `/^[A-Za-z0-9-_.~]*$/`. Проверка так же ограничена локалью и опубликованными записями, а срабатывает на публикации — то есть черновик успевает записаться, и запись остаётся в полусостоянии. Поэтому слаги валидируются до записи, а не по факту ошибки.

## Локали и связи

Два поведения document-service, без которых многоязычный сидинг не собрать (прочитано в `@strapi/core`, версия 5.52):

- **`update()` с несуществующей локалью её создаёт.** Если документ есть, а перевода нет, `update({ documentId, locale: 'ru' })` заводит запись в этой локали и сам копирует нелокализуемые поля (`copyNonLocalizedFields`). Значит перевод добавляется одним вызовом, и связи, картинку, размеры повторно слать **не нужно и вредно** — они уедут в `syncNonLocalizedAttributes` и перезапишут остальные локали.
- **Связи резолвятся в локали источника** и бросают `ValidationError: Document with id "…", locale "ru" not found`, если целевой локали нет. Отсюда жёсткий порядок наполнения: справочники должны существовать во **всех** локалях до того, как записывается первая картина.

Промах по связи, наоборот, тихий: несуществующий id просто выпадает из payload и связь остаётся пустой. `strictRelations: true` в `config/api.ts` тут не помогает — он проверяет только `required`, а обязательных связей у нас нет.

## Инфраструктура

- **Backend:** Strapi 5.52.0 (headless CMS), TypeScript, Node 22
- **DB:** PostgreSQL 16
- **Оркестрация:** Docker Compose, сервисы:
  - `strapi` — CMS, порт 1337, читает конфиг подключения из `backend/.env`, запускается командой `npm run develop`
  - `strapi_db` — Postgres, с healthcheck; `strapi` стартует только после `service_healthy`
- **Volumes:** `strapi_db_data` (данные БД), `strapi_uploads` (загруженные изображения)
- **Проброс кода:** `./backend` смонтирован в `/opt/app` как bind mount, поверх него анонимный том на `/opt/app/node_modules` — он защищает linux-сборку зависимостей из образа от хостовой macOS-версии. Правки на хосте подхватываются `develop`-режимом без пересборки; `docker compose up --build -d` нужен только при смене зависимостей. Content-types можно править через админку: Content-Type Builder пишет `schema.json` прямо в репозиторий.
- **Сгенерированные артефакты:** `backend/types/generated/` (типы схемы, коммитятся — дают точные типы без запуска приложения), `backend/dist/` и `backend/.strapi/` (в `.gitignore`).
- **Образ рассчитан только на разработку:** в `backend/Dockerfile` нет шага `npm run build` (его результат всё равно перекрывался bind mount'ом, а `npm run develop` собирает админку при старте), `CMD` — `npm run develop`. Для деплоя (фаза 8) понадобится отдельная продакшен-стадия: `npm run build` при сборке образа и `CMD ["npm", "start"]`, без bind mount.

### Прочая конфигурация
- `config/plugins.ts`: политика загрузок — белый список MIME (изображения, видео, аудио, pdf, doc/docx, txt, csv) и чёрный список исполняемых типов; users-permissions с `jwtManagement: 'refresh'` и httpOnly-сессиями.

## Откуда берутся данные

Справочники `Category` и `Technique` — **курируемые, а не зеркало Wikidata**. У свойств «материал» (`P186`) и «направление» (`P135`) длинный хвост: в наборе из сотни работ встречается 29 разных материалов (вплоть до «бобровой доски») и 49 направлений («флорентийское искусство Возрождения», «испанское барокко»). Если брать их как есть, фильтр витрины превращается в искусствоведческий атлас. Поэтому в `scripts/lib/build-catalog.js` лежат белые списки: правила материалов сводятся к 5–8 техникам, направления — к ~20 категориям. Всё, что не покрыто списком, попадает в отчёт генератора, и он выходит с ненулевым кодом — длинный хвост не может натечь в справочник незаметно.

У этих двух типов поэтому нет `wikidata_id`: их ключ — собственный (`oil-on-canvas`), потому что одна наша техника собирается из нескольких QID. У `Author`, `Museum` и `Country` `wikidata_id` есть, и дедупликация справочника идёт по нему, а не по названию: два написания одного музея не должны стать двумя строками.

## Не реализовано / предстоит

- Bulk import: Excel → Artwork/Author/Museum/Category/Country, с поиском существующих записей по `name` (см. оговорку про `unique` выше)
- Переводы описаний картин и биографий авторов на `ru`/`en` (названия и справочники уже переведены)
- Рендер атрибуции (`source_url`, `license`, `credit`) на странице работы
