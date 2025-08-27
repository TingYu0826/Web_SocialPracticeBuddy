// web/src/main.js
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import { rolloverIfNeeded } from './utils/challengeState'

const app = createApp(App)

app.use(createPinia())   // 先掛 Pinia（守衛裡會用到）
rolloverIfNeeded()       // 只動 localStorage，不用 store，放這裡最單純
app.use(router)
app.mount('#app')

