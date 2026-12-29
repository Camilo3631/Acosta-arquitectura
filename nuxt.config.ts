// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxt/content', '@nuxt/eslint', '@nuxt/image', '@nuxt/test-utils/module', '@nuxt/ui', '@element-plus/nuxt', '@hypernym/nuxt-anime', '@nuxtjs/i18n'],
  compatibilityDate: '2025-07-15',
  css: ['~/assets/css/main.css'],
  devtools: { enabled: true },
  i18n: {
    strategy: 'prefix',
    locales: [
      { code: 'es', name: 'Español', file: 'es.json' },
      { code: 'en', name: 'English', file: 'en.json' },
    ]
  }
})
