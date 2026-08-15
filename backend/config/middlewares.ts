import type { Core } from '@strapi/strapi';

/**
 * CORS по умолчанию у Strapi разрешает любой источник. Для локальной разработки
 * это удобно, для публичного адреса — нет: витрина ходит в API из браузера
 * посетителя, и список разрешённых источников должен быть закрытым.
 *
 * Адреса задаются переменной CORS_ORIGINS через запятую:
 *   CORS_ORIGINS=https://art-catalog.vercel.app,https://example.uz
 *
 * Если переменная не задана, остаёмся на дефолтах разработки (localhost:3000).
 */
const config = ({ env }: Core.Config.Shared.ConfigParams): Core.Config.Middlewares => [
  'strapi::logger',
  'strapi::errors',
  'strapi::security',
  {
    name: 'strapi::cors',
    config: {
      origin: env.array('CORS_ORIGINS', ['http://localhost:3000']),
    },
  },
  'strapi::poweredBy',
  'strapi::query',
  'strapi::body',
  'strapi::session',
  'strapi::favicon',
  'strapi::public',
];

export default config;
