import { createApp } from 'vue'
import {createHead} from '@unhead/vue/client'
import './style/style.scss'
import App from './App.vue'
import router from './router'

const head = createHead()

createApp(App).use(router).use(head).mount('#app')

