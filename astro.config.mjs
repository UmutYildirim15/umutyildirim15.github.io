import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://umutyildirim15.github.io',
  output: 'static',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'tr', 'it'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
