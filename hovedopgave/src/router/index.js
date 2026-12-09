//"Guide" til scroll: https://router.vuejs.org/guide/advanced/scroll-behavior
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            name: 'home',
            component: () => import('../views/HomeView.vue'),
          },
        {
            path: '/maden',
            name: 'food',
            component: () => import('../views/SubView.vue'),
        }
    ],

    scrollBehavior(){
        return{ top: 0, behavior: 'instant'}
    }
  })
  
  export default router