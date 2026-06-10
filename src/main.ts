import App from './App.vue'
import { createFrontendDependencies } from './app/createFrontendDependencies'
import { dependenciesKey } from './app/dependenciesKey'
import { router } from './router'
import {
  QBanner,
  QBtn,
  QCard,
  QCardSection,
  QForm,
  QInput,
  QLayout,
  QPage,
  QPageContainer,
  Quasar,
} from 'quasar'
import '@quasar/extras/material-icons/material-icons.css'
import 'quasar/dist/quasar.css'
import './style.css'

import { createApp } from 'vue'

createApp(App)
  .use(Quasar, {
    components: {
      QBanner,
      QBtn,
      QCard,
      QCardSection,
      QForm,
      QInput,
      QLayout,
      QPage,
      QPageContainer,
    },
    config: {
      brand: {
        primary: '#2d6a4f',
        secondary: '#46524c',
        accent: '#b8792e',
        positive: '#2f7d57',
        negative: '#b84034',
        warning: '#b7791f',
      },
    },
  })
  .use(router)
  .provide(dependenciesKey, createFrontendDependencies())
  .mount('#app')
