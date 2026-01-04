import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/shared/views/HomeView.vue'
import AboutView from '@/shared/views/AboutView.vue'
import { pokemonRoute } from '@/pokemons/router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      ...pokemonRoute,
      path: '/pokemons'
    },

    {
      path: '/tanstack-guide',
      name: 'tanstack-guide',
      component: () => import('../tanstack-guide/pages/MainGuide.vue')
    },

    {
      path: '/:pathMatch(.*)*',
      // redirect: () => ({ name: 'home' }),
      redirect: () => {
        console.log('ruta no existe')
        return { name: 'home' }
      }
    }
  ]
})

export default router
