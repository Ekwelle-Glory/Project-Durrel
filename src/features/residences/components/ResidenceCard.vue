<template>
  <article class="residence-card">
    <div class="residence-card__media">
      <img :src="mainImage" :alt="residence.title" class="residence-card__image" />

      <span v-if="residence.isFeatured" class="residence-card__badge">
        Premium
      </span>
    </div>

    <div class="residence-card__body">
      <div class="residence-card__main">
        <span class="residence-card__type">{{ formattedType }}</span>

        <h3 class="residence-card__title">{{ residence.title }}</h3>

        <p class="residence-card__location">
          {{ residence.complex?.name || 'Complexe' }}
          <template v-if="residence.complex?.city?.name">
            · {{ residence.complex.city.name }}
          </template>
        </p>

        <p class="residence-card__description">
          {{ shortDescription }}
        </p>

        <div class="residence-card__highlights">
          <span class="residence-card__highlight">Cadre premium</span>
          <span class="residence-card__highlight">Confort élevé</span>
          <span class="residence-card__highlight">Accès commodités</span>
        </div>
      </div>

      <div class="residence-card__aside">
        <span
          class="residence-card__status"
          :class="residence.isActive ? 'residence-card__status--active' : 'residence-card__status--inactive'"
        >
          {{ residence.isActive ? 'Disponible' : 'Indisponible' }}
        </span>

        <div class="residence-card__price-block">
          <span class="residence-card__price-label">À partir de</span>
          <strong class="residence-card__price">
            {{ formattedPrice }}
          </strong>
        </div>

        <RouterLink
          :to="`/residences/${residence.id}`"
          class="residence-card__cta"
        >
          Voir les détails
        </RouterLink>
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Residence } from '../types'

const props = defineProps<{
  residence: Residence
}>()

const fallbackImage =
  'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80'

const mainImage = computed(() => {
  if (props.residence.coverImage) return props.residence.coverImage

  const main = props.residence.images.find((img) => img.isMain && img.isActive)
  if (main) return main.imagePath

  const first = props.residence.images.find((img) => img.isActive)
  if (first) return first.imagePath

  return fallbackImage
})

const formattedType = computed(() => {
  const map: Record<string, string> = {
    STUDIO: 'Studio',
    APARTMENT: 'Appartement',
    PENTHOUSE: 'Penthouse',
    VILLA: 'Villa',
    HOUSE: 'Maison',
    DUPLEX: 'Duplex',
  }

  return map[props.residence.type] ?? props.residence.type
})

const shortDescription = computed(() => {
  const text = props.residence.description || 'Une résidence pensée pour conjuguer confort, élégance et qualité de vie.'
  return text.length > 150 ? `${text.slice(0, 150).trim()}...` : text
})

const formattedPrice = computed(() => {
  if (!props.residence.price) return 'Sur demande'
  return `${props.residence.price} ${props.residence.currency || ''}`.trim()
})
</script>

<style scoped>
.residence-card {
  display: grid;
  grid-template-columns: 320px 1fr;
  gap: 18px;
  background: #ffffff;
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 0 14px 34px rgba(17, 17, 17, 0.06);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.residence-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 18px 42px rgba(17, 17, 17, 0.09);
}

.residence-card__media {
  position: relative;
  min-height: 250px;
}

.residence-card__image {
  width: 100%;
  height: 100%;
  min-height: 250px;
  object-fit: cover;
  display: block;
}

.residence-card__badge {
  position: absolute;
  top: 14px;
  left: 14px;
  padding: 8px 12px;
  border-radius: 999px;
  background: rgba(17, 17, 17, 0.82);
  color: #ffffff;
  font-family: 'Outfit', sans-serif;
  font-size: 12px;
}

.residence-card__body {
  display: grid;
  grid-template-columns: 1fr 200px;
  gap: 18px;
  padding: 20px 20px 20px 0;
}

.residence-card__main {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.residence-card__type {
  font-family: 'Outfit', sans-serif;
  font-size: 12px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: #b88e4a;
}

.residence-card__title {
  margin: 0;
  font-family: 'Playfair Display', serif;
  font-size: 32px;
  line-height: 1.05;
  color: #111111;
}

.residence-card__location {
  margin: 0;
  font-family: 'Outfit', sans-serif;
  font-size: 14px;
  color: rgba(17, 17, 17, 0.62);
}

.residence-card__description {
  margin: 0;
  font-family: 'Outfit', sans-serif;
  font-size: 14px;
  line-height: 1.8;
  color: rgba(17, 17, 17, 0.72);
}

.residence-card__highlights {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 4px;
}

.residence-card__highlight {
  padding: 8px 12px;
  border-radius: 999px;
  background: #f6f1ea;
  font-family: 'Outfit', sans-serif;
  font-size: 12px;
  color: #111111;
}

.residence-card__aside {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: space-between;
  gap: 14px;
}

.residence-card__status {
  padding: 8px 12px;
  border-radius: 999px;
  font-family: 'Outfit', sans-serif;
  font-size: 12px;
  font-weight: 600;
}

.residence-card__status--active {
  background: #ecf8ef;
  color: #206b36;
}

.residence-card__status--inactive {
  background: #f3f3f3;
  color: #666666;
}

.residence-card__price-block {
  text-align: right;
}

.residence-card__price-label {
  display: block;
  margin-bottom: 4px;
  font-family: 'Outfit', sans-serif;
  font-size: 12px;
  color: rgba(17, 17, 17, 0.55);
}

.residence-card__price {
  font-family: 'Playfair Display', serif;
  font-size: 28px;
  color: #111111;
}

.residence-card__cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 12px 16px;
  border-radius: 14px;
  background: #111111;
  color: #ffffff;
  text-decoration: none;
  font-family: 'Outfit', sans-serif;
  font-size: 14px;
}

@media (max-width: 1024px) {
  .residence-card {
    grid-template-columns: 1fr;
  }

  .residence-card__body {
    grid-template-columns: 1fr;
    padding: 18px;
  }

  .residence-card__aside {
    align-items: flex-start;
  }
}
</style>