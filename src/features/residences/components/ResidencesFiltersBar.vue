<template>
  <section class="filters-bar">
    <div class="filters-bar__grid">
      <div class="filters-bar__field">
        <label>Recherche</label>
        <input
          :value="search"
          type="text"
          placeholder="Nom de résidence..."
          @input="$emit('update:search', ($event.target as HTMLInputElement).value)"
        />
      </div>

      <div class="filters-bar__field">
        <label>Type</label>
        <select
          :value="selectedType"
          @change="$emit('update:selectedType', ($event.target as HTMLSelectElement).value)"
        >
          <option value="">Tous les types</option>
          <option value="STUDIO">Studio</option>
          <option value="APARTMENT">Appartement</option>
          <option value="PENTHOUSE">Penthouse</option>
          <option value="VILLA">Villa</option>
          <option value="HOUSE">Maison</option>
          <option value="DUPLEX">Duplex</option>
        </select>
      </div>

      <div class="filters-bar__field">
        <label>Complexe</label>
        <input
          :value="complexSearch"
          type="text"
          placeholder="Nom du complexe"
          @input="$emit('update:complexSearch', ($event.target as HTMLInputElement).value)"
        />
      </div>

      <div class="filters-bar__field filters-bar__field--checkbox">
        <label class="checkbox">
          <input
            :checked="premiumOnly"
            type="checkbox"
            @change="$emit('update:premiumOnly', ($event.target as HTMLInputElement).checked)"
          />
          <span>Premium seulement</span>
        </label>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{
  search: string
  selectedType: string
  complexSearch: string
  premiumOnly: boolean
}>()

defineEmits<{
  (e: 'update:search', value: string): void
  (e: 'update:selectedType', value: string): void
  (e: 'update:complexSearch', value: string): void
  (e: 'update:premiumOnly', value: boolean): void
}>()
</script>

<style scoped>
.filters-bar {
  margin-bottom: 28px;
  padding: 20px;
  border-radius: 24px;
  background: #ffffff;
  box-shadow: 0 12px 28px rgba(17, 17, 17, 0.05);
}

.filters-bar__grid {
  display: grid;
  grid-template-columns: 1.2fr 1fr 1fr auto;
  gap: 14px;
  align-items: end;
}

.filters-bar__field {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.filters-bar__field label {
  font-family: 'Outfit', sans-serif;
  font-size: 13px;
  font-weight: 500;
  color: #111111;
}

.filters-bar__field input,
.filters-bar__field select {
  height: 46px;
  border: 1px solid rgba(17, 17, 17, 0.1);
  border-radius: 14px;
  padding: 0 14px;
  font-family: 'Outfit', sans-serif;
  font-size: 14px;
  background: #ffffff;
}

.filters-bar__field--checkbox {
  min-width: 180px;
}

.checkbox {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 46px;
  font-family: 'Outfit', sans-serif;
  font-size: 14px;
  color: #111111;
}

@media (max-width: 1024px) {
  .filters-bar__grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 768px) {
  .filters-bar__grid {
    grid-template-columns: 1fr;
  }
}
</style>