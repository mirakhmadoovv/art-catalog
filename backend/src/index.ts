import type { Core } from '@strapi/strapi';

const LOCALES_TO_ENSURE = [
  { code: 'ru', name: 'Russian (ru)' },
  { code: 'uz', name: 'Uzbek (uz)' },
];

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
    const localesService = strapi.plugin('i18n').service('locales');
    const existingLocales = await localesService.find();

    for (const locale of LOCALES_TO_ENSURE) {
      const alreadyExists = existingLocales.some((l: { code: string }) => l.code === locale.code);
      if (!alreadyExists) {
        await localesService.create(locale);
      }
    }
  },
};
