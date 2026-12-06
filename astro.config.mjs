// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://printplace.am',
  trailingSlash: 'always',
  i18n: {
    locales: ['hy', 'ru', 'en'],
    defaultLocale: 'hy',
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'hy', locales: { hy: 'hy-AM', ru: 'ru-AM', en: 'en-AM' } },
      filter: (page) => !page.includes('/specimen'),
    }),
  ],
  devToolbar: { enabled: false },
  // Keep CSS external so the CSP can allow inline style *attributes* (used for CSS
  // variables) without hashing stylesheets.
  build: { inlineStylesheets: 'never' },
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        "connect-src 'self'",
        "base-uri 'self'",
        "form-action 'self'",
        "object-src 'none'",
      ],
      styleDirective: { resources: ["'self'", "'unsafe-inline'"] },
    },
  },
  vite: { plugins: [tailwindcss()] },
});
