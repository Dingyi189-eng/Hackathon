import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Sign from '../views/Sign.vue'

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/sign', name: 'Sign', component: Sign },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
