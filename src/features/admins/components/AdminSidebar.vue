<template>
  <aside class="admin-sidebar">
    <div class="admin-sidebar__brand">
      <span class="admin-sidebar__eyebrow">Dashboard</span>
      <h1 class="admin-sidebar__title">Devrim Caesar</h1>
    </div>

    <nav class="admin-sidebar__nav">
      <button
        v-for="item in navItems"
        :key="item.key"
        class="admin-sidebar__link"
        :class="{ 'admin-sidebar__link--active': activeKey === item.key }"
        type="button"
        @click="emit('navigate', item.key)"
      >
        {{ item.label }}
      </button>
    </nav>

    <div class="admin-sidebar__hint">
      <slot name="hint">
        Commence par gérer les slides du hero pour la réunion.
      </slot>
    </div>
  </aside>
</template>

<script setup lang="ts">
export type AdminNavKey =
  | 'hero-slides'
  | 'complexes'
  | 'residences'
  | 'commodites'
  | 'demandes'

interface NavItem {
  key: AdminNavKey
  label: string
}

const navItems: NavItem[] = [
  { key: 'hero-slides', label: 'Hero Slides' },
  { key: 'complexes',   label: 'Complexes'   },
  { key: 'residences',  label: 'Résidences'  },
  { key: 'commodites',  label: 'Commodités'  },
  { key: 'demandes',    label: 'Demandes'    },
]

withDefaults(
  defineProps<{ activeKey?: AdminNavKey }>(),
  { activeKey: 'hero-slides' },
)

const emit = defineEmits<{
  (e: 'navigate', key: AdminNavKey): void
}>()
</script>