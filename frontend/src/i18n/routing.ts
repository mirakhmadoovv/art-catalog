import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["uz", "ru", "en"],
  // Узбекский основной: контент наполняется на нём в первую очередь.
  // Дефолтная локаль самого Strapi при этом осталась `en` — см. docs/PRODUCT.md.
  defaultLocale: "uz",
  // Определение языка по браузеру выключено намеренно: контент есть только на
  // узбекском, и посетитель с английским браузером иначе попадал бы сразу на
  // заглушку «язык не заполнен». Включить, когда появятся переводы ru/en.
  localeDetection: false,
});

export type Locale = (typeof routing.locales)[number];
