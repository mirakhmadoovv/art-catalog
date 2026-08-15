/**
 * Раскладка кеша Wikidata по справочникам каталога.
 *
 * Вызывается из scripts/fetch-catalog.js. Сети здесь нет — только кеш на
 * входе и seed-data.json на выходе, поэтому раскладку можно крутить сколько
 * угодно раз за секунды.
 *
 * Словари техник и категорий — курируемые, а не зеркало Wikidata: у P186
 * и P135/P136 длинный хвост, и если брать его как есть, справочник обрастёт
 * десятками мусорных строк вроде «бобровая доска». Всё, что не покрыто
 * белым списком, попадает в отчёт, а генератор выходит с ошибкой.
 */
'use strict';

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
  admin: 'P131',
  country: 'P17',
  partOf: 'P361',
};

const Q_PUBLIC_DOMAIN = 'Q19652';
// Страна в P276 — это «работа находится в такой-то стране», а не музей.
const COUNTRY_KINDS = new Set(['Q6256', 'Q3624078', 'Q1520223', 'Q15634554']);
const Q_WOODBLOCK_PRINT = 'Q28913685';

/* ------------------------------------------------------------------ *
 * Словари
 * ------------------------------------------------------------------ */

// Порядок важен: от частного к общему, первое совпадение выигрывает.
// `needs` — все QID должны присутствовать; `instance` — совпадение по P31.
const TECHNIQUE_RULES = [
  { instance: [Q_WOODBLOCK_PRINT], key: 'woodblock-print' },
  { needs: ['Q274988', 'Q2547819'], key: 'fresco' },
  { needs: ['Q296955', 'Q12321255'], key: 'oil-on-canvas' },
  { needs: ['Q296955', 'PANEL'], key: 'oil-on-panel' },
  { needs: ['Q175166', 'Q12321255'], key: 'tempera-on-canvas' },
  { needs: ['Q175166', 'PANEL'], key: 'tempera-on-panel' },
  { needs: ['Q175166'], key: 'tempera' },
  { needs: ['Q296955'], key: 'oil' },
];

// Деревянная основа приходит десятком разных QID — дуб, тополь, орех, липа.
const PANEL_QIDS = new Set([
  'Q106857709', 'Q106857823', 'Q106857865', 'Q107103575', 'Q107103548',
  'Q2075708', 'Q287', 'Q2453469', 'Q3155607', 'Q106857865',
]);

const TECHNIQUES = {
  'oil-on-canvas': { uz: "Moybo'yoq, xolst", ru: 'Холст, масло', en: 'Oil on canvas' },
  'oil-on-panel': { uz: "Moybo'yoq, yog'och", ru: 'Дерево, масло', en: 'Oil on panel' },
  oil: { uz: "Moybo'yoq", ru: 'Масло', en: 'Oil paint' },
  'tempera-on-canvas': { uz: 'Tempera, xolst', ru: 'Холст, темпера', en: 'Tempera on canvas' },
  'tempera-on-panel': { uz: "Tempera, yog'och", ru: 'Дерево, темпера', en: 'Tempera on panel' },
  tempera: { uz: 'Tempera', ru: 'Темпера', en: 'Tempera' },
  'woodblock-print': { uz: "Yog'och bosma", ru: 'Ксилография', en: 'Woodblock print' },
  fresco: { uz: 'Freska', ru: 'Фреска', en: 'Fresco' },
};

// Категория = художественное направление (P135). Дробные школы сведены
// в узнаваемые группы: витрине нужен фильтр, а не искусствоведческий атлас.
const MOVEMENT_TO_CATEGORY = {
  Q1474884: 'renaissance', Q1472236: 'renaissance', Q1404472: 'renaissance',
  Q610877: 'renaissance', Q610687: 'renaissance', Q913340: 'renaissance',
  Q2914470: 'renaissance', Q2455000: 'renaissance', Q443153: 'renaissance',
  Q37853: 'baroque', Q6076361: 'baroque', Q6076358: 'baroque',
  Q2352880: 'baroque', Q530936: 'baroque',
  Q131808: 'mannerism',
  Q122960: 'rococo',
  Q14378: 'neoclassicism', Q577147: 'neoclassicism',
  Q37068: 'romanticism',
  Q10857409: 'realism', Q2642826: 'realism', Q4745527: 'realism', Q837024: 'realism',
  Q189458: 'academic-art',
  Q40415: 'impressionism',
  Q166713: 'post-impressionism', Q150091: 'post-impressionism',
  Q164800: 'symbolism',
  Q34636: 'art-nouveau',
  Q80113: 'expressionism', Q177725: 'expressionism',
  Q42934: 'cubism',
  Q39427: 'surrealism',
  Q42865: 'orientalism',
};

// Жанр (P136) — запасной вариант, когда направление не указано.
// Укиё-э живёт здесь же: в Wikidata это жанр, но для витрины — школа.
const GENRE_TO_CATEGORY = {
  Q185905: 'ukiyo-e',
  Q2864737: 'religious-art',
  Q3374376: 'mythological-painting',
  Q134307: 'portrait', Q1551015: 'portrait', Q192110: 'portrait', Q1433099: 'portrait',
  Q191163: 'landscape', Q1935974: 'landscape',
  Q742333: 'history-painting', Q3374353: 'history-painting',
  Q1047337: 'genre-art',
  Q40446: 'nude',
  Q170571: 'still-life',
  Q2839016: 'allegory',
  Q158607: 'marine-art',
  Q5448026: 'figure-painting',
};

const CATEGORIES = {
  renaissance: { uz: "Uyg'onish davri", ru: 'Возрождение', en: 'Renaissance' },
  baroque: { uz: 'Barokko', ru: 'Барокко', en: 'Baroque' },
  mannerism: { uz: 'Manyerizm', ru: 'Маньеризм', en: 'Mannerism' },
  rococo: { uz: 'Rokoko', ru: 'Рококо', en: 'Rococo' },
  neoclassicism: { uz: 'Neoklassitsizm', ru: 'Неоклассицизм', en: 'Neoclassicism' },
  romanticism: { uz: 'Romantizm', ru: 'Романтизм', en: 'Romanticism' },
  realism: { uz: 'Realizm', ru: 'Реализм', en: 'Realism' },
  'academic-art': { uz: 'Akademizm', ru: 'Академизм', en: 'Academic art' },
  impressionism: { uz: 'Impressionizm', ru: 'Импрессионизм', en: 'Impressionism' },
  'post-impressionism': { uz: 'Postimpressionizm', ru: 'Постимпрессионизм', en: 'Post-Impressionism' },
  symbolism: { uz: 'Simvolizm', ru: 'Символизм', en: 'Symbolism' },
  'art-nouveau': { uz: 'Modern', ru: 'Модерн', en: 'Art Nouveau' },
  expressionism: { uz: 'Ekspressionizm', ru: 'Экспрессионизм', en: 'Expressionism' },
  cubism: { uz: 'Kubizm', ru: 'Кубизм', en: 'Cubism' },
  surrealism: { uz: 'Syurrealizm', ru: 'Сюрреализм', en: 'Surrealism' },
  orientalism: { uz: 'Orientalizm', ru: 'Ориентализм', en: 'Orientalism' },
  'ukiyo-e': { uz: 'Ukiyo-e', ru: 'Укиё-э', en: 'Ukiyo-e' },
  'religious-art': { uz: "Diniy san'at", ru: 'Религиозная живопись', en: 'Religious art' },
  'mythological-painting': { uz: 'Mifologik janr', ru: 'Мифологическая живопись', en: 'Mythological painting' },
  portrait: { uz: 'Portret', ru: 'Портрет', en: 'Portrait' },
  landscape: { uz: 'Manzara', ru: 'Пейзаж', en: 'Landscape' },
  'history-painting': { uz: 'Tarixiy janr', ru: 'Историческая живопись', en: 'History painting' },
  'genre-art': { uz: 'Maishiy janr', ru: 'Бытовой жанр', en: 'Genre art' },
  nude: { uz: 'Nyu', ru: 'Ню', en: 'Nude' },
  'still-life': { uz: 'Natyurmort', ru: 'Натюрморт', en: 'Still life' },
  allegory: { uz: 'Allegoriya', ru: 'Аллегория', en: 'Allegory' },
  'marine-art': { uz: 'Marina', ru: 'Марина', en: 'Marine art' },
  'figure-painting': { uz: 'Figurali kompozitsiya', ru: 'Фигуративная живопись', en: 'Figure painting' },
};

/**
 * Гражданство в Wikidata — историческое государство на момент жизни автора:
 * Герцогство Миланское, Республика Флоренция, Цислейтания, Российская империя.
 * Без сведения к современным странам фильтр «по стране» превращается
 * в справочник по исторической географии на четыре десятка строк.
 */
const COUNTRY_NORMALISATION = {
  Q69323: 'Q142', Q70972: 'Q142', // Франция
  Q170072: 'Q55', Q29999: 'Q55', Q27996474: 'Q55', // Нидерланды
  Q6581823: 'Q31', Q622783: 'Q31', Q159856: 'Q31', // Бельгия: южные Нидерланды,
  Q157109: 'Q31', Q1031430: 'Q31', //                Брабант, бургундские земли
  Q153529: 'Q38', Q148540: 'Q38', Q4948: 'Q38', Q172579: 'Q38', Q170174: 'Q38', // Италия
  Q217196: 'Q29', // Испания
  Q12548: 'Q183', Q27306: 'Q183', Q47261: 'Q183', Q159631: 'Q183', // Германия
  Q34266: 'Q159', Q15180: 'Q159', // Россия
  Q161885: 'Q145', Q174193: 'Q145', // Великобритания
  Q131964: 'Q40', Q533534: 'Q40', // Австрия
  Q62633: 'Q33', // Финляндия
  Q223050: null, // без гражданства
};

// P276 нередко указывает на зал, здание или город, а не на институцию.
const MUSEUM_KINDS = new Set([
  'Q33506', 'Q207694', 'Q1007870', 'Q2087181', 'Q3329412', 'Q28737012',
  'Q1970365', 'Q57815433', 'Q17431399', 'Q2085381', 'Q1007870',
]);
/**
 * «Город» в Wikidata — это не один класс, а полтора десятка: большой город,
 * коммуна Италии, муниципалитет Нидерландов, город-государство. Список собран
 * по факту — из P131 тех музеев, что реально встречаются в наборе.
 * Районы, округа и боро сюда не входят намеренно: с них подъём продолжается
 * (1-й округ Парижа -> Париж, Уэно-кōэн -> Токио).
 */
const CITY_KINDS = new Set([
  'Q515', 'Q1549591', 'Q200250', 'Q51929311', 'Q108178728',
  'Q747074', 'Q2039348', 'Q2074737', 'Q42744322', 'Q1093829',
  'Q4115680', 'Q2264924', 'Q902814', 'Q1187811', 'Q484170', 'Q5119',
]);

/* ------------------------------------------------------------------ *
 * Транслитерация и слаги
 * ------------------------------------------------------------------ */

// Узбекский передаёт иностранные имена через русскую традицию — это
// подтверждают уже опубликованные строки: Винсент Ван Гог -> Vinsent van Gog,
// Клод Моне -> Klod Mone.
const RU_TO_UZ = {
  а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'yo', ж: 'j', з: 'z',
  и: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r',
  с: 's', т: 't', у: 'u', ф: 'f', х: 'x', ц: 'ts', ч: 'ch', ш: 'sh',
  щ: 'sh', ъ: '', ы: 'i', ь: '', э: 'e', ю: 'yu', я: 'ya',
  ў: "o'", қ: 'q', ғ: "g'", ҳ: 'h', ә: 'a', і: 'i', ї: 'i', є: 'ye',
};
const VOWELS_RU = new Set('аеёиоуыэюяaeiou');
// Служебные частицы в именах не капитализируются.
const PARTICLES = new Set(['van', 'von', 'de', 'der', 'den', 'da', 'di', 'du', 'la', 'le', 'el', 'ibn']);

function translitRu(input) {
  if (!input) return null;
  const words = String(input).split(/(\s+|-)/);
  return words
    .map((word) => {
      if (/^\s+$/.test(word) || word === '-') return word;
      let out = '';
      const chars = [...word];
      for (let i = 0; i < chars.length; i++) {
        const ch = chars[i];
        const lower = ch.toLowerCase();
        if (lower === 'е') {
          // «е» в начале слова и после гласной читается как «ye».
          const prev = i > 0 ? chars[i - 1].toLowerCase() : '';
          out += i === 0 || VOWELS_RU.has(prev) || prev === 'ь' || prev === 'ъ' ? 'ye' : 'e';
          continue;
        }
        out += lower in RU_TO_UZ ? RU_TO_UZ[lower] : lower;
      }
      if (!out) return out;
      const isParticle = PARTICLES.has(out.toLowerCase());
      return isParticle ? out.toLowerCase() : out.charAt(0).toUpperCase() + out.slice(1);
    })
    .join('')
    .replace(/\s+/g, ' ')
    .trim();
}

const hasCyrillic = (s) => /[Ѐ-ӿ]/.test(String(s || ''));

const APOSTROPHES = /['’ʻʼ‘`´]/g;

/** Апострофы удаляются, а не превращаются в дефис: Moybo'yoq -> moyboyoq. */
function slugify(input) {
  return String(input || '')
    .replace(APOSTROPHES, '')
    .split('')
    .map((ch) => (hasCyrillic(ch) ? RU_TO_UZ[ch.toLowerCase()] ?? '-' : ch))
    .join('')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/-{2,}/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Дедупликация детерминированная и осмысленная: счётчик перетасовывался бы
 * при каждом изменении набора и ломал бы уже опубликованные URL.
 */
function uniqueSlug(base, discriminator, taken) {
  let slug = base || 'asar';
  if (taken.has(slug) && discriminator) slug = `${base}-${discriminator}`;
  for (let n = 2; taken.has(slug); n++) slug = `${base}${discriminator ? `-${discriminator}` : ''}-${n}`;
  taken.add(slug);
  return slug;
}

/* ------------------------------------------------------------------ *
 * Чтение утверждений
 * ------------------------------------------------------------------ */

const ranked = (entity, prop) => {
  const all = (entity?.claims?.[prop] || []).filter(
    (s) => s.rank !== 'deprecated' && s.mainsnak.datavalue
  );
  const preferred = all.filter((s) => s.rank === 'preferred');
  return (preferred.length ? preferred : all).map((s) => s.mainsnak.datavalue);
};
const qids = (entity, prop) =>
  ranked(entity, prop).filter((v) => v.type === 'wikibase-entityid').map((v) => v.value.id);
const strings = (entity, prop) =>
  ranked(entity, prop).filter((v) => v.type === 'string').map((v) => v.value);

const CM_FACTOR = { Q174728: 1, Q174789: 0.1, Q11573: 100, Q218593: 2.54, Q3277302: 30.48 };

function centimetres(entity, prop) {
  const value = ranked(entity, prop).find((v) => v.type === 'quantity')?.value;
  if (!value) return { value: null };
  const unit = String(value.unit || '').split('/').pop();
  const factor = CM_FACTOR[unit];
  if (factor === undefined) return { value: null, unknownUnit: unit };
  return { value: Math.round(Math.abs(Number(value.amount)) * factor * 10) / 10 };
}

const yearOf = (entity, prop) => {
  const years = ranked(entity, prop)
    .filter((v) => v.type === 'time' && v.value.precision >= 9)
    .map((v) => Number(/^([+-]\d+)-/.exec(v.value.time)?.[1]))
    .filter(Number.isFinite);
  return years.length ? Math.min(...years) : null;
};

/* ------------------------------------------------------------------ *
 * Сборка
 * ------------------------------------------------------------------ */

function build(cache, overrides, options) {
  const { target, locales, primary, allowUnmapped, reportOnly } = options;
  const E = cache.entities;
  const images = cache.images;
  const sitelinks = cache.sitelinks;
  const log = (msg) => console.error(`[fetch] ${msg}`);

  const frozen = new Set(overrides._frozen?.qids || []);
  const pinnedArtworks = new Set(overrides._pinned?.artworks || []);
  const fixups = overrides.fixups || {};

  const review = {
    blocking: [],
    unmapped: { material: new Map(), movement: new Map(), genre: new Map() },
    dropped: { notPublicDomain: 0, noImage: 0, noAuthor: 0, badDimensions: 0 },
    noExactYear: 0,
    implausibleYears: [],
    uzSources: {},
  };
  const bump = (obj, key) => { obj[key] = (obj[key] || 0) + 1; };
  const label = (qid) => E[qid]?.labels?.en || E[qid]?.labels?.ru || qid;

  /* --- узбекская форма: лестница источников, выигрывает верхний --- */
  const resolveUz = (qid, overrideValue, fallbackRu, fallbackEn) => {
    if (overrideValue) return { value: overrideValue, source: 'override' };
    const entity = E[qid];
    const labels = entity?.labels || {};
    const uz = labels.uz;
    // Узбекские метки в Wikidata местами мусорные: встречаются английские
    // строки с опечатками и записи кириллицей. Кириллицу транслитерируем,
    // латиницу берём как есть.
    if (uz && !hasCyrillic(uz)) return { value: uz, source: 'wikidata' };
    if (uz && hasCyrillic(uz)) return { value: translitRu(uz), source: 'translit-uz-cyrl' };
    const alias = entity?.aliases?.uz?.find((a) => !hasCyrillic(a));
    if (alias) return { value: alias, source: 'wikidata-alias' };
    if (labels['uz-latn']) return { value: labels['uz-latn'], source: 'wikidata' };
    if (labels['uz-cyrl']) return { value: translitRu(labels['uz-cyrl']), source: 'translit-uz-cyrl' };
    const ru = fallbackRu ?? labels.ru;
    if (ru) return { value: translitRu(ru), source: 'translit-ru' };
    const en = fallbackEn ?? labels.en;
    if (en) return { value: en, source: 'translit-en' };
    return { value: null, source: 'none' };
  };

  const names = (qid, kind) => {
    const override = overrides[kind]?.[qid]?.uz?.name;
    const entity = E[qid];
    const { value: uz, source } = resolveUz(qid, override, entity?.labels?.ru, entity?.labels?.en);
    bump(review.uzSources, source);
    return {
      uz,
      ru: entity?.labels?.ru || uz,
      en: entity?.labels?.en || uz,
      uzSource: source,
    };
  };

  /* --- 1. отбор картин --------------------------------------------- */

  const isPublicDomain = (entity, creator) => {
    const status = qids(entity, P.copyright);
    if (status.length) return status.includes(Q_PUBLIC_DOMAIN);
    // Статуса нет — считаем по году смерти автора, с запасом к PD-old-70.
    const died = yearOf(creator, P.died);
    return Boolean(died) && died <= new Date().getFullYear() - 71;
  };

  const candidates = [];
  for (const qid of Object.keys(sitelinks)) {
    const entity = E[qid];
    if (!entity) continue;

    const creatorQid = fixups[qid]?.author ?? qids(entity, P.creator)[0] ?? null;
    const creator = creatorQid ? E[creatorQid] : null;
    const pinned = pinnedArtworks.has(qid);

    if (!creator) { if (!pinned) { review.dropped.noAuthor++; continue; } }
    if (!isPublicDomain(entity, creator)) {
      review.dropped.notPublicDomain++;
      if (pinned) review.blocking.push(`закреплённая картина ${qid} не прошла проверку PD`);
      continue;
    }

    const file = strings(entity, P.image)[0];
    const image = file ? images[file] : null;
    if (!file || !image || image.missing) {
      review.dropped.noImage++;
      if (pinned) review.blocking.push(`у закреплённой картины ${qid} нет пригодного изображения`);
      continue;
    }

    const height = centimetres(entity, P.height);
    const width = centimetres(entity, P.width);
    if (height.unknownUnit || width.unknownUnit) {
      review.blocking.push(
        `картина ${qid}: неизвестная единица измерения ${height.unknownUnit || width.unknownUnit}`
      );
    }
    const h = height.value;
    const w = width.value;
    if (h != null && (h < 1 || h > 2000)) { review.dropped.badDimensions++; if (!pinned) continue; }
    if (w != null && (w < 1 || w > 2000)) { review.dropped.badDimensions++; if (!pinned) continue; }

    // Год берём только при точности «год и точнее». Для десятилетий и веков
    // (у ренессанса это обычное дело) оставляем пустым: «1490» вместо
    // «1490-е» — это выдуманная точность. Работу при этом не выбрасываем,
    // painted_year необязателен, а без них набор лишился бы половины классики.
    // Даты в Wikidata бывают просто опечатками: у «Ирисов» Ван Гога стоит
    // +0198 вместо 1889. Год вне разумного диапазона считаем неизвестным
    // и сообщаем — молча показать «198» хуже, чем не показать ничего.
    let year = fixups[qid]?.painted_year ?? yearOf(entity, P.inception);
    if (year != null && (year < 1000 || year > new Date().getFullYear())) {
      review.implausibleYears.push(`${qid} (${label(qid)}): ${year}`);
      year = null;
    }
    if (year == null) review.noExactYear++;

    candidates.push({
      qid, entity, creatorQid, file, image, year,
      height: h, width: w,
      popularity: sitelinks[qid] || 0,
      pinned,
    });
  }

  candidates.sort((a, b) => (b.pinned - a.pinned) || (b.popularity - a.popularity));
  const chosen = candidates.slice(0, target);
  log(`отобрано ${chosen.length} из ${candidates.length} прошедших фильтры (кандидатов было ${Object.keys(sitelinks).length})`);
  for (const [reason, count] of Object.entries(review.dropped)) {
    if (count) log(`  отсеяно по «${reason}»: ${count}`);
  }
  for (const qid of pinnedArtworks) {
    if (!chosen.some((c) => c.qid === qid)) review.blocking.push(`закреплённая картина ${qid} не попала в набор`);
  }

  /* --- 2. справочники ---------------------------------------------- */

  const takenSlugs = { artwork: new Set(), author: new Set(), museum: new Set(), country: new Set(), category: new Set(), technique: new Set() };
  const slugFor = (kind, overrideSlug, uzName, discriminator, qid) => {
    if (overrideSlug) { takenSlugs[kind].add(overrideSlug); return overrideSlug; }
    return uniqueSlug(slugify(uzName), discriminator, takenSlugs[kind]);
  };

  // Замороженные слаги резервируем заранее — иначе новая работа может занять
  // чужой слаг и увести уже опубликованный URL.
  for (const kind of ['artworks', 'authors', 'museums', 'countries']) {
    const bucket = { artworks: 'artwork', authors: 'author', museums: 'museum', countries: 'country' }[kind];
    for (const item of Object.values(overrides[kind] || {})) {
      if (item.slug) takenSlugs[bucket].add(item.slug);
    }
  }

  const mapTechnique = (entity) => {
    const material = new Set(qids(entity, P.material));
    const instance = new Set(qids(entity, P.instanceOf));
    if ([...material].some((q) => PANEL_QIDS.has(q))) material.add('PANEL');
    for (const rule of TECHNIQUE_RULES) {
      if (rule.instance && rule.instance.some((q) => instance.has(q))) return rule.key;
      if (rule.needs && rule.needs.every((q) => material.has(q))) return rule.key;
    }
    for (const q of material) {
      if (q !== 'PANEL') review.unmapped.material.set(q, (review.unmapped.material.get(q) || 0) + 1);
    }
    return null;
  };

  const mapCategory = (entity) => {
    for (const q of qids(entity, P.movement)) {
      if (MOVEMENT_TO_CATEGORY[q]) return MOVEMENT_TO_CATEGORY[q];
    }
    for (const q of qids(entity, P.genre)) {
      if (GENRE_TO_CATEGORY[q]) return GENRE_TO_CATEGORY[q];
    }
    for (const q of qids(entity, P.movement)) review.unmapped.movement.set(q, (review.unmapped.movement.get(q) || 0) + 1);
    for (const q of qids(entity, P.genre)) review.unmapped.genre.set(q, (review.unmapped.genre.get(q) || 0) + 1);
    return null;
  };

  const isMuseum = (q) => qids(E[q], P.instanceOf).some((k) => MUSEUM_KINDS.has(k));

  /** Зал или отдел -> музей, которому он принадлежит (P361 «часть от»). */
  const museumAbove = (qid, hop = 0) => {
    if (!qid || hop > 3 || !E[qid]) return null;
    if (hop > 0 && isMuseum(qid)) return qid;
    for (const parent of qids(E[qid], P.partOf)) {
      const found = museumAbove(parent, hop + 1);
      if (found) return found;
    }
    return null;
  };

  const pickMuseum = (entity, qid) => {
    if (fixups[qid]?.museum !== undefined) return fixups[qid].museum;
    // P195 «коллекция» — это институция; P276 «местонахождение» нередко зал.
    const candidatesQ = [...qids(entity, P.collection), ...qids(entity, P.location)];
    const direct = candidatesQ.find(isMuseum);
    if (direct) return direct;
    for (const candidate of candidatesQ) {
      const above = museumAbove(candidate);
      if (above) return above;
    }
    // Лучше пустой музей, чем страна или зал в роли музея.
    const fallback = candidatesQ[0];
    if (!fallback) return null;
    const isCountry = qids(E[fallback], P.instanceOf).some((k) => COUNTRY_KINDS.has(k));
    return isCountry ? null : fallback;
  };

  /** Город: вверх по P131, пока не встретим населённый пункт. Не глубже трёх шагов. */
  const resolveCity = (qid, hop = 0) => {
    if (!qid || hop > 3) return null;
    const entity = E[qid];
    if (!entity) return null;
    if (hop > 0 && qids(entity, P.instanceOf).some((k) => CITY_KINDS.has(k))) return qid;
    for (const parent of qids(entity, P.admin)) {
      const found = resolveCity(parent, hop + 1);
      if (found) return found;
    }
    return null;
  };

  const usedCountries = new Map();
  const usedMuseums = new Map();
  const usedCategories = new Set();
  const usedTechniques = new Set();
  const usedAuthors = new Map();

  const artworks = [];
  for (const item of chosen) {
    const { qid, entity } = item;
    const techniqueKey = fixups[qid]?.technique ?? mapTechnique(entity);
    const categoryKey = fixups[qid]?.category ?? mapCategory(entity);
    if (techniqueKey) usedTechniques.add(techniqueKey);
    if (categoryKey) usedCategories.add(categoryKey);

    const museumQid = pickMuseum(entity, qid);
    if (museumQid && !usedMuseums.has(museumQid)) usedMuseums.set(museumQid, resolveCity(museumQid));

    if (item.creatorQid && !usedAuthors.has(item.creatorQid)) {
      const raw = qids(E[item.creatorQid], P.citizenship);
      const normalised = raw
        .map((q) => (q in COUNTRY_NORMALISATION ? COUNTRY_NORMALISATION[q] : q))
        .filter(Boolean);
      const countryQid = normalised[0] ?? null;
      if (countryQid && !E[countryQid]) {
        review.blocking.push(`страна ${countryQid} не выгружена — добавьте её в EXTRA_QIDS и обновите кеш`);
      }
      usedAuthors.set(item.creatorQid, E[countryQid] ? countryQid : null);
      if (countryQid && E[countryQid]) usedCountries.set(countryQid, true);
    }

    item.techniqueKey = techniqueKey;
    item.categoryKey = categoryKey;
    item.museumQid = museumQid;
    artworks.push(item);
  }

  const buildReference = (qid, kind, slugBucket, extra = {}) => {
    const n = names(qid, kind);
    const override = overrides[kind]?.[qid];
    return {
      wikidata_id: qid,
      slug: slugFor(slugBucket, override?.slug, n.uz, null, qid),
      uz_source: n.uzSource,
      ...extra,
      translations: Object.fromEntries(locales.map((l) => [l, { name: n[l] }])),
      _names: n,
    };
  };

  const countries = [...usedCountries.keys()].map((qid) => buildReference(qid, 'countries', 'country'));
  const countryByQid = new Map(countries.map((c) => [c.wikidata_id, c]));

  const museums = [...usedMuseums.entries()].map(([qid, resolvedCityQid]) => {
    const ref = buildReference(qid, 'museums', 'museum');
    const override = overrides.museums?.[qid];
    // Город можно задать вручную QID'ом: тогда узбекская форма берётся
    // из override, а русская и английская — по-прежнему из Wikidata.
    const cityQid = override?.city_qid || resolvedCityQid;
    const cityOverride = override?.uz?.city;
    if (cityQid || cityOverride) {
      const city = cityQid
        ? names(cityQid, '_cities')
        : { uz: cityOverride, ru: cityOverride, en: cityOverride };
      const uzCity = cityOverride || city.uz;
      for (const locale of locales) {
        ref.translations[locale].city = locale === 'uz' ? uzCity : city[locale] || uzCity;
      }
    }
    return ref;
  });

  const authors = [...usedAuthors.entries()].map(([qid, countryQid]) => {
    const ref = buildReference(qid, 'authors', 'author');
    ref.country = countryByQid.has(countryQid) ? countryQid : null;
    const bio = overrides.biographies?.[qid];
    if (bio) ref.translations[primary].bio = bio;
    return ref;
  });
  const authorByQid = new Map(authors.map((a) => [a.wikidata_id, a]));

  const categories = [...usedCategories].sort().map((key) => ({
    key,
    slug: uniqueSlug(slugify(CATEGORIES[key].uz), null, takenSlugs.category),
    translations: Object.fromEntries(locales.map((l) => [l, { name: CATEGORIES[key][l] }])),
  }));

  const techniques = [...usedTechniques].sort().map((key) => ({
    key,
    slug: uniqueSlug(slugify(TECHNIQUES[key].uz), null, takenSlugs.technique),
    translations: Object.fromEntries(locales.map((l) => [l, { name: TECHNIQUES[key][l] }])),
  }));

  /* --- 3. картины --------------------------------------------------- */

  const museumByQid = new Map(museums.map((m) => [m.wikidata_id, m]));

  const describe = (item, titleUz) => {
    const author = authorByQid.get(item.creatorQid)?._names?.uz;
    const museum = museumByQid.get(item.museumQid);
    const technique = item.techniqueKey ? TECHNIQUES[item.techniqueKey].uz : null;

    // Узбекские падежные аффиксы подчиняются гармонии гласных и ломаются на
    // иностранных именах. Правило: аффикс садится только на узбекское
    // нарицательное («to'plam»), но никогда — на имя собственное.
    const parts = [];
    const first = [author ? `${author} asari` : titleUz, item.year ? `${item.year}-yil` : null]
      .filter(Boolean).join(', ');
    parts.push(`${first}.`);
    if (technique) parts.push(`${technique}.`);
    if (museum) parts.push(`${museum._names.uz} to'plamida saqlanadi.`);
    return parts.join(' ');
  };

  const out = [];
  for (const item of artworks) {
    const { qid, entity, image } = item;
    const override = overrides.artworks?.[qid];
    const n = names(qid, 'artworks');
    const titleOverride = override?.uz?.title;
    const titleSource = titleOverride ? 'override' : n.uzSource;
    if (titleOverride) {
      // names() уже засчитал машинный источник — переносим в override,
      // иначе отчёт завышает долю машинных строк.
      review.uzSources[n.uzSource]--;
      bump(review.uzSources, 'override');
    }
    const title = { uz: titleOverride || n.uz, ru: n.ru, en: n.en };
    const slug = slugFor('artwork', override?.slug, title.uz, item.year, qid);

    const descriptionOverride = overrides.descriptions?.[qid];
    const description = descriptionOverride || describe(item, title.uz);

    const extension = (image.mime || '').split('/')[1]?.replace('jpeg', 'jpg') || 'jpg';
    const fileName = `${slug}${item.year ? `-${item.year}` : ''}.${extension === 'tiff' ? 'tif' : extension}`;

    const credit = [image.artist, 'Wikimedia Commons', image.license]
      .filter(Boolean).join(' · ');

    out.push({
      wikidata_id: qid,
      slug,
      popularity: item.popularity,
      painted_year: item.year,
      height_cm: item.height,
      width_cm: item.width,
      author: item.creatorQid && authorByQid.has(item.creatorQid) ? item.creatorQid : null,
      museum: item.museumQid && museumByQid.has(item.museumQid) ? item.museumQid : null,
      category: item.categoryKey,
      technique: item.techniqueKey,
      source_url: image.descriptionurl,
      license: image.license || 'Public domain',
      credit,
      uz_source: `title:${titleSource}, description:${descriptionOverride ? 'override' : 'generated'}`,
      translations: {
        uz: { title: title.uz, description },
        ru: { title: title.ru },
        en: { title: title.en },
      },
      image: {
        file_name: fileName,
        mime: image.mime,
        url: image.thumburl,
        width: image.thumbwidth,
        height: image.thumbheight,
      },
    });
  }

  /* --- 4. проверки -------------------------------------------------- */

  const clean = (ref) => { const { _names, ...rest } = ref; return rest; };

  if (review.implausibleYears.length) {
    log(`неправдоподобные даты в Wikidata (год не проставлен, нужен fixup):`);
    review.implausibleYears.forEach((line) => log(`   · ${line}`));
  }

  const noCategory = out.filter((a) => !a.category).length;
  const noTechnique = out.filter((a) => !a.technique).length;
  const noMuseum = out.filter((a) => !a.museum).length;
  log(`без категории: ${noCategory}, без техники: ${noTechnique}, без музея: ${noMuseum}`);
  if (noCategory > 5) review.blocking.push(`${noCategory} картин без категории — расширьте белый список`);
  if (noTechnique > 5) review.blocking.push(`${noTechnique} картин без техники — расширьте правила материалов`);

  for (const [prop, map] of Object.entries(review.unmapped)) {
    const notable = [...map].filter(([, count]) => count >= 2).sort((a, b) => b[1] - a[1]);
    if (notable.length) {
      log(`не разложено по «${prop}»:`);
      notable.slice(0, 12).forEach(([q, count]) => log(`   ${String(count).padStart(3)}  ${q} — ${label(q)}`));
    }
  }

  // Крайние случаи для дизайна фазы 6 — утверждение, а не надежда.
  const ratio = (a) => (a.height_cm && a.width_cm ? a.height_cm / a.width_cm : null);
  const edge = {
    'вертикальная работа': out.some((a) => ratio(a) && ratio(a) > 1.4),
    'горизонтальная работа': out.some((a) => ratio(a) && ratio(a) < 1 / 1.4),
    'длинное название': out.some((a) => a.translations.uz.title.length > 40),
    'короткое описание': out.some((a) => a.translations.uz.description.length < 70),
    'автор без биографии': authors.some((a) => !a.translations[primary].bio),
    'длинное название музея': museums.some((m) => m.translations.uz.name.length > 30),
    'автор с многими работами': [...new Set(out.map((a) => a.author))].some(
      (qid) => out.filter((a) => a.author === qid).length >= 4
    ),
  };
  const missingEdge = Object.entries(edge).filter(([, ok]) => !ok).map(([name]) => name);
  log(`крайние случаи: ${Object.entries(edge).filter(([, ok]) => ok).length}/${Object.keys(edge).length}`);
  if (missingEdge.length) review.blocking.push(`в наборе нет крайних случаев: ${missingEdge.join(', ')}`);

  for (const qid of frozen) {
    const found = out.some((a) => a.wikidata_id === qid) ||
      [...authors, ...museums, ...countries].some((r) => r.wikidata_id === qid);
    if (!found) review.blocking.push(`замороженная сущность ${qid} пропала из набора`);
  }

  const bySource = Object.entries(review.uzSources).sort((a, b) => b[1] - a[1])
    .map(([k, v]) => `${k} ${v}`).join(' · ');
  log(`узбекские строки: ${bySource}`);
  const generated = out.filter((a) => !overrides.descriptions?.[a.wikidata_id]).length;
  log(`описания: сгенерировано шаблоном ${generated}/${out.length} — все требуют вычитки`);

  if (review.blocking.length) {
    log(`ПРОБЛЕМЫ (${review.blocking.length}):`);
    review.blocking.forEach((p) => log(`   · ${p}`));
    if (!allowUnmapped && !reportOnly) log('семя не записано бы вслепую — почините или запустите с --allow-unmapped');
  }

  const data = {
    _meta: {
      generated_at: cache.fetched_at,
      generator: 'scripts/fetch-catalog.js',
      source: 'Wikidata (P31 = Q3305213) + Wikimedia Commons',
      primary_locale: primary,
      locales,
      popularity: 'число языковых версий Википедии на момент выгрузки — это снимок, а не живая метрика',
      note: 'Файл сгенерирован. Ручные правки вносятся в scripts/overrides.uz.json и переживают перегенерацию. Узбекские строки частично машинные (см. uz_source у записей), описания собраны по шаблону — и то и другое нуждается в вычитке носителем языка. Изображения — только общественное достояние.',
    },
    _review: {
      uz_sources: review.uzSources,
      descriptions_generated: generated,
      dropped: review.dropped,
      counts: {
        artworks: out.length, authors: authors.length, museums: museums.length,
        countries: countries.length, categories: categories.length, techniques: techniques.length,
      },
    },
    countries: countries.map(clean),
    museums: museums.map(clean),
    categories,
    techniques,
    authors: authors.map(clean),
    artworks: out,
  };

  return { data, review };
}

module.exports = { build, translitRu, slugify };
