import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    // component: HomeView,
    components: {
      default: () => import('@/views/HomeView.vue'),
      navbar: () => import('@/components/NavBar.vue'),
    }, //lazy load
  },
  {
    path: '/contact',
    components: {
      default: () => import('@/views/ContactView.vue'),
      navbar: () => import('@/components/NavBar.vue'),
    },
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: routes,
})

export default router
