import { createApp } from 'vue'
import App from './App.vue'
import './assets/styles.css'
import { initLanguage } from './i18n'

// Initialize language
initLanguage()

createApp(App).mount('#app')