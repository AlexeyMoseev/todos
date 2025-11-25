// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxt/eslint', '@pinia/nuxt'],
  devtools: { enabled: true },
  css: ['~/assets/styles/main.css'],
  compatibilityDate: '2025-07-15',
  typescript: {
    typeCheck: process.env.NODE_ENV !== 'production'
  },
  eslint: {
    checker: process.env.NODE_ENV !== 'production'
  }
})
