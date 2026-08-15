/**
 * Наполнение каталога стартовым контентом на узбекском.
 *
 *   docker compose exec strapi npm run seed
 *
 * Идемпотентен: ищет записи по уникальному имени (для справочников) либо по
 * заголовку (для картин) и создаёт только недостающие. Повторный запуск
 * ничего не дублирует и ничего не перезаписывает.
 *
 * Изображения скачиваются с Wikimedia Commons при первом запуске и кешируются
 * в .tmp/seed-images (в .gitignore), поэтому в репозитории их нет.
 * В seed-data.json у каждой картины указаны ссылка на страницу Commons
 * и основание общественного достояния.
 */
const fs = require('fs');
const path = require('path');
const https = require('https');

const LOCALE = 'uz';
const DATA = require('./seed-data.json');
const IMAGE_CACHE = path.join(process.cwd(), '.tmp', 'seed-images');

// По умолчанию скрипт только досоздаёт недостающее и НИКОГДА не трогает
// существующие записи — чтобы правки, сделанные вручную через админку,
// не затирались. Флаг --update включает перезапись полей из seed-data.json
// (нужен, например, когда в схему добавили поля и надо их дозаполнить):
//   docker compose exec strapi npm run seed -- --update
const UPDATE_MODE = process.argv.includes('--update');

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
// Wikimedia отдаёт 429 уже после пары запросов подряд, поэтому пауза щедрая:
// шесть картинок скачиваются один раз, дальше берутся из кеша.
const PAUSE_BETWEEN_DOWNLOADS_MS = 8000;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** Одна попытка скачивания. Резолвится в true, если файл записан. */
function fetchToFile(url, destination) {
  return new Promise((resolve, reject) => {
    const request = (targetUrl, redirectsLeft) => {
      https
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

          const file = fs.createWriteStream(destination);
          response.pipe(file);
          file.on('finish', () => file.close(() => resolve()));
          file.on('error', (err) => fs.unlink(destination, () => reject(err)));
        })
        .on('error', reject);
    };

    request(url, 5);
  });
}

/** Скачивает файл, если его ещё нет в кеше. Повторяет при 429/503. */
async function download(url, destination, attempts = 4) {
  if (fs.existsSync(destination) && fs.statSync(destination).size > 0) {
    return { path: destination, cached: true };
  }

  for (let attempt = 1; attempt <= attempts; attempt++) {
    try {
      await fetchToFile(url, destination);
      return { path: destination, cached: false };
    } catch (error) {
      const canRetry = RETRY_STATUSES.has(error.statusCode) && attempt < attempts;
      if (!canRetry) {
        throw error;
      }
      const waitMs = (error.retryAfter ? error.retryAfter * 1000 : 0) || attempt * 15000;
      log(`  ${error.statusCode} от Wikimedia, повтор через ${waitMs / 1000} c (попытка ${attempt}/${attempts - 1})`);
      await sleep(waitMs);
    }
  }

  throw new Error(`Не удалось скачать ${url}`);
}

/**
 * Находит запись по фильтру, создаёт или (в режиме --update) обновляет.
 * Возвращает { doc, action } где action — 'created' | 'updated' | 'skipped'.
 */
async function findOrCreate(strapi, uid, filters, data) {
  const [existing] = await strapi.documents(uid).findMany({
    filters,
    locale: LOCALE,
    status: 'published',
    limit: 1,
  });

  if (existing) {
    if (!UPDATE_MODE) {
      return { doc: existing, action: 'skipped' };
    }
    const doc = await strapi.documents(uid).update({
      documentId: existing.documentId,
      data,
      locale: LOCALE,
      status: 'published',
    });
    return { doc: doc || existing, action: 'updated' };
  }

  const doc = await strapi.documents(uid).create({
    data,
    locale: LOCALE,
    status: 'published',
  });

  return { doc, action: 'created' };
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
  if (!cached) {
    await sleep(PAUSE_BETWEEN_DOWNLOADS_MS);
  }

  // Поле именно originalFilename (строчная «n») — так его читает
  // @strapi/upload; при опечатке файл молча сохраняется как «unamed».
  const [file] = await strapi.plugin('upload').service('upload').upload({
    data: {},
    files: {
      filepath: localPath,
      originalFilename: image.file_name,
      mimetype: 'image/jpeg',
      size: fs.statSync(localPath).size,
    },
  });

  return { id: file.id, created: true };
}

async function seed(strapi) {
  const stats = { created: 0, updated: 0, skipped: 0 };
  const track = (action) => stats[action]++;

  /** Заливает справочник целиком и возвращает Map<name, documentId>. */
  const seedReference = async (uid, items, label) => {
    const byName = new Map();
    for (const item of items) {
      const { doc, action } = await findOrCreate(strapi, uid, { name: item.name }, item);
      byName.set(item.name, doc.documentId);
      track(action);
    }
    log(`${label}: ${byName.size}`);
    return byName;
  };

  // Справочники идут первыми: на них ссылаются авторы и картины.
  const countries = await seedReference('api::country.country', DATA.countries, 'страны');
  const museums = await seedReference('api::museum.museum', DATA.museums, 'музеи');
  const categories = await seedReference('api::category.category', DATA.categories, 'категории');
  const techniques = await seedReference('api::technique.technique', DATA.techniques, 'техники');

  const authors = new Map();
  for (const author of DATA.authors) {
    const { doc, action } = await findOrCreate(
      strapi,
      'api::author.author',
      { name: author.name },
      {
        name: author.name,
        slug: author.slug,
        bio: author.bio,
        country: countries.get(author.country),
      }
    );
    authors.set(author.name, doc.documentId);
    track(action);
  }
  log(`авторы: ${authors.size}`);

  for (const artwork of DATA.artworks) {
    const [existing] = await strapi.documents('api::artwork.artwork').findMany({
      filters: { title: artwork.title },
      locale: LOCALE,
      status: 'published',
      limit: 1,
    });

    const fields = {
      title: artwork.title,
      slug: artwork.slug,
      description: artwork.description,
      painted_year: artwork.painted_year,
      height_cm: artwork.height_cm,
      width_cm: artwork.width_cm,
      author: authors.get(artwork.author),
      museum: museums.get(artwork.museum),
      category: categories.get(artwork.category),
      technique: techniques.get(artwork.technique),
    };

    if (existing) {
      if (!UPDATE_MODE) {
        track('skipped');
        continue;
      }
      // Изображение уже привязано — заново не заливаем.
      await strapi.documents('api::artwork.artwork').update({
        documentId: existing.documentId,
        data: fields,
        locale: LOCALE,
        status: 'published',
      });
      track('updated');
      log(`  обновлена «${artwork.title}»`);
      continue;
    }

    const image = await uploadImage(strapi, artwork.image);
    await strapi.documents('api::artwork.artwork').create({
      data: { ...fields, image: image.id },
      locale: LOCALE,
      status: 'published',
    });
    track('created');
    log(`  картина «${artwork.title}»`);
  }
  log(`картины: ${DATA.artworks.length}`);

  return stats;
}

(async () => {
  const { createStrapi } = require('@strapi/strapi');
  const appDir = process.cwd();
  const app = await createStrapi({ appDir, distDir: path.join(appDir, 'dist') }).load();

  try {
    const stats = await seed(app);
    log(
      `готово${UPDATE_MODE ? ' (режим --update)' : ''} — создано: ${stats.created}, ` +
        `обновлено: ${stats.updated}, без изменений: ${stats.skipped}`
    );
  } finally {
    await app.destroy();
  }

  process.exit(0);
})().catch((error) => {
  console.error('[seed] упал:', error.stack || error);
  process.exit(1);
});
