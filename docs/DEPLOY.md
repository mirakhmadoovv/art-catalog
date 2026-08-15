# Деплой: VPS (бэкенд) + Vercel (витрина)

Рассчитано на недорогой VPS — 1 ГБ памяти, 20 ГБ диска. Ключевое решение:
**образ собирается в GitHub Actions, а не на сервере.** Сборка админки Strapi
на 1 ГБ не проходит, поэтому серверу достаётся только запуск готового.

```
пуш в main ──► GitHub Actions: docker build ──► Docker Hub
                                                   │
                    VPS: docker compose pull ◄──────┘
                    ├── caddy      :80 :443   HTTPS, единственное, что наружу
                    ├── strapi     :1337      внутренняя сеть
                    └── strapi_db  :5432      внутренняя сеть

Vercel ──► витрина на Next.js, ходит в API по HTTPS
```

Картинки лежат на именованном томе `strapi_uploads` и переживают обновления
образа. База — на томе `strapi_db_data`.

## 1. Подготовка сервера

Ubuntu 22.04/24.04, вход под root.

### Swap — не пропускать

На 1 ГБ памяти без подкачки процессы будет убивать OOM-killer, причём
первым обычно падает Postgres, а не виновник.

```bash
fallocate -l 2G /swapfile
chmod 600 /swapfile
mkswap /swapfile && swapon /swapfile
echo '/swapfile none swap sw 0 0' >> /etc/fstab
free -h
```

### Docker

```bash
curl -fsSL https://get.docker.com | sh
docker compose version
```

### Файрвол

Наружу нужны только SSH и веб. Порты Postgres и Strapi не публикуются
самим compose-файлом, но лишний рубеж не помешает.

```bash
ufw allow OpenSSH && ufw allow 80 && ufw allow 443 && ufw enable
```

### Отдельный пользователь для деплоя

Чтобы GitHub Actions не ходил под root:

```bash
adduser --disabled-password --gecos "" deploy
usermod -aG docker deploy
mkdir -p /opt/art-catalog && chown deploy:deploy /opt/art-catalog
```

## 2. Файлы на сервер

С рабочей машины:

```bash
scp deploy/docker-compose.prod.yml deploy/Caddyfile deploy/.env.example \
    deploy@СЕРВЕР:/opt/art-catalog/
```

На сервере:

```bash
cd /opt/art-catalog
cp .env.example .env
nano .env
```

Заполнить: `API_DOMAIN`, `POSTGRES_PASSWORD` (и то же значение в
`DATABASE_PASSWORD`), шесть секретов Strapi, `CORS_ORIGINS`.
Секреты генерировать по одному:

```bash
openssl rand -base64 16
```

Локальные значения из `backend/.env` не переиспользовать.

Файлы из `deploy/` меняются редко; когда поменяются — скопировать заново.
Обычные обновления кода этого не требуют.

## 3. Домен

A-запись `api.вашдомен` → IP сервера. Caddy сам выпустит сертификат
Let's Encrypt при первом запуске — отдельно ничего настраивать не нужно.
Проверить, что запись разошлась, до первого старта: если Caddy не сможет
подтвердить домен, он упрётся в лимиты Let's Encrypt.

### Пока домена нет

HTTPS всё равно обязателен: витрина на Vercel работает по HTTPS, и браузер
заблокирует её запросы к API по обычному HTTP. Но покупка домена может
подождать — выручает **sslip.io**, публичный DNS, превращающий IP в имя:

```
API_DOMAIN=85-234-11-22.sslip.io      # для сервера 85.234.11.22
```

Это полноценное доменное имя, Caddy выпустит на него настоящий сертификат,
и настраивать A-запись не нужно — она уже есть. Витрине домен не требуется
вообще: Vercel даёт бесплатный адрес на `*.vercel.app` с HTTPS.

Переезд на свой домен потом — три правки: `API_DOMAIN` в `.env` на сервере
(с перезапуском), `NEXT_PUBLIC_STRAPI_URL` в Vercel и `CORS_ORIGINS`.

Оговорка: sslip.io — общий домен, и изредка он упирается в лимиты
Let's Encrypt из-за чужой активности. Если сертификат не выпускается,
это ровно тот случай, когда свой домен снимает вопрос.

## 4. Реестр образов — Docker Hub

**Почему не GitHub Container Registry.** Если сервер стоит в России, GitHub
оттуда недоступен — проверено на живой машине: пять запросов подряд
к `github.com` и `ghcr.io` уходят в таймаут, тогда как
`registry-1.docker.io` отвечает за треть секунды и отдаёт образы. Поэтому
сборка публикуется в Docker Hub.

Нужен аккаунт на [hub.docker.com](https://hub.docker.com) и токен:
Account Settings → Personal access tokens → Generate, права **Read & Write**.

Репозиторий образа создавать заранее не нужно — он появится при первой
публикации. Оставьте его публичным, тогда серверу не понадобится вход
в реестр: образ содержит только наш код, который и так в открытом
репозитории.

Если Docker Hub однажды тоже окажется недоступен, запасной вариант —
Yandex Container Registry: меняется только адрес образа в `.env`
и данные для входа в workflow.

## 5. Секреты для GitHub Actions

Ключ для деплоя создаётся **без пароля** — им пользуется автоматика:

```bash
ssh-keygen -t ed25519 -f ~/.ssh/art_catalog_deploy -N "" -C "github-actions"
ssh-copy-id -i ~/.ssh/art_catalog_deploy.pub deploy@СЕРВЕР
ssh-keyscan -H СЕРВЕР            # понадобится следующим шагом
```

Settings → Secrets and variables → Actions:

| Секрет | Значение |
|---|---|
| `SSH_HOST` | IP сервера |
| `SSH_USER` | `deploy` |
| `SSH_KEY` | содержимое `~/.ssh/art_catalog_deploy` — приватный ключ целиком |
| `SSH_KNOWN_HOSTS` | вывод `ssh-keyscan -H СЕРВЕР` |
| `API_URL` | `https://api.вашдомен` |
| `DOCKERHUB_USERNAME` | логин на Docker Hub |
| `DOCKERHUB_TOKEN` | токен с правами Read & Write |

`SSH_KNOWN_HOSTS` нужен, чтобы workflow не принимал отпечаток сервера
на веру: иначе подменённый хост получил бы наш ключ.

## 6. Первый запуск

Собрать образ — вкладка Actions, workflow «Сборка и деплой бэкенда»,
Run workflow. Либо просто запушить что-нибудь в `backend/`.

Затем на сервере:

```bash
cd /opt/art-catalog
docker compose -f docker-compose.prod.yml up -d
docker compose -f docker-compose.prod.yml ps
```

### Если сервер в России: сеть работает избирательно

Проверено на живой машине — эти ограничения не чинятся конфигурацией:

| Что | Как себя ведёт |
|---|---|
| `github.com`, `ghcr.io` с сервера | недоступны, поэтому реестр — Docker Hub |
| SSH из GitHub Actions на сервер | не проходит, автодеплой не работает |
| Проверка домена Let's Encrypt | не проходит, HTTPS автоматически не выпустить |
| `upload.wikimedia.org` по IPv4 | работает примерно раз из трёх |
| То же по IPv6 | стабильно |

Последнее важно для сидинга: **у контейнеров Docker по умолчанию нет IPv6**,
поэтому сидер, скачивая картинки изнутри контейнера, упирается в ненадёжный
IPv4. Обход — скачать их заранее на хосте и подсунуть контейнеру как готовый
кеш, тогда в сеть он не пойдёт вовсе:

```bash
cd /opt/art-catalog
mkdir -p seed-images
# images.tsv — две колонки через табуляцию: имя файла и ссылка.
# Собирается из seed-data.json:
#   node -e "require('./backend/scripts/seed-data.json').artworks
#     .forEach(a=>console.log(a.image.file_name+'\t'+a.image.url))"
while IFS=$'\t' read -r name url; do
  [ -s "seed-images/$name" ] || curl -sSL --max-time 90 \
    -A "art-catalog-seed/1.0" -o "seed-images/$name" "$url"
done < images.tsv
```

Сотня картинок так забирается меньше чем за минуту. Дальше каталог заливается
с примонтированным кешем (см. следующий пункт, добавьте к команде
`-v /opt/art-catalog/seed-images:/opt/app/.tmp/seed-images`).

### Наполнить каталог

База поднимется пустой. **Сидер поднимает ещё один экземпляр Strapi**, а два
одновременно в 1 ГБ не помещаются — поэтому основной сервис на время
останавливаем:

```bash
cd /opt/art-catalog
docker compose -f docker-compose.prod.yml stop strapi
docker compose -f docker-compose.prod.yml run --rm \
  -e NODE_OPTIONS=--max-old-space-size=512 strapi npm run seed
docker compose -f docker-compose.prod.yml up -d strapi
```

Займёт 10–20 минут: качается 122 МБ картинок с Wikimedia. Запускать лучше
в `tmux` или `screen`, чтобы обрыв SSH не убил процесс на середине.
Сидер идемпотентен — если всё же оборвётся, повторный запуск продолжит
с недостающего.

### Администратор

Открыть `https://api.вашдомен/admin` и **сразу создать администратора**.
Первый, кто откроет эту страницу, им и станет — не тяните и поставьте
нормальный пароль.

## 7. Витрина на Vercel

1. Импортировать репозиторий, **Root Directory** = `frontend`
2. Переменная `NEXT_PUBLIC_STRAPI_URL` = `https://api.вашдомен` (без слэша в конце)
3. Задеплоить

Затем вписать адрес витрины в `CORS_ORIGINS` в `.env` на сервере и
перезапустить бэкенд:

```bash
docker compose -f docker-compose.prod.yml up -d --force-recreate strapi
```

Без этого браузер посетителя будет получать отказ на запросах к API,
хотя curl из терминала будет работать — заголовки CORS проверяет только браузер.

## 8. Дальнейшие обновления

Пуш в `main` с изменениями в `backend/` — и всё: Actions соберёт образ,
зайдёт на сервер, обновит контейнер и проверит, что API отвечает 200.
Если не ответит, workflow покраснеет.

Откатиться на предыдущую сборку: в `.env` заменить тег `latest` на
`sha-<хеш коммита>` и поднять заново.

## 9. Проверка

```bash
API=https://api.вашдомен/api backend/scripts/verify-catalog.sh
```

SQL-разделы скрипта смотрят в локальную базу через docker compose и на
продакшене не отработают — ориентируйтесь на разделы с количествами и
сортировкой. Плюс глазами: открыть витрину на `/uz`, `/ru`, `/en`, проверить
картинки и фильтры.

## 10. Эксплуатация

**Бэкап базы** — единственное, что невосстановимо. Картинки и содержимое
каталога воспроизводятся сидером, а правки из админки — нет:

```bash
docker compose -f docker-compose.prod.yml exec -T strapi_db \
  pg_dump -U strapi strapi | gzip > /opt/backup-$(date +%F).sql.gz
```

Повесить в cron и складывать куда-нибудь вне сервера.

**Память.** На 1 ГБ полезно иногда смотреть `docker stats` и `free -h`.
Если Strapi начнёт упираться в потолок кучи, поднимите
`--max-old-space-size` в compose-файле, но помните про соседей: Postgres
просит около 250 МБ, Caddy — около 30 МБ.

**Что стоит знать про нагрузку.** Витрина рендерится на сервере при каждом
запросе, кеширования пока нет. Для показа проекта этого достаточно; при
заметном трафике первым делом стоит добавить кеш в `frontend/src/lib/strapi.ts`.

**Админка открыта на публичном адресе.** Пароль администратора — единственное,
что её защищает.
