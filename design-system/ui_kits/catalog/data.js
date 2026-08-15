// Каталог — 6 работ, локаль uz. Соответствует модели Strapi.
// Тексты описаний — заглушки нужной длины (190–290 симв.), до подключения Strapi.
const LANGS = ['UZ', 'RU', 'EN'];

const T = {
  UZ: { catalog: 'Katalog', authors: 'Mualliflar', museums: 'Muzeylar', about: 'Loyiha haqida',
        search: 'Nom, muallif, muzey', results: 'ta asar', filters: 'Filtrlar', reset: 'Tozalash',
        genre: 'Janr', country: 'Mamlakat', museum: 'Muzey', technique: 'Texnika',
        year: 'Yil', size: 'O‘lchami', city: 'Shahar', works: 'Asarlar', empty: 'Hech narsa topilmadi',
        emptyBody: 'Filtrlarni o‘zgartiring yoki qidiruvni tozalang.', allWorks: 'Muallifning barcha asarlari',
        description: 'Tavsif', sort: 'Saralash', sortOpts: ['Yil bo‘yicha', 'Nom bo‘yicha', 'Muallif bo‘yicha'] },
};

const WORKS = [
  { id: 'w-1', slug: 'yulduzli-tun',
    title: 'Yulduzli tun', author: 'a-2', year: 1889,
    museum: 'm-2', city: 'Nyu-York', country: 'Niderlandiya',
    genre: 'Postimpressionizm', technique: 'Moybo‘yoq xolst',
    width: 92.1, height: 73.7, ratio: 1.26,
    description: 'Rassom Sen-Remi shifoxonasi derazasidan ko‘rgan tungi osmonni xotiradan chizgan. Yulduzlar va oy aylanma harakatda, quyida esa tinch qishloq va baland sarv daraxti tasvirlangan.' },
  { id: 'w-2', slug: 'urush-apofeozi',
    title: 'Urush apofeozi', author: 'a-1', year: 1871,
    museum: 'm-1', city: 'Moskva', country: 'Rossiya',
    genre: 'Realizm', technique: 'Moybo‘yoq xolst',
    width: 202, height: 127, ratio: 1.59,
    description: 'Turkiston yurishlari taassurotlari asosida yozilgan. Cho‘l o‘rtasida bosh suyaklaridan uyilgan tepalik, ustida qarg‘alar aylanadi. Ramkasida rassomning bag‘ishlovi saqlangan: barcha buyuk fotihlarga.' },
  { id: 'w-3', slug: 'taassurot-quyosh-chiqishi',
    title: 'Taassurot. Quyosh chiqishi', author: 'a-4', year: 1872,
    museum: 'm-4', city: 'Parij', country: 'Fransiya',
    genre: 'Impressionizm', technique: 'Moybo‘yoq xolst',
    width: 63, height: 48, ratio: 1.29,
    description: 'Le-Havr portining tumanli tongi. Aynan shu asar nomidan butun yo‘nalish nomi kelib chiqqan. Suvdagi aks etish qisqa, tez zarblar bilan berilgan, quyosh diski esa yagona to‘yingan dog‘ bo‘lib qolgan.' },
  { id: 'w-4', slug: 'temur-darvozalari',
    title: 'Temur darvozalari (Tamerlan)', author: 'a-1', year: 1872,
    museum: 'm-1', city: 'Moskva', country: 'Rossiya',
    genre: 'Orientalizm', technique: 'Moybo‘yoq xolst',
    width: 190, height: 240, ratio: 0.79,
    description: 'Ikki qorovul o‘ymakor darvoza oldida qimirlamay turibdi. Rassom yog‘och o‘ymakorligi va matolar naqshini eng mayda tafsilotigacha ishlagan, figuralar esa deyarli soyada qolgan.' },
  { id: 'w-5', slug: 'qala-devori-oldida',
    title: 'Qal\u2019a devori oldida. «Kirsinlar»', author: 'a-1', year: 1871,
    museum: 'm-1', city: 'Moskva', country: 'Rossiya',
    genre: 'Realizm', technique: 'Moybo‘yoq xolst',
    width: 170, height: 100, ratio: 1.70,
    description: 'Samarqand qamali turkumidan. Devor panasidagi askarlar hujumni kutmoqda. Kompozitsiya gorizontal cho‘zilgan, harakat esa kadr tashqarisida qolgan: tomoshabin faqat kutishni ko‘radi.' },
  { id: 'w-6', slug: 'kanagava-tolqini',
    title: 'Kanagava sohilidagi ulkan to‘lqin', author: 'a-3', year: 1831,
    museum: 'm-3', city: 'Nyu-York', country: 'Yaponiya',
    genre: 'Ukiyo-e', technique: 'Yog‘och bosma',
    width: 37.9, height: 25.7, ratio: 1.48,
    description: '«Fudzining o‘ttiz olti ko‘rinishi» turkumining birinchi varag‘i. To‘lqin tirnoqlari uchta qayiq ustida osilib turibdi, uzoqda esa Fudzi cho‘qqisi ko‘rinadi — u to‘lqin ko‘pigidan kichikroq tasvirlangan.' },
];

const AUTHORS = {
  'a-1': { id: 'a-1', name: 'Vasiliy Vereshchagin', dates: '1842–1904', country: 'Rossiya',
    note: 'Harbiy rassom va sayyoh. Turkiston, Hindiston va Bolqon yurishlarida qatnashgan; asarlarining katta qismi shu safarlar davomida to‘plangan etyudlarga asoslanadi.' },
  'a-2': { id: 'a-2', name: 'Vinsent van Gog', dates: '1853–1890', country: 'Niderlandiya',
    note: 'O‘n yildan sal ko‘proq vaqt ichida ikki mingdan ortiq ish yaratgan. Kech davri Arl va Sen-Remida o‘tgan, aynan o‘sha yillarda rangning to‘yinganligi eng yuqori nuqtaga chiqqan.' },
  'a-3': { id: 'a-3', name: 'Katsusika Hokusay', dates: '1760–1849', country: 'Yaponiya',
    note: 'Ukiyo-e ustasi. Yetmish yoshdan keyin yaratgan manzara turkumlari uni Yaponiyadan tashqarida ham mashhur qilgan va yevropa rassomlariga sezilarli ta’sir ko‘rsatgan.' },
  'a-4': { id: 'a-4', name: 'Klod Mone', dates: '1840–1926', country: 'Fransiya',
    note: 'Impressionizm asoschilaridan biri. Bir manzarani turli yorug‘likda qayta-qayta yozgan: pichan g‘aramlari, Ruan sobori, Jivernidagi suv nilufarlari.' },
};

const MUSEUMS = {
  'm-1': { id: 'm-1', name: 'Davlat Tretyakov galereyasi', city: 'Moskva' },
  'm-2': { id: 'm-2', name: 'Zamonaviy san’at muzeyi (MoMA)', city: 'Nyu-York' },
  'm-3': { id: 'm-3', name: 'Metropoliten san’at muzeyi', city: 'Nyu-York' },
  'm-4': { id: 'm-4', name: 'Marmottan Mone muzeyi', city: 'Parij' },
};

const FACETS = [
  { key: 'genre', label: 'Janr', values: ['Realizm', 'Orientalizm', 'Postimpressionizm', 'Ukiyo-e', 'Impressionizm'] },
  { key: 'country', label: 'Mamlakat', values: ['Rossiya', 'Niderlandiya', 'Yaponiya', 'Fransiya'] },
  { key: 'museum', label: 'Muzey', values: ['m-1', 'm-2', 'm-3', 'm-4'], labelOf: (v) => MUSEUMS[v].name },
  { key: 'technique', label: 'Texnika', values: ['Moybo‘yoq xolst', 'Yog‘och bosma'] },
];

const fmtSize = (w) => `${String(w.height).replace('.', ',')} × ${String(w.width).replace('.', ',')} sm`;

Object.assign(window, { LANGS, T, WORKS, AUTHORS, MUSEUMS, FACETS, fmtSize });
