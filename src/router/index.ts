import Contacto from "@/pages/Contacto.vue";
import ArtesPlast from "@/pages/galeria/ArtesPlast.vue";
import Articulos from "@/pages/galeria/Articulos.vue";
import Galeria from "@/pages/galeria/Galeria.vue";
import PagArticulo from "@/pages/galeria/pagArticulo.vue";
import PagObra from "@/pages/galeria/PagObra.vue";
import Home from "@/pages/home/Home.vue";
import Layout from "@/pages/home/Layout.vue";
import Manifiesto from "@/pages/Manifiesto.vue";
import { createRouter, createWebHashHistory } from "vue-router";


export const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),

  routes: [
    {
      path: '/',
      component: Layout,
      children: [
        {
          path: '',
          name: 'inicio',
          component: Home
        }
      ]
    },
    {
      path: '/galeria',
      component: Layout,
      children: [
        {
          path: 'obras',
          children: [
            {
              path: '',
              name: 'obras',
              component: ArtesPlast
            },
            {
              path:':id',
              name: 'paginaobra',
              component: PagObra
            }
          ]
        },
        {
          path: 'articulos',
          children: [
            {
              path: '',
              name: 'articulos',
              component: Articulos
            },
            {
              path:':id',
              name: 'paginaarticulo',
              component: PagArticulo
            }
          ]
        },
      ]
    },
    {
      path: '/manifiesto',
      component: Layout,
      children: [
        {
          path: '',
          name: 'manifiesto',
          component: Manifiesto
        }
      ]
    },
    {
      path: '/contacto',
      component: Layout,
      children: [
        {
          path: '',
          name: 'contacto',
          component: Contacto
        }
      ]
    },
    {
      path: '/:patchMatch(.*)',
      redirect: '/'
    }
  ],

  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }
    return { top: 0 }
  },
})