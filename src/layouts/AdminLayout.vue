<script setup lang="ts">
import AdminSidebar from '../features/admins/components/AdminSidebar.vue'
</script>

<template>
  <div class="admin-layout">
    <AdminSidebar />

    <main class="admin-layout__main">
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
.admin-layout {
  display: flex;
  height: 100vh;
  overflow: hidden;
  background: #f7f4ef;
}

.admin-layout__main {
  flex: 1;
  min-width: 0;
  height: 100vh;
  overflow-y: auto;
}
</style>