import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

const vuetify = createVuetify({
  components,
  directives,
  theme: {
    defaultTheme: 'dark',
    themes: {
      dark: {
        colors: {
          primary: '#a7eecaff',
          secondary: '#eff8fdff',
          accent: '#edcad6ff',
          surface: '#1E1E2E',
          background: '#17171bff',
        },
      },
    },
  },
})

export default vuetify
