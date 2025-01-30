import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "QuickOps",
  description: "Automate DevOps With a Click",
  head: [
    [
      'script', {}, `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
        new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
        j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
        'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
        })(window,document,'script','dataLayer','GTM-P4C56NSB');`
    ],
  
    ['meta', { name: 'google-site-verification', content: 'ILZaMCb8F__zBjmw45-GHAGKPuUkeYKbHVOLmf-mQtM' }],

    ["meta", { name: "description", content: "__META_OG_DESCRIPTION__" }],
    ["meta", { property: "og:title", content: "__META_OG_TITLE__" }],
    ["meta", { property: "og:description", content: "__META_OG_DESCRIPTION__" }],
    ["meta", { property: "og:image", content: "__META_OG_IMAGE__" }],
    ["meta", { property: "og:url", content: "__META_OG_URL__" }],
    ["meta", { property: "og:type", content: "__META_OG_TYPE__" }],

    ['link', { rel: 'icon', href: '/favicon.ico' }],

    // For PNG favicon
    //['link', { rel: 'icon', type: 'image/png', href: '/images/favicon.png', sizes: '105x96' }]
  ],
  themeConfig: {

  },
  vite: {
    ssr: {
      noExternal: [/\.css$/, /^vuetify/, '@vueup/vue-quill'],
    },
    // server: {
    //   host: '0.0.0.0',
    //   port: 4201
    // }
  },
  markdown: {
    // Ensure HTML is enabled in markdown-it
    html: true
  },
  cleanUrls: true,
})
