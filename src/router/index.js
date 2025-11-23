import { createRouter, createWebHistory } from 'vue-router'

//He tre al componentt receptes com children de Receptes ja que al ser una pagina 
// diferent nova es mostra millor la interficie, i per poder aagfar la prop o trec de la URL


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
    },
    {
      path: '/receptes/:id',
      component: () => import('@/views/ReceptaDetail/ReceptaDetail.vue'),
    },
    {
      path: '/Gadgets',
      name: 'GadgetShop',
      component: () => import('@/views/GadgetView/GadgetView.vue'),
    },
    {
      path: '/:pathMatch(.*)*',  // Captura cualquier ruta no definida
      name: 'notfound',
      component: () => import('@/views/NotFound.vue'),
    }
  ],
})

export default router
