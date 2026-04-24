<template>
  <aside class="admin-sidebar">
    <div class="admin-sidebar__brand">
      <span class="admin-sidebar__eyebrow">Dashboard</span>
      <h1 class="admin-sidebar__title">Devrim Caesar</h1>
    </div>

    <nav class="admin-sidebar__nav">
      <RouterLink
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
}

.admin-sidebar__nav {
  display: flex;
  flex-direction: column;
  gap: 8px;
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
