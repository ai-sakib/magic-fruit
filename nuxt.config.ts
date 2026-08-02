import tailwindcss from '@tailwindcss/vite'
import { LOCALES, DEFAULT_LOCALE } from './app/constants/locales'

export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',

  devtools: { enabled: false },

  modules: ['@nuxtjs/i18n', '@pinia/nuxt'],

  css: ['~/assets/css/main.css'],

  // Tailwind v4 is a Vite plugin — no PostCSS pipeline, no tailwind.config.js.
  vite: {
    plugins: [tailwindcss()],
  },

  // Flat component names (`<FruitGrid>`, not `<GameFruitGrid>`) so the folder
  // structure can be reorganised without touching every template.
  components: [{ path: '~/components', pathPrefix: false }],

  app: {
    head: {
      charset: 'utf-8',
      viewport:
        'width=device-width, initial-scale=1, viewport-fit=cover, maximum-scale=5',
      title: 'Magic Fruit',
      meta: [
        {
          name: 'description',
          content:
            'Think of a fruit — Magic Fruit will guess it in 7 questions.',
        },
        { name: 'theme-color', content: '#10b981' },
        { name: 'mobile-web-app-capable', content: 'yes' },
        { name: 'apple-mobile-web-app-status-bar-style', content: 'default' },
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/images/mango.svg' }],
      script: [
        {
          // Resolve the theme before first paint so a dark-mode user never
          // sees a white flash. Mirrors `useTheme` / the preferences store.
          innerHTML: `try{var p=JSON.parse(localStorage.getItem('magic-fruit:preferences')||'{}'),t=p.theme||'system';document.documentElement.dataset.theme=t==='system'?(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'):t}catch(e){}`,
          tagPosition: 'head',
        },
      ],
    },
    pageTransition: { name: 'page', mode: 'out-in' },
    layoutTransition: { name: 'page', mode: 'out-in' },
  },

  i18n: {
    locales: LOCALES,
    lazy: true,
    defaultLocale: DEFAULT_LOCALE,
    strategy: 'no_prefix',
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'magic-fruit-locale',
      redirectOn: 'root',
    },
  },
})
