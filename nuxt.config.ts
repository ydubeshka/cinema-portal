// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxt/eslint', '@nuxt/ui', '@pinia/nuxt', '@nuxtjs/i18n'],

  devtools: {
    enabled: true,
  },

  css: ['~/assets/css/main.css'],
  runtimeConfig: {
    pagination: {
      defaultLimit: 20,
      maxLimit: 100,
    },
  },

  routeRules: {
    '/': { prerender: true },
  },

  // Сдвигаем compatibilityDate выше, так как он обычно идет в начале/середине
  compatibilityDate: '2025-01-15',

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs',
      },
    },
  },

  i18n: {
    locales: [
      { code: 'en', file: 'en.json', name: 'English' },
      { code: 'ru', file: 'ru.json', name: 'Русский' },
    ],
    langDir: '../i18n',
    defaultLocale: 'ru',
    strategy: 'prefix_except_default',
  },
});
