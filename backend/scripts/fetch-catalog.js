/**
 * Генератор каталога: Wikidata + Wikimedia Commons -> scripts/seed-data.json.
 *
 * Запускается НА ХОСТЕ (нужна сеть, контейнеру она для этого не нужна):
 *
 *   node scripts/fetch-catalog.js --refresh   # сеть -> .tmp/wikidata-cache.json
 *   node scripts/fetch-catalog.js             # кеш -> scripts/seed-data.json
 *   node scripts/fetch-catalog.js --report    # разбор кеша, ничего не пишет
 *
 * Две фазы намеренно разделены: раскладку по справочникам приходится крутить
 * много раз, и на кеше это секунды без единого запроса наружу.
 *
 * Результат — seed-data.json — коммитится и читается человеком. В этом весь
 * смысл: половина узбекских строк машинные, описания шаблонные, и всё это
 * должно пройти вычитку до попадания в CMS, которую читают посетители.
 * Ручные правки живут в scripts/overrides.uz.json и переживают перегенерацию.
 */
'use strict';

const fs = require('fs');
const path = require('path');

const SCRIPTS_DIR = __dirname;
const BACKEND_DIR = path.join(SCRIPTS_DIR, '..');
const CACHE_PATH = path.join(BACKEND_DIR, '.tmp', 'wikidata-cache.json');
const OUTPUT_PATH = path.join(SCRIPTS_DIR, 'seed-data.json');
const OVERRIDES_PATH = path.join(SCRIPTS_DIR, 'overrides.uz.json');

const REFRESH = process.argv.includes('--refresh');
const REPORT_ONLY = process.argv.includes('--report');
const ALLOW_UNMAPPED = process.argv.includes('--allow-unmapped');

const TARGET_COUNT = 100;
const LOCALES = ['uz', 'ru', 'en'];
const PRIMARY = 'uz';

const USER_AGENT = 'art-catalog-seed/1.0 (personal art catalog project; contact via repository)';
const WDQS = 'https://query.wikidata.org/sparql';
const WD_API = 'https://www.wikidata.org/w/api.php';
const COMMONS_API = 'https://commons.wikimedia.org/w/api.php';

const log = (msg) => console.error(`[fetch] ${msg}`);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/* ================================================================== *
 * Свойства Wikidata, которые нам нужны
 * ================================================================== */

const P = {
  instanceOf: 'P31',
  creator: 'P170',
  inception: 'P571',
  height: 'P2048',
  width: 'P2049',
  location: 'P276',
  collection: 'P195',
  material: 'P186',
  movement: 'P135',
  genre: 'P136',
  copyright: 'P6216',
  image: 'P18',
  citizenship: 'P27',
  died: 'P570',
  born: 'P569',
  admin: 'P131',
  country: 'P17',
  // P276 у картины сплошь и рядом указывает на зал («Salle des États»),
  // а не на музей. Зал связан с музеем через P361 «часть от».
  partOf: 'P361',
};
// Кешируем только эти свойства: сущности вроде «Моны Лизы» весят под мегабайт,
// а нам из них нужно полтора десятка полей.
const KEEP_PROPS = new Set(Object.values(P));

const Q = {
  painting: 'Q3305213',
  publicDomain: 'Q19652',
  human: 'Q5',
};

/**
 * Современные страны, к которым сводятся исторические государства из P27
 * (см. COUNTRY_NORMALISATION в lib/build-catalog.js). На них никто из картин
 * не ссылается напрямую, поэтому в обычные проходы они не попадают —
 * забираем явно, иначе у авторов не окажется страны.
 */
const EXTRA_QIDS = [
  'Q142', 'Q55', 'Q31', 'Q38', 'Q29', 'Q183', 'Q159', 'Q145',
  'Q40', 'Q33', 'Q17', 'Q30', 'Q34', 'Q39', 'Q96',
];

/* ================================================================== *
 * Сетевой слой
 * ================================================================== */

async function request(url, { accept = 'application/json', attempts = 4 } = {}) {
  for (let attempt = 1; attempt <= attempts; attempt++) {
    try {
      const response = await fetch(url, {
        headers: { 'User-Agent': USER_AGENT, Accept: accept },
      });
      if (response.ok) return await response.json();
      if (![429, 500, 502, 503, 504].includes(response.status) || attempt === attempts) {
        throw new Error(`HTTP ${response.status} — ${url.slice(0, 120)}`);
      }
      const retryAfter = Number(response.headers.get('retry-after')) || 0;
      const waitMs = retryAfter * 1000 || attempt * 20000;
      log(`  ${response.status}, повтор через ${waitMs / 1000} c (попытка ${attempt}/${attempts - 1})`);
      await sleep(waitMs);
    } catch (error) {
      if (attempt === attempts) throw error;
      log(`  ${error.message}; повтор через ${attempt * 10} c`);
      await sleep(attempt * 10000);
    }
  }
  throw new Error(`не удалось получить ${url}`);
}

/**
 * Запрос к WDQS. Держим его нарочито узким: широкие запросы с десятком
 * OPTIONAL стабильно отваливаются по 504, поэтому здесь только отбор QID,
 * а всё обогащение идёт через wbgetentities.
 */
async function sparql(query) {
  const url = `${WDQS}?${new URLSearchParams({ query })}`;
  const data = await request(url, { accept: 'application/sparql-results+json' });
  return data.results.bindings;
}

/** Сущности пачками по 50 — предел wbgetentities. */
async function fetchEntities(qids) {
  const unique = [...new Set(qids)].filter((q) => /^Q\d+$/.test(q));
  const result = new Map();

  for (let i = 0; i < unique.length; i += 50) {
    const chunk = unique.slice(i, i + 50);
    const url = `${WD_API}?${new URLSearchParams({
      action: 'wbgetentities',
      // ids склеиваются через | и БЕЗ завершающего перевода строки:
      // лишний \n инвалидирует весь пакет с no-such-entity.
      ids: chunk.join('|'),
      props: 'labels|aliases|claims',
      languages: 'uz|uz-latn|uz-cyrl|ru|en',
      format: 'json',
    })}`;
    const data = await request(url);
    for (const [qid, entity] of Object.entries(data.entities || {})) {
      if (entity.missing !== undefined) continue;
      result.set(qid, pruneEntity(entity));
    }
    log(`  сущности ${Math.min(i + 50, unique.length)}/${unique.length}`);
    await sleep(300);
  }
  return result;
}

/** Оставляем только нужные свойства — иначе кеш разрастается до сотен мегабайт. */
function pruneEntity(entity) {
  const claims = {};
  for (const [prop, statements] of Object.entries(entity.claims || {})) {
    if (!KEEP_PROPS.has(prop)) continue;
    claims[prop] = statements.map((s) => ({
      rank: s.rank,
      mainsnak: { datavalue: s.mainsnak.datavalue, snaktype: s.mainsnak.snaktype },
    }));
  }
  const labels = Object.fromEntries(
    Object.entries(entity.labels || {}).map(([lang, v]) => [lang, v.value])
  );
  const aliases = Object.fromEntries(
    Object.entries(entity.aliases || {}).map(([lang, list]) => [lang, list.map((a) => a.value)])
  );
  return { id: entity.id, labels, aliases, claims };
}

/** Сведения о файлах Commons: прямая ссылка, MIME, размеры, лицензия, атрибуция. */
async function fetchImageInfo(fileNames) {
  const unique = [...new Set(fileNames)];
  const result = new Map();

  for (let i = 0; i < unique.length; i += 50) {
    const chunk = unique.slice(i, i + 50);
    const url = `${COMMONS_API}?${new URLSearchParams({
      action: 'query',
      format: 'json',
      formatversion: '2',
      titles: chunk.map((f) => `File:${f}`).join('|'),
      prop: 'imageinfo',
      iiprop: 'url|size|mime|extmetadata',
      iiurlwidth: '1600',
      iiextmetadatafilter: 'LicenseShortName|UsageTerms|Artist|Credit|LicenseUrl',
    })}`;
    const data = await request(url);
    for (const page of data.query?.pages || []) {
      const title = page.title.replace(/^File:/, '');
      if (page.missing || !page.imageinfo?.length) {
        result.set(title, { missing: true });
        continue;
      }
      const info = page.imageinfo[0];
      const meta = info.extmetadata || {};
      const plain = (value) =>
        value ? String(value.value).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() : null;
      result.set(title, {
        thumburl: info.thumburl || info.url,
        thumbwidth: info.thumbwidth,
        thumbheight: info.thumbheight,
        mime: info.mime,
        descriptionurl: info.descriptionurl,
        license: plain(meta.LicenseShortName),
        usageTerms: plain(meta.UsageTerms),
        artist: plain(meta.Artist),
        credit: plain(meta.Credit),
      });
    }
    log(`  файлы Commons ${Math.min(i + 50, unique.length)}/${unique.length}`);
    await sleep(300);
  }
  return result;
}

/* ================================================================== *
 * Чтение утверждений
 * ================================================================== */

const statements = (entity, prop) => entity?.claims?.[prop] || [];

/** Значения предпочтительного ранга, иначе обычного. Deprecated отбрасываем. */
function ranked(entity, prop) {
  const all = statements(entity, prop).filter((s) => s.rank !== 'deprecated' && s.mainsnak.datavalue);
  const preferred = all.filter((s) => s.rank === 'preferred');
  return (preferred.length ? preferred : all).map((s) => s.mainsnak.datavalue);
}

const qids = (entity, prop) =>
  ranked(entity, prop)
    .filter((v) => v.type === 'wikibase-entityid')
    .map((v) => v.value.id);

const firstQid = (entity, prop) => qids(entity, prop)[0] ?? null;

/**
 * Величина в сантиметрах. Единица в Wikidata приходит QID'ом и это далеко не
 * всегда сантиметры: картина, записанная в миллиметрах, превратилась бы
 * в 7370 см и разнесла вёрстку. Неизвестная единица — ошибка, а не догадка.
 */
const CM_FACTOR = {
  Q174728: 1, // сантиметр
  Q174789: 0.1, // миллиметр
  Q11573: 100, // метр
  Q218593: 2.54, // дюйм
  Q3277302: 30.48, // фут
};

function centimetres(entity, prop) {
  const value = ranked(entity, prop).find((v) => v.type === 'quantity')?.value;
  if (!value) return { value: null };
  const unit = String(value.unit || '').split('/').pop();
  const factor = CM_FACTOR[unit];
  if (!factor) return { value: null, unknownUnit: unit };
  return { value: Math.round(Math.abs(Number(value.amount)) * factor * 10) / 10 };
}

/** Год создания. precision < 9 — это век или десятилетие, год выдумывать не станем. */
function inceptionYear(entity) {
  const times = ranked(entity, P.inception)
    .filter((v) => v.type === 'time' && v.value.precision >= 9)
    .map((v) => {
      const match = /^([+-]\d+)-/.exec(v.value.time);
      return match ? Number(match[1]) : null;
    })
    .filter((y) => y !== null);
  return times.length ? Math.min(...times) : null;
}

const deathYear = (entity) => {
  const times = ranked(entity, P.died)
    .filter((v) => v.type === 'time' && v.value.precision >= 9)
    .map((v) => Number(/^([+-]\d+)-/.exec(v.value.time)?.[1]));
  return times.length ? Math.min(...times.filter(Number.isFinite)) : null;
};

/* ================================================================== *
 * Фаза 1 — сбор
 * ================================================================== */

/** Полосы по числу языковых версий: один широкий запрос с сортировкой отваливается по 504. */
const BANDS = [
  [45, 9999],
  [35, 44],
  [28, 34],
  [22, 27],
  [18, 21],
];

async function collect(pinned) {
  const candidates = new Map();

  for (const [lo, hi] of BANDS) {
    const rows = await sparql(`SELECT ?item ?linkcount WHERE {
  ?item wdt:${P.instanceOf} wd:${Q.painting} ; wikibase:sitelinks ?linkcount .
  FILTER(?linkcount >= ${lo} && ?linkcount <= ${hi})
}`);
    for (const row of rows) {
      candidates.set(row.item.value.split('/').pop(), Number(row.linkcount.value));
    }
    log(`полоса ${lo}–${hi}: +${rows.length}, всего ${candidates.size}`);
    // Берём с запасом: часть отсеется на копирайте, размерах и картинках.
    if (candidates.size >= TARGET_COUNT * 1.7) break;
    await sleep(1000);
  }

  for (const qid of pinned) if (!candidates.has(qid)) candidates.set(qid, 0);

  log(`кандидатов: ${candidates.size}`);
  const artworks = await fetchEntities([...candidates.keys()]);

  // Второй проход: всё, на что ссылаются картины.
  const secondary = [];
  for (const entity of artworks.values()) {
    secondary.push(
      ...qids(entity, P.creator),
      ...qids(entity, P.location),
      ...qids(entity, P.collection),
      ...qids(entity, P.material),
      ...qids(entity, P.movement),
      ...qids(entity, P.genre)
    );
  }
  log(`вторичных сущностей: ${new Set(secondary).size}`);
  const related = await fetchEntities(secondary);

  // Третий проход: гражданство авторов и административная цепочка музеев
  // (P276 нередко указывает на зал или здание, а не на город).
  const tertiary = [];
  for (const entity of related.values()) {
    tertiary.push(
      ...qids(entity, P.citizenship),
      ...qids(entity, P.admin),
      ...qids(entity, P.country),
      ...qids(entity, P.partOf)
    );
  }
  const extra = await fetchEntities(tertiary.filter((q) => !related.has(q)));

  // Ещё один шаг вверх по P131: район -> город. Плюс современные страны,
  // к которым сводятся исторические государства.
  const fourth = [...EXTRA_QIDS];
  for (const entity of extra.values()) fourth.push(...qids(entity, P.admin));
  const extra2 = await fetchEntities(
    fourth.filter((q) => !related.has(q) && !extra.has(q) && !artworks.has(q))
  );

  const entities = new Map([...artworks, ...related, ...extra, ...extra2]);

  const files = [];
  for (const entity of artworks.values()) {
    const file = ranked(entity, P.image).find((v) => v.type === 'string')?.value;
    if (file) files.push(file);
  }
  log(`файлов Commons: ${new Set(files).size}`);
  const images = await fetchImageInfo(files);

  return {
    fetched_at: new Date().toISOString().slice(0, 10),
    sitelinks: Object.fromEntries(candidates),
    entities: Object.fromEntries(entities),
    images: Object.fromEntries(images),
  };
}

/* ================================================================== *
 * main
 * ================================================================== */

function readOverrides() {
  if (!fs.existsSync(OVERRIDES_PATH)) return {};
  return JSON.parse(fs.readFileSync(OVERRIDES_PATH, 'utf8'));
}

async function main() {
  const overrides = readOverrides();
  const pinned = overrides._pinned?.artworks || [];

  if (REFRESH) {
    const cache = await collect(pinned);
    fs.mkdirSync(path.dirname(CACHE_PATH), { recursive: true });
    fs.writeFileSync(CACHE_PATH, JSON.stringify(cache));
    const mb = (fs.statSync(CACHE_PATH).size / 1e6).toFixed(1);
    log(`кеш записан: ${CACHE_PATH} (${mb} МБ, сущностей ${Object.keys(cache.entities).length})`);
    return;
  }

  if (!fs.existsSync(CACHE_PATH)) {
    log(`кеша нет. Сначала: node scripts/fetch-catalog.js --refresh`);
    process.exit(1);
  }

  const cache = JSON.parse(fs.readFileSync(CACHE_PATH, 'utf8'));
  const { build } = require('./lib/build-catalog');
  const { data, review } = build(cache, overrides, {
    target: TARGET_COUNT,
    locales: LOCALES,
    primary: PRIMARY,
    allowUnmapped: ALLOW_UNMAPPED,
    reportOnly: REPORT_ONLY,
  });

  if (REPORT_ONLY) return;

  fs.writeFileSync(OUTPUT_PATH, `${JSON.stringify(data, null, 2)}\n`);
  log(`записано: ${OUTPUT_PATH} — картин ${data.artworks.length}`);
  if (review.blocking.length && !ALLOW_UNMAPPED) process.exit(1);
}

main().catch((error) => {
  console.error('[fetch] упал:', error.stack || error);
  process.exit(1);
});
