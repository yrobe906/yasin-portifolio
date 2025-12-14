import { createRouter, createWebHistory } from 'vue-router'
import Portifolio from '../views/portifolio.vue'

const routes = [
  {
    path: '/',
    name: 'Portifolio',
    component: Portifolio
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
