import { createApp } from 'vue'
import App from './App.vue'
import { createPinia } from 'pinia'
// ignore missing declaration for the JS router file
// @ts-ignore
import router from './router'

const app = createApp(App)
app.use(createPinia())
app.use(router)
app.mount('#app')
