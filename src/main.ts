import { createApp } from 'vue'
import App from './App.vue'
import store from './store/index.js' // подключаем наш store

const app = createApp(App)

app.use(store) // говорим Vue использовать Vuex
app.mount('#app')