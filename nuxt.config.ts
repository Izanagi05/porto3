// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
    modules: [
    'nuxt-ai-ready',
      '@nuxtjs/seo'
  ],
  css:['~/assets/css/default.css'],

    site: {
    url: 'https://www.izanagifaris.my.id/',
    name: 'Izanagi Faris Aslam',
    description:
      'Portfolio of Izanagi Faris Aslam, a Software Engineer student focused on backend and full stack development using Laravel, Nuxt, PostgreSQL, and modern web technologies.',
    defaultLocale: 'en',
  },

  schemaOrg: {
    identity: {
      type: 'Person',
      name: 'Izanagi Faris Aslam',
      givenName: 'Izanagi',
      familyName: 'Faris Aslam',
      url: 'https://www.izanagifaris.my.id/',
      jobTitle: 'Software Engineer',
      description:
        'Software Engineer student focused on backend and full stack development.',
      sameAs: [
        'https://github.com/izanagi05',
        'https://linkedin.com/in/izanagi-faris-aslam-2b81842a2',
      ],
    },
  },

  robots: {
    groups: [
      {
        userAgent: '*',
        allow: '/',
      },
    ],
  },
 nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/'],
    },
  },

  aiReady: {
    llmsTxt: true,
    markdown: true,
  },

})