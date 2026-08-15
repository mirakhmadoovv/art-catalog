# Две стадии: development для docker-compose, production для деплоя.
#
#   docker compose ...            -> стадия development (см. target в compose)
#   docker build --target production .
#
# Разделение нужно потому, что режимы принципиально разные: в разработке код
# проброшен bind mount'ом и Strapi сам пересобирает dist/ на каждое изменение,
# а в продакшене код зашит в образ и собирается один раз при сборке.

# ---------- общие зависимости ----------
FROM node:22-slim AS deps
WORKDIR /opt/app
COPY package.json package-lock.json ./
RUN npm ci


# ---------- разработка ----------
# npm run build здесь намеренно нет: в docker-compose папка ./backend проброшена
# в /opt/app, поэтому dist/ из образа всё равно перекрывается хостовым,
# а `npm run develop` собирает админку сам при старте.
FROM deps AS development
COPY . .
EXPOSE 1337
CMD ["npm", "run", "develop"]


# ---------- сборка для продакшена ----------
FROM deps AS build
COPY . .
# strapi build компилирует TypeScript в dist/ и собирает админку.
# NODE_ENV на этом шаге не production: сборка требует devDependencies
# (typescript и сборщик админки), а с NODE_ENV=production npm их выкинет.
RUN npm run build


# ---------- продакшен ----------
FROM node:22-slim AS production
WORKDIR /opt/app
ENV NODE_ENV=production
# Копируем уже собранное вместе с node_modules: зависимости внутри образа
# собраны под linux, повторная установка на этом шаге только тратила бы время.
COPY --from=build /opt/app ./
EXPOSE 1337
# Порт Strapi берёт из PORT — хостинг подставляет свой.
CMD ["npm", "start"]
