import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Inici',
      component: () => import('@/views/HomeView/HomeView.vue'),
    },
    {
      path: '/Receptes',
      name: 'Receptes',
      component: () => import('@/views/ReceptesView/ReceptesView.vue'),
      children: [
        {
          path: ':id',
          name: 'ReceptaDetail',
          component: () => import('@/views/ReceptaDetail/ReceptaDetail.vue'),
        },
      ],
    },
    {
      path: '/Gadgets',
      name: 'GadgetShop',
      component: () => import('@/views/GadgetView/GadgetView.vue'),
    },
  ],
})

export default router
