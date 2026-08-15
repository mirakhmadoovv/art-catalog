import type { Core } from '@strapi/strapi';

const LOCALES_TO_ENSURE = [
  { code: 'ru', name: 'Russian (ru)' },
  { code: 'uz', name: 'Uzbek (uz)' },
];

// Витрина каталога читает контент анонимно, поэтому публичной роли нужны
// только find (список) и findOne (карточка). Создание, изменение и удаление
// остаются исключительно за админкой — здесь их быть не должно.
const PUBLIC_READABLE_TYPES = [
  'artwork',
  'author',
  'museum',
  'category',
  'country',
  'technique',
];
const PUBLIC_ALLOWED_ACTIONS = ['find', 'findOne'];

/**
 * Заводит недостающие локали. `en` создаёт сам Strapi при первом старте
 * и она остаётся дефолтной, поэтому здесь только ru и uz.
 */
async function ensureLocales(strapi: Core.Strapi) {
  const localesService = strapi.plugin('i18n').service('locales');
  const existingLocales = await localesService.find();

  for (const locale of LOCALES_TO_ENSURE) {
    const alreadyExists = existingLocales.some((l: { code: string }) => l.code === locale.code);
    if (!alreadyExists) {
      await localesService.create(locale);
    }
  }
}

/**
 * Выдаёт публичной роли доступ на чтение каталога.
 *
 * Права users-permissions живут в БД, а не в коде, поэтому при пересоздании
 * тома с базой они пропадают. Сидим их здесь, чтобы склонированный репозиторий
 * поднимался с работающим публичным API, а не с 403.
 */
async function ensurePublicReadPermissions(strapi: Core.Strapi) {
  const publicRole = await strapi.db
    .query('plugin::users-permissions.role')
    .findOne({ where: { type: 'public' } });

  if (!publicRole) {
    strapi.log.warn('[bootstrap] Публичная роль не найдена — права на чтение не выданы');
    return;
  }

  const existingPermissions = await strapi.db
    .query('plugin::users-permissions.permission')
    .findMany({ where: { role: publicRole.id } });

  const alreadyGranted = new Set(existingPermissions.map((p: { action: string }) => p.action));
  const granted: string[] = [];

  for (const type of PUBLIC_READABLE_TYPES) {
    for (const action of PUBLIC_ALLOWED_ACTIONS) {
      const permission = `api::${type}.${type}.${action}`;
      if (alreadyGranted.has(permission)) {
        continue;
      }

      await strapi.db.query('plugin::users-permissions.permission').create({
        data: { action: permission, role: publicRole.id },
      });
      granted.push(permission);
    }
  }

  strapi.log.info(
    granted.length > 0
      ? `[bootstrap] Публичной роли выдано прав на чтение: ${granted.length}`
      : '[bootstrap] Права публичной роли уже на месте, изменений нет'
  );
}

export default {
  /**
   * An asynchronous register function that runs before
   * your application is initialized.
   *
   * This gives you an opportunity to extend code.
   */
  register(/* { strapi }: { strapi: Core.Strapi } */) {},

  /**
   * An asynchronous bootstrap function that runs before
   * your application gets started.
   *
   * This gives you an opportunity to set up your data model,
   * run jobs, or perform some special logic.
   */
  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    await ensureLocales(strapi);
    await ensurePublicReadPermissions(strapi);
  },
};
