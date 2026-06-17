<template>
  <main class="amenities-page">
    <section class="amenities-hero">
      <div class="amenities-hero__inner">
        <span class="eyebrow">Commodités</span>
        <h1>Des services pensés pour enrichir votre quotidien</h1>
        <p>
          Explorez les espaces, services et expériences qui accompagnent nos complexes
          et résidences.
        </p>
      </div>
    </section>

    <section class="amenities-content">
      <div class="amenities-container">
        <div class="category-tabs">
          <button
            v-for="category in categories"
            :key="category.value"
            type="button"
            class="category-tab"
            :class="{ 'category-tab--active': selectedCategory === category.value }"
            @click="selectedCategory = category.value"
          >
            {{ category.label }}
          </button>
        </div>

        <div v-if="isLoading" class="state">
          Chargement des commodités...
        </div>

        <div v-else-if="errorMessage" class="state state--error">
          {{ errorMessage }}
        </div>

        <div v-else-if="!filteredAmenities.length" class="state">
          Aucune commodité disponible.
        </div>

        <template v-else>
          <section v-if="featuredAmenity" class="featured-amenity">
            <div class="featured-amenity__image">
              <img :src="getAmenityImage(featuredAmenity)" :alt="featuredAmenity.name" />
            </div>

            <div class="featured-amenity__content">
              <span class="eyebrow">{{ formatCategory(featuredAmenity.category) }}</span>
              <h2>{{ featuredAmenity.name }}</h2>
              <p>
                {{
                  featuredAmenity.description ||
                  'Une commodité pensée pour offrir plus de confort, de sérénité et de valeur au quotidien.'
                }}
              </p>
            </div>
          </section>

          <section class="amenities-grid">
            <article
              v-for="amenity in remainingAmenities"
              :key="amenity.id"
              class="amenity-card"
            >
              <div class="amenity-card__image">
                <img :src="getAmenityImage(amenity)" :alt="amenity.name" />
              </div>

              <div class="amenity-card__body">
                <span>{{ formatCategory(amenity.category) }}</span>
                <h3>{{ amenity.name }}</h3>
                <p>
                  {{
                    amenity.description ||
                    'Une expérience pensée pour compléter votre cadre de vie.'
                  }}
                </p>
              </div>
            </article>
          </section>
        </template>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { getAdminAmenities } from '../features/admins/aminities/amenity.api'
import type {
  Amenity,
  AmenityCategory,
} from '../features/admins/aminities/amenity.types'

type CategoryFilter = AmenityCategory | 'ALL'

const amenities = ref<Amenity[]>([])
const isLoading = ref(false)
const errorMessage = ref<string | null>(null)
const selectedCategory = ref<CategoryFilter>('ALL')

const categories: { label: string; value: CategoryFilter }[] = [
  { label: 'Tout', value: 'ALL' },
  { label: 'Bien-être', value: 'WELLNESS' },
  { label: 'Loisir', value: 'LEISURE' },
  { label: 'Sport', value: 'SPORT' },
  { label: 'Famille', value: 'FAMILY' },
  { label: 'Restauration', value: 'DINING' },
  { label: 'Business', value: 'BUSINESS' },
  { label: 'Sécurité', value: 'SECURITY' },
]

const filteredAmenities = computed(() => {
  return amenities.value
    .filter((amenity) => amenity.isActive)
    .filter((amenity) => {
      return selectedCategory.value === 'ALL' || amenity.category === selectedCategory.value
    })
    .sort((a, b) => a.sortOrder - b.sortOrder)
})

const featuredAmenity = computed(() => {
  return filteredAmenities.value.find((amenity) => amenity.isFeatured) || filteredAmenities.value[0]
})

const remainingAmenities = computed(() => {
  return filteredAmenities.value.filter((amenity) => amenity.id !== featuredAmenity.value?.id)
})

function formatCategory(category: AmenityCategory): string {
  const map: Record<AmenityCategory, string> = {
    WELLNESS: 'Bien-être',
    LEISURE: 'Loisir',
    SPORT: 'Sport',
    FAMILY: 'Famille',
    DINING: 'Restauration',
    BUSINESS: 'Business',
    SECURITY: 'Sécurité',
  }

  return map[category]
}

function getAmenityImage(amenity: Amenity): string {
  return (
    amenity.imagePath ||
    'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80'
  )
}

async function loadAmenities() {
  try {
    isLoading.value = true
    errorMessage.value = null
    amenities.value = await getAdminAmenities()
  } catch (error) {
    console.error(error)
    errorMessage.value = 'Impossible de charger les commodités.'
  } finally {
    isLoading.value = false
  }
}

onMounted(loadAmenities)
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Outfit:wght@300;400;500;600;700&display=swap');

.amenities-page {
  min-height: 100vh;
  background: #f8f4ee;
  color: #111;
}

.amenities-hero {
  padding: 110px 0 70px;
  background: #f8f4ee;
  text-align: center;
}

.amenities-hero__inner {
  max-width: 920px;
  margin: 0 auto;
  padding: 0 40px;
}

.eyebrow {
  display: inline-block;
  margin-bottom: 14px;
  font-family: 'Outfit', sans-serif;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: #c8a96e;
}

.amenities-hero h1 {
  margin: 0;
  font-family: 'Playfair Display', serif;
  font-size: clamp(42px, 5vw, 76px);
  line-height: 1.04;
}

.amenities-hero p {
  max-width: 680px;
  margin: 22px auto 0;
  font-family: 'Outfit', sans-serif;
  font-size: 16px;
  line-height: 1.85;
  color: rgba(17, 17, 17, 0.68);
}

.amenities-content {
  padding: 20px 0 110px;
}

.amenities-container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 40px;
}

.category-tabs {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  margin-bottom: 44px;
}

.category-tab {
  border: 1px solid rgba(17, 17, 17, 0.08);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.62);
  padding: 11px 18px;
  font-family: 'Outfit', sans-serif;
  font-size: 13px;
  font-weight: 600;
  color: rgba(17, 17, 17, 0.62);
  cursor: pointer;
  transition: all 0.25s ease;
}

.category-tab:hover,
.category-tab--active {
  background: #111;
  color: #fff;
  border-color: #111;
}

.featured-amenity {
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 36px;
  align-items: center;
  margin-bottom: 34px;
  padding: 28px;
  border-radius: 42px;
  background: #ebe1d4;
}

.featured-amenity__image {
  height: 460px;
  overflow: hidden;
  border-radius: 34px;
  background: #111;
}

.featured-amenity__image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.featured-amenity__content {
  padding: 20px;
}

.featured-amenity__content h2 {
  margin: 0 0 18px;
  font-family: 'Playfair Display', serif;
  font-size: clamp(34px, 4vw, 58px);
  line-height: 1.08;
}

.featured-amenity__content p {
  margin: 0;
  font-family: 'Outfit', sans-serif;
  font-size: 16px;
  line-height: 1.85;
  color: rgba(17, 17, 17, 0.68);
}

.amenities-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}

.amenity-card {
  overflow: hidden;
  border-radius: 30px;
  background: rgba(255, 255, 255, 0.66);
  border: 1px solid rgba(17, 17, 17, 0.045);
  box-shadow: 0 18px 44px rgba(17, 17, 17, 0.045);
  transition: transform 0.28s ease, box-shadow 0.28s ease;
}

.amenity-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 26px 60px rgba(17, 17, 17, 0.08);
}

.amenity-card__image {
  height: 260px;
  background: #111;
  overflow: hidden;
}

.amenity-card__image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.45s ease;
}

.amenity-card:hover .amenity-card__image img {
  transform: scale(1.05);
}

.amenity-card__body {
  padding: 22px;
}

.amenity-card__body span {
  display: inline-block;
  margin-bottom: 10px;
  font-family: 'Outfit', sans-serif;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: #c8a96e;
}

.amenity-card__body h3 {
  margin: 0 0 10px;
  font-family: 'Playfair Display', serif;
  font-size: 28px;
}

.amenity-card__body p {
  margin: 0;
  font-family: 'Outfit', sans-serif;
  font-size: 14px;
  line-height: 1.7;
  color: rgba(17, 17, 17, 0.64);
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.state {
  padding: 60px 0;
  text-align: center;
  font-family: 'Outfit', sans-serif;
  color: rgba(17, 17, 17, 0.62);
}

.state--error {
  color: #9d2b2b;
}

@media (max-width: 1050px) {
  .featured-amenity,
  .amenities-grid {
    grid-template-columns: 1fr;
  }

  .featured-amenity__image {
    height: 360px;
  }
}

@media (max-width: 680px) {
  .amenities-hero {
    padding: 80px 0 50px;
  }

  .amenities-hero__inner,
  .amenities-container {
    padding: 0 20px;
  }

  .featured-amenity {
    padding: 18px;
    border-radius: 30px;
  }

  .featured-amenity__image {
    height: 280px;
    border-radius: 24px;
  }

  .amenity-card__image {
    height: 230px;
  }
}
</style>