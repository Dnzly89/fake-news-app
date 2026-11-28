import { createApp } from 'vue'
import { createPinia } from 'pinia'
import './assets/styles/main.css'
import App from './App.vue'
import router from './router'
import { useNewsStore } from './stores/news.store'

import './style.css'

const app = createApp(App)

const pinia = createPinia()

app.use(pinia)

const newsStore = useNewsStore(pinia)
newsStore.loadFavorites()

app.use(router)

app.mount('#app')