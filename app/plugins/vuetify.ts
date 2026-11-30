import '@mdi/font/css/materialdesignicons.css'
import '@fontsource/roboto/300.css'
import '@fontsource/roboto/400.css'
import '@fontsource/roboto/500.css'
import '@fontsource/roboto/700.css'
import 'vuetify/styles'
import { createVuetify } from 'vuetify'

export default defineNuxtPlugin((nuxtApp) => {
  const vuetify = createVuetify({
    // Nuxt uses SSR; Vue cannot detect that automatically, so enable it explicitly
    ssr: true,
    defaults: {
      VBtn: {
        rounded: 'xl',
      },
    },
    theme: {
      // Vuetify 4 defaults to 'system', which follows the OS dark mode
      defaultTheme: 'light',
      themes: {
        light: {
          colors: {
            primary: '#2982FF',
            background: '#FAFAFA',
            surface: '#FFFFFF',
          },
        },
        desktopPreview: {
          dark: true,
          colors: {
            background: '#232429',
            surface: '#202020',
            'field-surface': '#202020',
            'surface-variant': '#303136',
            'on-background': '#BFBFBF',
            'on-surface': '#BFBFBF',
            'on-surface-variant': '#FFFFFF',
            primary: '#3C89E8',
            error: '#E84749',
            info: '#8C8C8C',
          },
        },
      },
    },
  })

  nuxtApp.vueApp.use(vuetify)
})
