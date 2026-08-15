# Art Catalog

Каталог произведений искусства с админкой на Strapi и публичным API. Три языка (uz / ru / en), контент наполняется в первую очередь на узбекском.

Пет-проект для практики full-stack разработки. Витрина на Next.js — в планах, сейчас готов бэкенд.

## Стек

- **Backend:** Strapi 5.52 (TypeScript) + PostgreSQL 16, поднимается через Docker Compose
- **Frontend:** Next.js 16 + React 19 + next-intl, три языка в роутинге
- **Дизайн:** собственная система «Живой музей» (dark academia) в `frontend/design-system/` — токены и React-компоненты. Tailwind не используется

## Быстрый старт

Нужен Docker.

```bash
git clone git@github.com:mirakhmadoovv/art-catalog.git
cd art-catalog

# 1. Заполнить переменные окружения
cp backend/.env.example backend/.env
#    Секреты (APP_KEYS, JWT_SECRET и прочие) сгенерировать:
#    node -e "console.log(require('crypto').randomBytes(16).toString('base64'))"
#    Параметры БД в примере уже согласованы с docker-compose.yml

# 2. Поднять
docker compose up --build -d

# 3. Залить стартовый контент (6 картин на uz со связями и изображениями)
docker compose exec strapi npm run seed

# 4. Витрина
cp frontend/.env.example frontend/.env.local
npm --prefix frontend install
npm --prefix frontend run dev
```

Витрина — http://localhost:3000
Админка — http://localhost:1337/admin (при первом входе создаётся аккаунт администратора).
API — http://localhost:1337/api

## Модель данных

Шесть типов: **Artwork** (картина) и пять справочников — **Author**, **Museum**, **Category**, **Country**, **Technique**.

У картины есть название, описание, год, размеры, изображение и слаг для URL; связи ведут на автора, музей, жанр и технику. У всех справочников уникальное `name` и свой слаг — под фильтры витрины. Все текстовые поля переводимые.

Подробная схема — [docs/DATA_MODEL.md](docs/DATA_MODEL.md), бизнес-логика и статус фаз — [docs/PRODUCT.md](docs/PRODUCT.md).

## Примеры запросов

```bash
# каталог с полным набором связей
curl "http://localhost:1337/api/artworks?locale=uz&populate[author][populate][country]=true&populate[museum]=true&populate[category]=true&populate[technique]=true&populate[image]=true"

# карточка по слагу
curl "http://localhost:1337/api/artworks?locale=uz&filters[slug][\$eq]=urush-apofeozi"

# фильтр по жанру
curl "http://localhost:1337/api/artworks?locale=uz&filters[category][slug][\$eq]=realizm"
```

Две вещи, на которых легко споткнуться: без `populate` связи и картинка приходят пустыми, а без `locale=uz` вернётся выборка по дефолтной локали `en` — то есть пустая.

Публичной роли выданы только `find` и `findOne`; запись анониму закрыта. Права выдаются автоматически при старте (`backend/src/index.ts`), а не руками в админке — чтобы клон репозитория поднимался рабочим.

## Изображения и лицензии

В репозитории изображений нет: seed-скрипт скачивает их с Wikimedia Commons при первом запуске и кеширует в `backend/.tmp/`. Используются **только работы в общественном достоянии** — у каждой картины в [seed-data.json](backend/scripts/seed-data.json) указаны ссылка на страницу Commons и основание PD.

Узбекские художники XX века (Ахмаров, Тансыкбаев, Абдуллаев) сознательно не включены: их работы ещё под авторским правом. Центральная Азия представлена Туркестанской серией Верещагина.

## Статус

Готово: бэкенд, схема данных, i18n, публичный API, стартовый контент на узбекском.
Дальше: дизайн-токены, витрина на Next.js, переводы ru/en, деплой.

Актуальный список фаз — в [docs/PRODUCT.md](docs/PRODUCT.md).
