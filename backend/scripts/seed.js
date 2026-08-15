/**
 * Наполнение каталога контентом из seed-data.json.
 *
 *   docker compose exec strapi npm run seed
 *
 * Идемпотентен: ищет записи по стабильному ключу (wikidata_id у картин,
 * авторов, музеев и стран; собственный key у категорий и техник) и создаёт
 * только недостающее. Повторный запуск ничего не дублирует.
 *
 * Записи заводятся на uz, затем к ним доводятся переводы ru и en.
 * Описания и биографии есть только на uz — так решено сознательно.
 *
 * Флаги:
 *   --update            перезаписать поля существующих записей из JSON
 *   --only=Q1,Q2        обработать только эти картины (для повтора упавших)
 *   --skip-images       не заливать изображения (быстрая структурная проверка)
 *   --locales=uz,ru     ограничить набор локалей
 *
 * Изображения скачиваются с Wikimedia Commons при первом запуске и кешируются
 * в .tmp/seed-images (в .gitignore), поэтому в репозитории их нет.
 */
const fs = require('fs');
const path = require('path');
const https = require('https');

const DATA = require('./seed-data.json');
const IMAGE_CACHE = path.join(process.cwd(), '.tmp', 'seed-images');

const PRIMARY_LOCALE = 'uz';
const ALL_LOCALES = ['uz', 'ru', 'en'];

const arg = (name) => {
  const found = process.argv.find((a) => a.startsWith(`--${name}=`));
  return found ? found.slice(name.length + 3) : null;
};
const list = (value) => (value ? value.split(',').map((s) => s.trim()).filter(Boolean) : null);

// По умолчанию скрипт только досоздаёт недостающее и НИКОГДА не трогает
// существующие записи — чтобы правки из админки не затирались. Флаг --update
// включает перезапись полей из seed-data.json.
const UPDATE_MODE = process.argv.includes('--update');
const SKIP_IMAGES = process.argv.includes('--skip-images');
const ONLY = list(arg('only'));
const LOCALES = list(arg('locales')) || ALL_LOCALES;

const log = (msg) => console.log(`[seed] ${msg}`);

// Wikimedia требует опознаваемый User-Agent и режет анонимные пачки запросов
// кодом 429. Поэтому — внятный UA, пауза между картинками и повторы с ростом
// задержки. См. https://meta.wikimedia.org/wiki/User-Agent_policy
const USER_AGENT = 'art-catalog-seed/1.0 (personal art catalog project; contact via repository)';
const REQUEST_HEADERS = {
  'User-Agent': USER_AGENT,
  Accept: 'image/avif,image/webp,image/jpeg,image/*,*/*;q=0.8',
  'Accept-Language': 'en-US,en;q=0.9',
};
const RETRY_STATUSES = new Set([429, 503]);
// Ответ должен прийти за это время, иначе попытка считается провалившейся
// и уходит в повтор. Без ограничения зависшее соединение висит вечно.
const REQUEST_TIMEOUT_MS = 30000;
// Однопоточный клиент с опознаваемым UA примерно на 1 запрос в секунду
// укладывается в ожидания Wikimedia. Сотня картинок скачивается один раз,
// дальше берётся из кеша.
const PAUSE_BETWEEN_DOWNLOADS_MS = 800;
// Защита от исполинских дериватов: Commons отдаёт и 50-мегабайтные TIFF.
const MAX_IMAGE_BYTES = 8 * 1024 * 1024;

const MIME_BY_EXT = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.tif': 'image/tiff',
  '.tiff': 'image/tiff',
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/* ------------------------------------------------------------------ *
 * Проверка данных — чистая функция, отрабатывает ДО подъёма Strapi.
 * Собирает все проблемы разом: чинить пачкой дешевле, чем по одной.
 * ------------------------------------------------------------------ */

function validateData(data) {
  const problems = [];
  const qids = (items) => new Set(items.map((i) => i.wikidata_id));
  const keys = (items) => new Set(items.map((i) => i.key));

  const countries = qids(data.countries);
  const museums = qids(data.museums);
  const authors = qids(data.authors);
  const categories = keys(data.categories);
  const techniques = keys(data.techniques);

  // Справочники: у каждого должен быть ключ, слаг и имя во всех локалях.
  // Уникальность name Strapi проверяет в пределах локали и только среди
  // опубликованных — поэтому проверяем сами, по локалям (см. DATA_MODEL.md).
  const references = {
    countries: data.countries,
    museums: data.museums,
    categories: data.categories,
    techniques: data.techniques,
    authors: data.authors,
  };
  for (const [label, items] of Object.entries(references)) {
    const seenKeys = new Set();
    for (const item of items) {
      const id = item.wikidata_id || item.key;
      if (!id) problems.push(`${label}: запись без wikidata_id и без key`);
      else if (seenKeys.has(id)) problems.push(`${label}: дубль ключа ${id}`);
      seenKeys.add(id);
      if (item.wikidata_id && !/^Q\d+$/.test(item.wikidata_id)) {
        problems.push(`${label}: некорректный wikidata_id ${item.wikidata_id}`);
      }
      if (!isValidSlug(item.slug)) {
        problems.push(`${label} ${id}: слаг «${item.slug}» не пройдёт uid-валидатор Strapi`);
      }
    }
    for (const locale of LOCALES) {
      const seenNames = new Set();
      for (const item of items) {
        const name = item.translations?.[locale]?.name;
        const id = item.wikidata_id || item.key;
        if (!name) problems.push(`${label} ${id}: нет name для локали ${locale}`);
        else if (seenNames.has(name)) problems.push(`${label}[${locale}]: дубль name «${name}»`);
        seenNames.add(name);
      }
    }
  }

  for (const author of data.authors) {
    if (author.country != null && !countries.has(author.country)) {
      problems.push(`автор ${author.wikidata_id}: страна ${author.country} не найдена в countries`);
    }
  }

  const seenQid = new Set();
  const seenSlug = new Set();
  for (const artwork of data.artworks) {
    const id = artwork.wikidata_id;
    if (!/^Q\d+$/.test(id ?? '')) {
      problems.push(`картина «${artwork.slug}»: некорректный wikidata_id`);
      continue;
    }
    if (seenQid.has(id)) problems.push(`дубль wikidata_id ${id}`);
    seenQid.add(id);

    // uid уникален в пределах локали, а слаг у нас один на все три —
    // значит дубль внутри набора гарантированно уронит публикацию.
    if (seenSlug.has(artwork.slug)) problems.push(`дубль slug «${artwork.slug}» (${id})`);
    seenSlug.add(artwork.slug);
    if (!isValidSlug(artwork.slug)) {
      problems.push(`картина ${id}: слаг «${artwork.slug}» не пройдёт uid-валидатор Strapi`);
    }

    // Пропущенный ключ — почти всегда опечатка; явный null допустим.
    for (const [field, known] of [
      ['author', authors],
      ['museum', museums],
      ['category', categories],
      ['technique', techniques],
    ]) {
      if (!(field in artwork)) problems.push(`картина ${id}: нет ключа ${field}`);
      else if (artwork[field] !== null && !known.has(artwork[field])) {
        problems.push(`картина ${id}: ${field}=${artwork[field]} не найден в справочнике`);
      }
    }

    // Единицы измерения в Wikidata не всегда сантиметры — картина в
    // миллиметрах даст 7370 см и разнесёт вёрстку.
    for (const dim of ['height_cm', 'width_cm']) {
      const value = artwork[dim];
      if (value != null && (value < 1 || value > 2000)) {
        problems.push(`картина ${id}: ${dim}=${value} — похоже на неверную единицу измерения`);
      }
    }

    for (const locale of LOCALES) {
      if (!artwork.translations?.[locale]?.title) {
        problems.push(`картина ${id}: нет title для локали ${locale}`);
      }
    }

    if (!SKIP_IMAGES && (!artwork.image?.file_name || !artwork.image?.url)) {
      problems.push(`картина ${id}: нет изображения`);
    }
    if (artwork.image?.file_name && !mimeFor(artwork.image)) {
      problems.push(`картина ${id}: не могу определить MIME для ${artwork.image.file_name}`);
    }
  }

  return problems;
}

const isValidSlug = (slug) => typeof slug === 'string' && /^[a-z0-9][a-z0-9-]*$/.test(slug);

const mimeFor = (image) =>
  image.mime || MIME_BY_EXT[path.extname(image.file_name || '').toLowerCase()] || null;

/* ------------------------------------------------------------------ *
 * Загрузка изображений
 * ------------------------------------------------------------------ */

/**
 * Одна попытка скачивания.
 *
 * Таймаут обязателен: https.get без него ждёт ответа бесконечно, и одно
 * зависшее соединение останавливает весь сидинг — повторы не срабатывают,
 * потому что попытка формально не завершилась. Проверено на сервере, где
 * маршрут до Wikimedia работал через раз.
 */
function fetchToFile(url, destination) {
  return new Promise((resolve, reject) => {
    const request = (targetUrl, redirectsLeft) => {
      const req = https
        .get(targetUrl, { headers: REQUEST_HEADERS }, (response) => {
          const { statusCode, headers } = response;

          if (statusCode >= 300 && statusCode < 400 && headers.location) {
            response.resume();
            if (redirectsLeft === 0) {
              return reject(new Error(`Слишком много редиректов: ${url}`));
            }
            return request(new URL(headers.location, targetUrl).toString(), redirectsLeft - 1);
          }

          if (statusCode !== 200) {
            response.resume();
            const error = new Error(`HTTP ${statusCode} при загрузке ${targetUrl}`);
            error.statusCode = statusCode;
            error.retryAfter = Number(headers['retry-after']) || null;
            return reject(error);
          }

          const declared = Number(headers['content-length']) || 0;
          if (declared > MAX_IMAGE_BYTES) {
            response.resume();
            return reject(new Error(`${Math.round(declared / 1e6)} МБ — слишком большой файл: ${url}`));
          }

          const file = fs.createWriteStream(destination);
          response.pipe(file);
          file.on('finish', () => file.close(() => resolve()));
          file.on('error', (err) => fs.unlink(destination, () => reject(err)));
        })
        .on('error', reject);

      req.setTimeout(REQUEST_TIMEOUT_MS, () => {
        req.destroy(new Error(`нет ответа за ${REQUEST_TIMEOUT_MS / 1000} c: ${targetUrl}`));
      });
    };

    request(url, 5);
  });
}

/** Скачивает файл, если его ещё нет в кеше. Повторяет при 429/503. */
async function download(url, destination, attempts = 5) {
  if (fs.existsSync(destination) && fs.statSync(destination).size > 0) {
    return { path: destination, cached: true };
  }

  for (let attempt = 1; attempt <= attempts; attempt++) {
    try {
      await fetchToFile(url, destination);
      return { path: destination, cached: false };
    } catch (error) {
      // Повторяем и на кодах Wikimedia, и на обрывах с таймаутами:
      // маршрут до upload.wikimedia.org бывает нестабильным, и отказ
      // одной попытки не должен стоить всей картины.
      const isNetworkError = error.statusCode === undefined;
      const canRetry = (RETRY_STATUSES.has(error.statusCode) || isNetworkError) && attempt < attempts;
      if (!canRetry) throw error;
      const waitMs = (error.retryAfter ? error.retryAfter * 1000 : 0) || attempt * 5000;
      log(`  ${error.statusCode ?? 'сбой связи'}: ${error.message.slice(0, 60)} — повтор через ${waitMs / 1000} c (${attempt}/${attempts - 1})`);
      await sleep(waitMs);
    }
  }

  throw new Error(`Не удалось скачать ${url}`);
}

/** Заливает картинку в медиатеку Strapi и возвращает её id. */
async function uploadImage(strapi, image) {
  const existing = await strapi.db.query('plugin::upload.file').findOne({
    where: { name: image.file_name },
  });
  if (existing) {
    return { id: existing.id, created: false };
  }

  fs.mkdirSync(IMAGE_CACHE, { recursive: true });
  const localPath = path.join(IMAGE_CACHE, image.file_name);
  const { cached } = await download(image.url, localPath);
  log(`  изображение ${image.file_name} ${cached ? '(из кеша)' : '(скачано)'}`);

  // Не долбим Wikimedia пачкой запросов подряд.
  if (!cached) await sleep(PAUSE_BETWEEN_DOWNLOADS_MS);

  // Поле именно originalFilename (строчная «n») — так его читает
  // @strapi/upload; при опечатке файл молча сохраняется как «unamed».
  const [file] = await strapi.plugin('upload').service('upload').upload({
    data: {},
    files: {
      filepath: localPath,
      originalFilename: image.file_name,
      mimetype: mimeFor(image),
      size: fs.statSync(localPath).size,
    },
  });

  return { id: file.id, created: true, cached };
}

/* ------------------------------------------------------------------ *
 * Работа с документами
 * ------------------------------------------------------------------ */

/**
 * Обёртка над strapi.documents(uid): вызов без locale уходит в дефолтную en
 * и молча возвращает пустоту (см. CLAUDE.md). Делаем это падением, а не
 * тихой ошибкой в данных.
 */
function docs(strapi, uid) {
  const api = strapi.documents(uid);
  const guard = (method) => (params = {}) => {
    if (!params.locale) throw new Error(`${uid}.${method}() вызван без locale`);
    return api[method](params);
  };
  return {
    findMany: guard('findMany'),
    findOne: guard('findOne'),
    create: guard('create'),
    update: guard('update'),
  };
}

/**
 * Заводит документ на основной локали и доводит переводы.
 *
 * shared — НЕлокализуемые поля (связи, картинка, размеры, wikidata_id…).
 * Передаются при КАЖДОЙ записи, включая переводы. Это неочевидно и проверено
 * экспериментом: если локаль ещё не существует, Strapi копирует такие поля
 * из имеющейся записи сам, но если строка локали уже есть, то update()
 * с частичным payload'ом обнуляет отсутствующие в нём нелокализуемые
 * колонки именно у этой строки (остальные локали при этом сохраняют
 * значения — и набор разъезжается). Поэтому шлём их всегда.
 *
 * translations — только локализуемые поля, по локалям.
 */
async function upsertLocalized(strapi, uid, { findPrimary, shared, translations }) {
  const api = docs(strapi, uid);
  const existing = await findPrimary();
  let documentId = existing?.documentId;
  let action = 'skipped';

  if (!documentId) {
    const created = await api.create({
      data: { ...shared, ...translations[PRIMARY_LOCALE] },
      locale: PRIMARY_LOCALE,
      status: 'published',
    });
    documentId = created.documentId;
    action = 'created';
  } else if (UPDATE_MODE) {
    await api.update({
      documentId,
      data: { ...shared, ...translations[PRIMARY_LOCALE] },
      locale: PRIMARY_LOCALE,
      status: 'published',
    });
    action = 'updated';
  }

  for (const locale of LOCALES) {
    if (locale === PRIMARY_LOCALE) continue;
    if (!translations[locale]) continue;
    const translated = await api.findOne({ documentId, locale, status: 'published' });
    if (translated && !UPDATE_MODE) continue;
    // update() по несуществующей локали её создаёт и публикует.
    await api.update({
      documentId,
      data: { ...shared, ...translations[locale] },
      locale,
      status: 'published',
    });
    if (action === 'skipped') action = 'updated';
  }

  return { documentId, action };
}

/**
 * Ищет запись на основной локали по wikidata_id, с откатом на имя/заголовок
 * для записей, залитых до появления этого поля. Найдя по имени, проставляет
 * wikidata_id даже вне --update: это точечный бэкфилл ключа, а не перезапись
 * контента, так что ручные правки из админки уцелеют.
 */
function findByStableKey(strapi, uid, { wikidataId, slug, nameField, nameValue }) {
  return async () => {
    const api = docs(strapi, uid);

    if (wikidataId) {
      const [byQid] = await api.findMany({
        filters: { wikidata_id: wikidataId },
        locale: PRIMARY_LOCALE,
        status: 'published',
        limit: 1,
      });
      if (byQid) return byQid;
    }

    // У категорий и техник нет wikidata_id: они курируемые, с собственным
    // ключом. Ищем по слагу — он выведен из этого ключа и переживает
    // переименование, а вот поиск по отображаемому имени ломается на первой
    // же правке формулировки и приводит к попытке создать дубль.
    if (slug) {
      const [bySlug] = await api.findMany({
        filters: { slug },
        locale: PRIMARY_LOCALE,
        status: 'published',
        limit: 1,
      });
      if (bySlug) return bySlug;
    }

    const [byName] = await api.findMany({
      filters: { [nameField]: nameValue },
      locale: PRIMARY_LOCALE,
      status: 'published',
      limit: 1,
    });
    if (!byName) return null;

    if (wikidataId && !byName.wikidata_id) {
      await api.update({
        documentId: byName.documentId,
        data: { wikidata_id: wikidataId },
        locale: PRIMARY_LOCALE,
        status: 'published',
      });
      log(`  ↩ проставлен wikidata_id ${wikidataId} записи «${nameValue}»`);
    }
    return byName;
  };
}

/** Локализуемые поля справочника: имя, слаг и (у музеев) город. */
const referenceTranslations = (item) =>
  Object.fromEntries(
    LOCALES.filter((locale) => item.translations[locale]).map((locale) => {
      const source = item.translations[locale];
      return [
        locale,
        { name: source.name, slug: item.slug, ...(source.city ? { city: source.city } : {}) },
      ];
    })
  );

/* ------------------------------------------------------------------ *
 * Основной проход
 * ------------------------------------------------------------------ */

async function seed(strapi) {
  const stats = { created: 0, updated: 0, skipped: 0 };
  const failures = [];
  const track = (action) => stats[action]++;

  /** Заливает справочник целиком и возвращает Map<ключ, documentId>. */
  const seedReference = async (uid, items, label) => {
    const byKey = new Map();
    for (const item of items) {
      const key = item.wikidata_id || item.key;
      const { documentId, action } = await upsertLocalized(strapi, uid, {
        findPrimary: findByStableKey(strapi, uid, {
          wikidataId: item.wikidata_id,
          slug: item.slug,
          nameField: 'name',
          nameValue: item.translations[PRIMARY_LOCALE].name,
        }),
        shared: item.wikidata_id ? { wikidata_id: item.wikidata_id } : {},
        translations: referenceTranslations(item),
      });
      byKey.set(key, documentId);
      track(action);
    }
    log(`${label}: ${byKey.size}`);
    return byKey;
  };

  // Порядок обязателен: связи резолвятся в локали источника и падают, если
  // целевой локали ещё нет. Значит справочники должны существовать во ВСЕХ
  // локалях до того, как записывается первая картина.
  const countries = await seedReference('api::country.country', DATA.countries, 'страны');
  const museums = await seedReference('api::museum.museum', DATA.museums, 'музеи');
  const categories = await seedReference('api::category.category', DATA.categories, 'категории');
  const techniques = await seedReference('api::technique.technique', DATA.techniques, 'техники');

  const authors = new Map();
  for (const author of DATA.authors) {
    const { documentId, action } = await upsertLocalized(strapi, 'api::author.author', {
      findPrimary: findByStableKey(strapi, 'api::author.author', {
        wikidataId: author.wikidata_id,
        slug: author.slug,
        nameField: 'name',
        nameValue: author.translations[PRIMARY_LOCALE].name,
      }),
      shared: {
        wikidata_id: author.wikidata_id,
        country: author.country ? countries.get(author.country) : undefined,
      },
      translations: Object.fromEntries(
        LOCALES.filter((locale) => author.translations[locale]).map((locale) => [
          locale,
          {
            name: author.translations[locale].name,
            slug: author.slug,
            ...(author.translations[locale].bio ? { bio: author.translations[locale].bio } : {}),
          },
        ])
      ),
    });
    authors.set(author.wikidata_id, documentId);
    track(action);
  }
  log(`авторы: ${authors.size}`);

  const queue = ONLY
    ? DATA.artworks.filter((a) => ONLY.includes(a.wikidata_id))
    : DATA.artworks;
  if (ONLY) log(`картины: обрабатываю только ${queue.length} из ${DATA.artworks.length}`);

  for (const [index, artwork] of queue.entries()) {
    const position = `${String(index + 1).padStart(3)}/${queue.length}`;
    const title = artwork.translations[PRIMARY_LOCALE].title;
    try {
      let imageId;
      if (!SKIP_IMAGES) {
        const image = await uploadImage(strapi, artwork.image);
        imageId = image.id;
      }

      const { action } = await upsertLocalized(strapi, 'api::artwork.artwork', {
        findPrimary: findByStableKey(strapi, 'api::artwork.artwork', {
          wikidataId: artwork.wikidata_id,
          nameField: 'title',
          nameValue: title,
        }),
        shared: {
          wikidata_id: artwork.wikidata_id,
          popularity: artwork.popularity,
          painted_year: artwork.painted_year,
          height_cm: artwork.height_cm,
          width_cm: artwork.width_cm,
          source_url: artwork.source_url,
          license: artwork.license,
          credit: artwork.credit,
          author: artwork.author ? authors.get(artwork.author) : undefined,
          museum: artwork.museum ? museums.get(artwork.museum) : undefined,
          category: artwork.category ? categories.get(artwork.category) : undefined,
          technique: artwork.technique ? techniques.get(artwork.technique) : undefined,
          // Картинку трогаем только при создании: заново не заливаем,
          // чтобы --update не сбрасывал вручную заменённое изображение.
          ...(imageId ? { image: imageId } : {}),
        },
        translations: Object.fromEntries(
          LOCALES.filter((locale) => artwork.translations[locale]).map((locale) => [
            locale,
            {
              title: artwork.translations[locale].title,
              slug: artwork.slug,
              ...(artwork.translations[locale].description
                ? { description: artwork.translations[locale].description }
                : {}),
            },
          ])
        ),
      });

      track(action);
      log(`  ${position} ${artwork.wikidata_id} «${title}» — ${action}`);
    } catch (error) {
      failures.push({ id: artwork.wikidata_id, title, message: error.message });
      log(`  ${position} ${artwork.wikidata_id} «${title}» ✗ ${error.message}`);
    }
  }

  return { stats, failures };
}

(async () => {
  const problems = validateData(DATA);
  if (problems.length) {
    console.error(`[seed] данные не прошли проверку (${problems.length}):`);
    problems.forEach((p) => console.error(`  · ${p}`));
    process.exit(1);
  }
  log(`данные проверены: ${DATA.artworks.length} картин, локали ${LOCALES.join('/')}`);

  const { createStrapi } = require('@strapi/strapi');
  const appDir = process.cwd();
  const app = await createStrapi({ appDir, distDir: path.join(appDir, 'dist') }).load();

  const startedAt = Date.now();
  let failures = [];

  try {
    const result = await seed(app);
    failures = result.failures;
    const { stats } = result;
    const seconds = Math.round((Date.now() - startedAt) / 1000);
    log(
      `готово за ${seconds} c${UPDATE_MODE ? ' (режим --update)' : ''} — создано: ${stats.created}, ` +
        `обновлено: ${stats.updated}, без изменений: ${stats.skipped}`
    );
    if (failures.length) {
      log(`не удалось: ${failures.length}`);
      failures.forEach((f) => log(`  · ${f.id} «${f.title}» — ${f.message}`));
      log(`повторить только их: npm run seed -- --only=${failures.map((f) => f.id).join(',')}`);
    }
  } finally {
    await app.destroy();
  }

  process.exit(failures.length ? 1 : 0);
})().catch((error) => {
  console.error('[seed] упал:', error.stack || error);
  process.exit(1);
});
