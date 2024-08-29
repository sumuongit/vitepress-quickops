import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "QuickOps",
  description: "Automate DevOps With a Click",
  themeConfig: {
   
  },
  vite: {
    ssr: {
      noExternal: [/\.css$/, /^vuetify/],
    },
    // server: {
    //   host: '0.0.0.0',
    //   port: 4201
    // }
  }
})
