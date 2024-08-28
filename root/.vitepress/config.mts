import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "AESL - Anwar Enterprise Systems Limited",
  description: "A sister concern of Anwar Group of Industries",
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
