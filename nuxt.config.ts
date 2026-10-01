export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  modules: [
    'nuxt-ai-ready',
    '@nuxtjs/seo'
  ],
  css: ['~/assets/css/default.css'],
  site: {
    url: 'https://www.izanagifaris.my.id/',
    name: 'Izanagi Faris Aslam',
    description:
      'Portfolio of Izanagi Faris Aslam — Software Engineering student focused on Laravel, Nuxt, and PostgreSQL.',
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
      description: 'Software Engineering student focused on backend and full stack development with Laravel and Nuxt JS.',
      sameAs: [
        'https://github.com/izanagi05',
        'https://linkedin.com/in/izanagi-faris-aslam-2b81842a2',
        'https://instagram.com/zaa.frsslm',
      ], 
      knowsAbout: ['Laravel', 'Nuxt JS', 'PostgreSQL', 'REST API', 'Backend Development', 'Full Stack Development'],
    },
  },
  robots: {
    groups: [{ userAgent: '*', allow: '/' }],
  },
  nitro: {
    prerender: {
      crawlLinks: true, 
      routes: ['/', '/about', '/certificate', '/contact'],
    },
  },
  aiReady: {
    llmsTxt: true,
    markdown: true,
  }, 
  app: {
    head: {
      link: [
        {
          rel: 'preload',
          as: 'font',
          type: 'font/ttf',
          href: '/assets/fonts/JetBrainsMono-Regular.ttf',
          crossorigin: 'anonymous',
        },
      ],
    },
  },
})