import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', name: 'Home', component: () => import('../views/Home.vue') },
  { path: '/chat', name: 'Chat', component: () => import('../views/Chat.vue') },
  { path: '/skills', name: 'Skills', component: () => import('../views/Skills.vue') },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router