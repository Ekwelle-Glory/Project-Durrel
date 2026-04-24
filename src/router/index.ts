import { createRouter, createWebHistory } from 'vue-router'
import Layout from '../layouts/layout.vue'
import HomePage from '../pages/HomePage.vue'
import AdminHeroSlidesPage from '../pages/admin/AdminHeroSlidesPage.vue'
import ComplexDetailPage from '../pages/ComplexDetailPage.vue'
import InquiryPage from '../pages/InquiryPage.vue'
import ResidencesPage from '../pages/ResidencesPage.vue'
import AdminLocationsPage from '../pages/admin/AdminLocationsPage.vue'
import AdminAminitiesPage from '../pages/admin/AdminAminitiesPage.vue'
import AdminComplexesPage from '../pages/admin/AdminComplexesPage.vue'
import AdminResidencesPage from '../pages/admin/AdminResidencesPage.vue'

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
          path: '/residences',
          name: 'residences',
          component: ResidencesPage,
        },
        {
          path: '/complexes/:id',
          name: 'complex-detail',
          component: ComplexDetailPage,
        },
        {
          path: '/contact',
          name: 'contact',
          component: InquiryPage,
        }
      ],
    },
    {
      path: '/admin/hero-slides',
      name: 'admin-hero-slides',
      component: AdminHeroSlidesPage,
    },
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
  ],
})

export default router
