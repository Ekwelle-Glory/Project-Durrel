<template>
  <div class="residences-page">
    <section class="residences-page__hero">
      <div class="residences-page__container">
        <span class="residences-page__eyebrow">Nos résidences</span>
        <h1 class="residences-page__title">Trouvez la résidence qui vous correspond</h1>
        <p class="residences-page__subtitle">
          Explorez nos studios, appartements, villas et penthouses au sein de nos différents complexes.
        </p>
      </div>
    </section>

    <section class="residences-page__content">
      <div class="residences-page__container">
        <ResidencesFiltersBar
          v-model:search="search"
          v-model:selectedType="selectedType"
          v-model:complexSearch="complexSearch"
          v-model:premiumOnly="premiumOnly"
        />

        <div class="residences-layout">
          <!-- Sidebar -->
          <aside class="residences-sidebar">
            <div class="sidebar-card">
              <h3>Filtres actifs</h3>
              <div class="sidebar-tags">
                <span v-if="search" class="sidebar-tag">{{ search }}</span>
                <span v-if="selectedType" class="sidebar-tag">{{ formatType(selectedType) }}</span>
                <span v-if="complexSearch" class="sidebar-tag">{{ complexSearch }}</span>
                <span v-if="premiumOnly" class="sidebar-tag">Premium</span>
                <span
                  v-if="!search && !selectedType && !complexSearch && !premiumOnly"
                  class="sidebar-empty"
                >
                  Aucun filtre actif
                </span>
              </div>
            </div>
          </aside>

          <!-- Results -->
          <div class="residences-results">
            <div class="residences-results__top">
              <p class="residences-results__count">
                {{ filteredResidences.length }} résidence<span v-if="filteredResidences.length > 1">s</span> trouvée<span v-if="filteredResidences.length > 1">s</span>
              </p>
            </div>

            <div v-if="isLoading" class="results-state">
              Chargement des résidences...
            </div>

            <div v-else-if="errorMessage" class="results-state results-state--error">
              {{ errorMessage }}
            </div>

            <div v-else-if="!filteredResidences.length" class="results-state">
              Aucune résidence ne correspond à votre recherche.
            </div>

            <div v-else class="residences-list">
              <ResidenceCard
                v-for="residence in filteredResidences"
                :key="residence.id"
                :residence="residence"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import ResidenceCard from '../features/residences/components/ResidenceCard.vue'
import ResidencesFiltersBar from '../features/residences/components/ResidencesFiltersBar.vue'
import { getResidences } from '../features/residences/api'
import type { Residence } from '../features/residences/types'

const residences = ref<Residence[]>([])
const isLoading = ref(false)
const errorMessage = ref<string | null>(null)

const search = ref('')
const selectedType = ref('')
const complexSearch = ref('')
const premiumOnly = ref(false)

function formatType(type: string): string {
  const map: Record<string, string> = {
    STUDIO: 'Studio',
    APARTMENT: 'Appartement',
    PENTHOUSE: 'Penthouse',
    VILLA: 'Villa',
    HOUSE: 'Maison',
    DUPLEX: 'Duplex',
  }

  return map[type] ?? type
}

const filteredResidences = computed(() => {
  return residences.value.filter((residence) => {
    const matchesSearch =
      !search.value ||
      residence.title.toLowerCase().includes(search.value.toLowerCase())

    const matchesType =
      !selectedType.value || residence.type === selectedType.value

    const matchesComplex =
      !complexSearch.value ||
      residence.complex?.name?.toLowerCase().includes(complexSearch.value.toLowerCase())

    const matchesPremium =
      !premiumOnly.value || residence.isFeatured

    return matchesSearch && matchesType && matchesComplex && matchesPremium
  })
})

async function loadResidences() {
  try {
    isLoading.value = true
    errorMessage.value = null
    residences.value = await getResidences()
  } catch (error) {
    console.error(error)
    errorMessage.value = 'Impossible de charger les résidences.'
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  loadResidences()
})
</script>

<style scoped>
.residences-page {
  background: #f8f4ee;
  min-height: 100vh;
}

.residences-page__hero {
  padding: 54px 0 26px;
}

.residences-page__container {
  max-width: 1440px;
  margin: 0 auto;
  padding: 40px !important;
  box-sizing: border-box;
}

.residences-page__eyebrow {
  display: inline-block;
  margin-bottom: 14px;
  font-family: 'Outfit', sans-serif;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: #b88e4a;
}

.residences-page__title {
  margin: 0 0 14px;
  font-family: 'Playfair Display', serif;
  font-size: clamp(38px, 5vw, 72px);
  line-height: 1.04;
  color: #111111;
}

.residences-page__subtitle {
  margin: 0;
  max-width: 760px;
  font-family: 'Outfit', sans-serif;
  font-size: 16px;
  line-height: 1.85;
  color: rgba(17, 17, 17, 0.72);
}

.residences-page__content {
  padding: 10px 0 90px;
}

.residences-layout {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 24px;
}

.residences-sidebar {
  position: sticky;
  top: 110px;
  align-self: start;
}

.sidebar-card {
  background: #ffffff;
  border-radius: 24px;
  padding: 20px;
  box-shadow: 0 12px 28px rgba(17, 17, 17, 0.05);
}

.sidebar-card h3 {
  margin: 0 0 14px;
  font-family: 'Playfair Display', serif;
  font-size: 24px;
  color: #111111;
}

.sidebar-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.sidebar-tag {
  display: inline-flex;
  align-items: center;
  padding: 8px 12px;
  border-radius: 999px;
  background: #f6f1ea;
  font-family: 'Outfit', sans-serif;
  font-size: 13px;
  color: #111111;
}

.sidebar-empty {
  font-family: 'Outfit', sans-serif;
  font-size: 14px;
  color: rgba(17, 17, 17, 0.58);
}

.residences-results__top {
  margin-bottom: 18px;
}

.residences-results__count {
  margin: 0;
  font-family: 'Outfit', sans-serif;
  font-size: 14px;
  color: rgba(17, 17, 17, 0.66);
}

.residences-list {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.results-state {
  padding: 28px 0;
  font-family: 'Outfit', sans-serif;
  font-size: 15px;
  color: rgba(17, 17, 17, 0.62);
}

.results-state--error {
  color: #a94442;
}

@media (max-width: 1100px) {
  .residences-layout {
    grid-template-columns: 1fr;
  }

  .residences-sidebar {
    position: static;
  }
}

@media (max-width: 768px) {
  .residences-page__container {
    padding: 0 18px;
  }

  .residences-page__hero {
    padding-top: 34px;
  }
}
</style>