import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
import { setupStore } from './store'
import globalRegister from './global'
import 'normalize.css'

const app = createApp(App)
globalRegister(app)
app.use(store)
setupStore()
app.use(router)
app.mount('#app')

// console.log(import.meta.env.VITE_BASE_URL)
