import './assets/main.css'

import { createApp } from 'vue'
import { createI18n } from 'vue-i18n'
import App from './App.vue'
import router from './router'

import PrimeVue from 'primevue/config'
import 'primeicons/primeicons.css'

import ToastService from 'primevue/toastservice'

// @ts-ignore
import Aura from '@/presets/aura'

// i18n language files
import enUS from '@/locales/en-US.json'
import ptPT from '@/locales/pt-PT.json'

const i18n = createI18n({
  locale: 'pt-PT',
  fallbackLocale: 'en-US',
  messages: {
    'en-US': enUS,
    'pt-PT': ptPT
  },
  legacy: false
})

const app = createApp(App)

app.use(PrimeVue, {
  unstyled: true,
  pt: Aura
})
app.use(ToastService)
app.use(router)
app.use(i18n)

app.mount('#app')
