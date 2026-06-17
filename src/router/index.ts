import { createRouter, createWebHistory } from 'vue-router'
import Layout from '../layouts/layout.vue'
import AdminLayout from '../layouts/AdminLayout.vue'

import HomePage from '../pages/HomePage.vue'
import AdminHeroSlidesPage from '../pages/admin/AdminHeroSlidesPage.vue'
import ComplexDetailPage from '../pages/ComplexDetailPage.vue'
import InquiryPage from '../pages/InquiryPage.vue'
import ResidencesPage from '../pages/ResidencesPage.vue'
import AdminLocationsPage from '../pages/admin/AdminLocationsPage.vue'
import AdminAminitiesPage from '../pages/admin/AdminAminitiesPage.vue'
import AdminComplexesPage from '../pages/admin/AdminComplexesPage.vue'
import AdminResidencesPage from '../pages/admin/AdminResidencesPage.vue'
<<<<<<< HEAD
=======
import AmenitiesPage from '../pages/AmenityPage.vue'
>>>>>>> 27bdd21 (Devrim_Caesar_Project)

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: Layout,
      children: [
        {
          path: '',
          name: 'home',
          component: HomePage,
        },
        {
          path: 'residences',
          name: 'residences',
          component: ResidencesPage,
        },
        {
          path: 'complexes/:id',
          name: 'complex-detail',
          component: ComplexDetailPage,
        },
        {
          path: 'contact',
          name: 'contact',
          component: InquiryPage,
        },
        {  
          path: '/amenities',  
          name: 'amenities',  
          component: AmenitiesPage,
        }
      ],
    },

    {
      path: '/admin',
      component: AdminLayout,
      children: [
        {
          path: '',
          redirect: '/admin/hero-slides',
        },
        {
          path: 'hero-slides',
          name: 'admin-hero-slides',
          component: AdminHeroSlidesPage,
        },
        {
          path: 'locations',
          name: 'admin-locations',
          component: AdminLocationsPage,
        },
        {
          path: 'amenities',
          name: 'admin-amenities',
          component: AdminAminitiesPage,
        },
        {
          path: 'complexes',
          name: 'admin-complexes',
          component: AdminComplexesPage,
        },
        {
          path: 'residences',
          name: 'admin-residences',
          component: AdminResidencesPage,
        },
      ],
    },
<<<<<<< HEAD
    {
      path: '/admin/locations',
      name: 'admin-locations',
      component: AdminLocationsPage,
    },
    {
      path: '/admin/amenities',
      name: 'admin-amenities',
      component: AdminAminitiesPage
    },
    {
      path: '/admin/complexes',
      name: 'admin-complexes',
      component: AdminComplexesPage,
    },
    {
      path: '/admin/residences',
      name: 'admin-residences',
      component: AdminResidencesPage,
    }
=======
>>>>>>> 27bdd21 (Devrim_Caesar_Project)
  ],
})

export default router
