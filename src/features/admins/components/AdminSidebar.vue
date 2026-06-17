<script setup lang="ts">
import { sidebarItems } from '../../../constants/sidebar-items'
</script>

<template>
  <aside class="admin-sidebar">
    <div class="admin-sidebar__brand">
      <div class="admin-sidebar__brand-inner">
        <div class="admin-sidebar__logo">D.C.</div>

        <div class="admin-sidebar__text">
          <p class="admin-sidebar__title">Admin Panel</p>
          <p class="admin-sidebar__subtitle">Back Office</p>
        </div>
      </div>
    </div>

    <nav class="admin-sidebar__nav">
      <RouterLink
<<<<<<< HEAD
        v-for="item in navItems"
        :key="item.key"
        :to="item.to"
        class="admin-sidebar__link"
        :class="{ 'admin-sidebar__link--active': isItemActive(item) }"
      >
        {{ item.label }}
      </RouterLink>
    </nav>

    <div class="admin-sidebar__hint">
      <slot name="hint">
        Utilise le menu pour gérer les contenus du site.
      </slot>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { RouterLink, useRoute } from 'vue-router'

export type AdminNavKey =
  | 'hero-slides'
  | 'complexes'
  | 'residences'
  | 'amenities'
  | 'locations'

interface NavItem {
  key: AdminNavKey
  label: string
  to: string
}

const navItems: NavItem[] = [
  { key: 'hero-slides', label: 'Hero Slides', to: '/admin/hero-slides' },
  { key: 'complexes', label: 'Complexes', to: '/admin/complexes' },
  { key: 'residences', label: 'Résidences', to: '/admin/residences' },
  { key: 'amenities', label: 'Commodités', to: '/admin/amenities' },
  { key: 'locations', label: 'Localisation', to: '/admin/locations' },
]

const route = useRoute()

const props = withDefaults(
  defineProps<{ activeKey?: AdminNavKey }>(),
  { activeKey: undefined },
)

function isItemActive(item: NavItem) {
  if (props.activeKey) return item.key === props.activeKey
  return route.path.startsWith(item.to)
}
</script>

<style scoped>
.admin-sidebar {
  width: 240px;
  background: #0f172a;
  color: #e2e8f0;
  padding: 24px 16px;
  border-right: 1px solid rgba(148, 163, 184, 0.2);
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.admin-sidebar__eyebrow {
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: #94a3b8;
}

.admin-sidebar__title {
  margin-top: 6px;
  font-size: 20px;
=======
        v-for="item in sidebarItems"
        :key="item.path"
        :to="item.path"
        :title="item.title"
        class="admin-sidebar__link"
        :class="{ 'admin-sidebar__link--active': $route.path === item.path }"
      >
        <component :is="item.icon" class="admin-sidebar__icon" />

        <span class="admin-sidebar__label">
          {{ item.title }}
        </span>
      </RouterLink>
    </nav>
  </aside>
</template>

<style scoped>
.admin-sidebar {
  position: sticky;
  top: 0;
  height: 100vh;
  width: 80px;
  flex-shrink: 0;
  overflow: hidden;
  background: #047857;
  color: #ffffff;
  border-right: 1px solid #065f46;
  transition: width 0.3s ease;
}

.admin-sidebar:hover {
  width: 256px;
}

.admin-sidebar__brand {
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-bottom: 1px solid #065f46;
  padding: 0 16px;
}

.admin-sidebar__brand-inner {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 12px;
  overflow: hidden;
}

.admin-sidebar__logo {
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  border-radius: 14px;
  background: #ffffff;
  color: #047857;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  font-weight: 800;
}

.admin-sidebar__text {
  display: none;
  min-width: 0;
}

.admin-sidebar:hover .admin-sidebar__text {
  display: block;
}

.admin-sidebar__title {
  margin: 0;
  font-size: 14px;
  font-weight: 700;
  white-space: nowrap;
}

.admin-sidebar__subtitle {
  margin: 2px 0 0;
  font-size: 12px;
  color: #d1fae5;
  white-space: nowrap;
>>>>>>> 27bdd21 (Devrim_Caesar_Project)
}

.admin-sidebar__nav {
  display: flex;
  flex-direction: column;
  gap: 8px;
<<<<<<< HEAD
}

.admin-sidebar__link {
  color: inherit;
  text-decoration: none;
  padding: 10px 12px;
  border-radius: 10px;
  background: transparent;
}

.admin-sidebar__link:hover {
  background: rgba(148, 163, 184, 0.15);
}

.admin-sidebar__link--active {
  background: #c8a96e;
  color: #1e293b;
  font-weight: 600;
}

.admin-sidebar__hint {
  margin-top: auto;
  font-size: 13px;
  color: #94a3b8;
}

@media (max-width: 1024px) {
  .admin-sidebar {
    width: 100%;
  }
}
</style>
=======
  padding: 12px;
}

.admin-sidebar__link {
  display: flex;
  align-items: center;
  gap: 12px;
  height: 48px;
  padding: 0 16px;
  border-radius: 14px;
  color: #ffffff;
  text-decoration: none;
  transition: background 0.2s ease, color 0.2s ease;
}

.admin-sidebar__link:hover {
  background: #059669;
}

.admin-sidebar__link--active {
  background: #ffffff;
  color: #047857;
}

.admin-sidebar__icon {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
}

.admin-sidebar__label {
  display: none;
  white-space: nowrap;
  font-size: 14px;
  font-weight: 600;
}

.admin-sidebar:hover .admin-sidebar__label {
  display: inline;
}
</style>
>>>>>>> 27bdd21 (Devrim_Caesar_Project)
