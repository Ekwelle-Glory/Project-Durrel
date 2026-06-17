import {
  Images,
  MapPin,
  Sparkles,
  Building2,
  Home,
} from 'lucide-vue-next'

export const sidebarItems = [
  // {
  //   title: 'Dashboard',
  //   path: '/admin',
  //   icon: LayoutDashboard,
  // },
  {
    title: 'Hero slides',
    path: '/admin/hero-slides',
    icon: Images,
  },
  {
    title: 'Localisations',
    path: '/admin/locations',
    icon: MapPin,
  },
  {
    title: 'Amenities',
    path: '/admin/amenities',
    icon: Sparkles,
  },
  {
    title: 'Complexes',
    path: '/admin/complexes',
    icon: Building2,
  },
  {
    title: 'Résidences',
    path: '/admin/residences',
    icon: Home,
  },
]