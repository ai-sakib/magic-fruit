import tailwindcss from '@tailwindcss/vite'
import { DEFAULT_LOCALE, LOCALES } from './app/constants/locales'

export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/test-utils/module',
    '@nuxtjs/color-mode',
    '@nuxtjs/i18n',
    '@pinia/nuxt',
    '@vueuse/nuxt',
  ],

  // Flat component names (`<FruitGrid>`, not `<GameFruitGrid>`).
  components: [{ path: '~/components', pathPrefix: false }],

  app: {
    head: {
      viewport: 'width=device-width, initial-scale=1, viewport-fit=cover',
      title: 'Magic Fruit',
      meta: [
        {
          name: 'description',
          content:
            'Think of a fruit — Magic Fruit will guess it in 7 questions.',
        },
        { name: 'theme-color', content: '#7c3aed' },
        { name: 'mobile-web-app-capable', content: 'yes' },
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/images/mango.svg' }],
    },
  },

  // Fonts are self-hosted, so no child's browser calls a third-party font CDN.
  css: [
    '@fontsource-variable/fredoka',
    '@fontsource-variable/baloo-2',
    '@fontsource-variable/baloo-da-2',
    '~/assets/css/main.css',
  ],

  colorMode: {
    preference: 'system',
    fallback: 'light',
    classSuffix: '',
    storageKey: 'magic-fruit:theme',
  },

  compatibilityDate: '2026-12-28',

  typescript: { strict: true },

  vite: {
    plugins: [tailwindcss()],
  },

  eslint: {
    config: { stylistic: false },
  },

  i18n: {
    locales: LOCALES,
    defaultLocale: DEFAULT_LOCALE,
    strategy: 'no_prefix',
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'magic-fruit-locale',
      redirectOn: 'root',
    },
  },
})
