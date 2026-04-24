<template>
  <section class="lifestyle-section" ref="sectionRef">
    <div class="lifestyle-section__container">
      <!-- Intro -->
      <div class="lifestyle-section__intro">
        <span class="lifestyle-section__eyebrow">Lifestyle</span>
        <h2 class="ls__title" ref="titleRef">
          Plus qu'un lieu de vie,<br>
          <em>un écosystème complet</em>
        </h2>
        <p class="lifestyle-section__description">
          Découvrez un univers pensé pour conjuguer confort, services, mobilité
          et expériences, à travers un réseau résidentiel premium.
        </p>
      </div>

      <div class="lifestyle-section__layout">
        <!-- Menu -->
        <aside class="lifestyle-tabs" ref="tabsRef">
          <button v-for="tab in tabs" :key="tab.id" type="button" class="lifestyle-tabs__item"
            :class="{ 'lifestyle-tabs__item--active': activeTab === tab.id }" @click="handleTabChange(tab.id)">
            {{ tab.label }}
          </button>
        </aside>

        <!-- Panel -->
        <div class="lifestyle-panel">
          <div class="lifestyle-panel__content">
            <!-- Media -->
            <div class="lifestyle-panel__media" ref="mediaRef">
              <Transition name="image-fade" mode="out-in">
                <img :key="`${activeTab}-${currentImage}`" :src="currentImage" :alt="currentPanel.title"
                  class="lifestyle-panel__image" />
              </Transition>

              <div class="lifestyle-panel__image-overlay" />

              <div class="lifestyle-panel__dots" v-if="currentImages.length > 1">
                <button v-for="(img, index) in currentImages" :key="`${activeTab}-dot-${index}`" type="button"
                  class="lifestyle-panel__dot" :class="{ 'lifestyle-panel__dot--active': index === currentImageIndex }"
                  @click="setImage(index)" aria-label="Changer d’image" />
              </div>
            </div>

            <!-- Text -->
            <div class="lifestyle-panel__text" ref="textRef">
              <span class="lifestyle-panel__label">{{ currentPanel.label }}</span>
              <h3 class="lifestyle-panel__title">{{ currentPanel.title }}</h3>
              <p class="lifestyle-panel__description">
                {{ currentPanel.description }}
              </p>

              <div class="lifestyle-panel__chips">
                <span v-for="item in currentPanel.items" :key="item" class="lifestyle-panel__chip">
                  {{ item }}
                </span>
              </div>

              <button type="button" class="lifestyle-panel__cta">
                {{ currentPanel.cta }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { gsap } from 'gsap'
import { getFeaturedAmenities, getFeaturedResidences } from '../api'
import type { Amenity, Residence } from '../types'

type LifestyleTab = 'amenities' | 'residences' | 'experiences'

const sectionRef = ref<HTMLElement | null>(null)
const tabsRef = ref<HTMLElement | null>(null)
const mediaRef = ref<HTMLElement | null>(null)
const textRef = ref<HTMLElement | null>(null)

const activeTab = ref<LifestyleTab>('amenities')
const amenities = ref<Amenity[]>([])
const residences = ref<Residence[]>([])
const currentImageIndex = ref(0)

let autoplayInterval: number | null = null

const tabs = [
  { id: 'amenities', label: 'Commodités' },
  { id: 'residences', label: 'Résidences' },
  { id: 'experiences', label: 'Expériences' },
] as const

const experienceItems = [
  'Accès réseau',
  'Mobilité',
  'Services premium',
  'Cadre sécurisé',
]

const experienceImages = [
  'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1400&q=80',
  'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80',
  'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1400&q=80',
]

function formatResidenceType(type: string): string {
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

function getResidenceImages(residence: Residence): string[] {
  const images: string[] = []

  if (residence.coverImage) {
    images.push(residence.coverImage)
  }

  for (const image of residence.images) {
    if (image.isActive && image.imagePath && !images.includes(image.imagePath)) {
      images.push(image.imagePath)
    }
  }

  return images
}

const amenityImages = computed(() =>
  amenities.value
    .map((item) => item.imagePath)
    .filter((img): img is string => Boolean(img)),
)

const residenceImages = computed(() =>
  residences.value.flatMap((residence) => getResidenceImages(residence)),
)

const currentImages = computed(() => {
  if (activeTab.value === 'amenities') {
    return amenityImages.value.length
      ? amenityImages.value
      : [
        'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1400&q=80',
      ]
  }

  if (activeTab.value === 'residences') {
    return residenceImages.value.length
      ? residenceImages.value
      : [
        'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80',
      ]
  }

  return experienceImages
})

const currentImage = computed(() => {
  return currentImages.value[currentImageIndex.value] ?? currentImages.value[0]
})

const currentPanel = computed(() => {
  if (activeTab.value === 'amenities') {
    return {
      label: 'Commodités',
      title: 'Des commodités pensées pour enrichir chaque instant',
      description:
        'Au-delà de la résidence, notre réseau donne accès à des espaces conçus pour le bien-être, les loisirs, la détente et la qualité de vie au quotidien.',
      items: amenities.value.slice(0, 4).map((item) => item.name),
      cta: 'Voir les commodités',
    }
  }

  if (activeTab.value === 'residences') {
    return {
      label: 'Résidences',
      title: 'Des résidences conçues pour conjuguer élégance et confort',
      description:
        'Studios, appartements, penthouses, villas ou maisons : chaque résidence est pensée pour offrir un niveau d’exigence élevé, dans un environnement harmonieux et valorisant.',
      items: residences.value.slice(0, 4).map((item) => formatResidenceType(item.type)),
      cta: 'Explorer les résidences',
    }
  }

  return {
    label: 'Expériences',
    title: 'Un art de vivre qui dépasse la notion classique d’habitat',
    description:
      'Habiter notre réseau, c’est profiter d’une expérience plus large : mobilité entre complexes, accès à des services sélectionnés, cadre sécurisé et atmosphère pensée dans les moindres détails.',
    items: experienceItems,
    cta: 'Découvrir l’expérience',
  }
})

function setImage(index: number) {
  currentImageIndex.value = index
  restartAutoplay()
}

function handleTabChange(tab: LifestyleTab) {
  if (tab === activeTab.value) return
  activeTab.value = tab
}

function nextImage() {
  if (currentImages.value.length <= 1) return

  currentImageIndex.value =
    currentImageIndex.value === currentImages.value.length - 1
      ? 0
      : currentImageIndex.value + 1
}

function startAutoplay() {
  stopAutoplay()

  autoplayInterval = window.setInterval(() => {
    nextImage()
  }, 3200)
}

function stopAutoplay() {
  if (autoplayInterval !== null) {
    window.clearInterval(autoplayInterval)
    autoplayInterval = null
  }
}

function restartAutoplay() {
  stopAutoplay()
  startAutoplay()
}

async function loadLifestyleData() {
  try {
    const [amenitiesData, residencesData] = await Promise.all([
      getFeaturedAmenities(),
      getFeaturedResidences(),
    ])

    amenities.value = amenitiesData
    residences.value = residencesData
  } catch (error) {
    console.error('Erreur chargement lifestyle section:', error)
  }
}

function animateSectionIn() {
  if (!sectionRef.value) return

  const tl = gsap.timeline({
    defaults: { ease: 'power3.out' },
  })

  tl.from('.lifestyle-section__eyebrow', {
    y: 18,
    opacity: 0,
    duration: 0.55,
  })
    .from(
      '.lifestyle-section__title',
      {
        y: 24,
        opacity: 0,
        duration: 0.7,
      },
      '-=0.2',
    )
    .from(
      '.lifestyle-section__description',
      {
        y: 18,
        opacity: 0,
        duration: 0.65,
      },
      '-=0.35',
    )
    .from(
      '.lifestyle-tabs__item',
      {
        x: -20,
        opacity: 0,
        stagger: 0.08,
        duration: 0.45,
      },
      '-=0.25',
    )
    .from(
      mediaRef.value,
      {
        y: 28,
        opacity: 0,
        scale: 0.98,
        duration: 0.8,
      },
      '-=0.25',
    )
    .from(
      textRef.value,
      {
        y: 22,
        opacity: 0,
        duration: 0.65,
      },
      '-=0.55',
    )
}

function animatePanelChange() {
  const tl = gsap.timeline({
    defaults: { ease: 'power2.out' },
  })

  if (mediaRef.value) {
    tl.fromTo(
      mediaRef.value,
      { opacity: 0.6, y: 16 },
      { opacity: 1, y: 0, duration: 0.45 },
    )
  }

  if (textRef.value) {
    tl.fromTo(
      textRef.value,
      { opacity: 0.4, y: 16 },
      { opacity: 1, y: 0, duration: 0.45 },
      0.05,
    )
  }
}

watch(activeTab, async () => {
  currentImageIndex.value = 0
  await nextTick()
  animatePanelChange()
  restartAutoplay()
})

onMounted(async () => {
  await loadLifestyleData()
  await nextTick()
  animateSectionIn()
  startAutoplay()
})

onBeforeUnmount(() => {
  stopAutoplay()
})
</script>

<style scoped>
.lifestyle-section {
  position: relative;
  background: #f8f4ee;
  padding: 110px 0 120px;
  overflow: hidden;
}

.lifestyle-section__container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 40px;
  box-sizing: border-box;
}

.lifestyle-section__intro {
  max-width: 760px;
  margin-bottom: 54px;
}

.lifestyle-section__eyebrow {
  display: inline-block;
  margin-bottom: 14px;
  font-family: 'Outfit', sans-serif;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: #b88e4a;
}

.lifestyle-section__title {
  margin: 0 0 18px;
  font-family: 'Playfair Display', serif;
  font-size: clamp(38px, 4.8vw, 70px);
  line-height: 1.05;
  color: #111111;
}

.ls__title {
  font-family: 'Playfair Display', serif;
  font-size: clamp(2.4rem, 4.5vw, 5rem);
  font-weight: 700; 
  line-height: 1.08;
  color: var(--ink); 
  margin: 0 0 1.4rem;
}
 
/* Le <em> du titre : italic doré — différenciant */
.ls__title em {
  font-style: italic;
  color: #C9A96E;
}

.lifestyle-section__description {
  margin: 0;
  max-width: 680px;
  font-family: 'Outfit', sans-serif;
  font-size: 16px;
  line-height: 1.85;
  color: rgba(17, 17, 17, 0.72);
}

.lifestyle-section__layout {
  display: grid;
  grid-template-columns: 140px 1fr;
  gap: 48px;
  align-items: start;
}

.lifestyle-tabs {
  display: flex;
  flex-direction: column;
  gap: 14px;
  position: sticky;
  top: 10px;
  margin-top: 100px;
}

.lifestyle-tabs__item {
  position: relative;
  border: none;
  background: transparent;
  text-align: left;
  padding: 12px 0 12px 18px;
  font-family: 'Outfit', sans-serif;
  font-size: 18px;
  font-weight: 500;
  color: rgba(17, 17, 17, 0.44);
  cursor: pointer;
  transition: color 0.3s ease, transform 0.3s ease;
}

.lifestyle-tabs__item::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: transparent;
  transform: translateY(-50%);
  transition: background 0.3s ease, transform 0.3s ease;
}

.lifestyle-tabs__item--active {
  color: #111111;
  background-color: rgba(201, 169, 110, 0.4);
  border-radius: 999px;
  transform: translateX(4px);
}

/* .lifestyle-tabs__item--active::before {
  background: #c9a96e;
} */

.lifestyle-panel {
  min-height: 560px;
}

.lifestyle-panel__content {
  display: grid;
  grid-template-columns: 1.3fr 0.7fr;
  gap: 34px;
  align-items: center;
}

.lifestyle-panel__media {
  position: relative;
  min-height: 520px;
  border-radius: 34px;
  overflow: hidden;
  background: #ece5da;
  box-shadow: 0 24px 60px rgba(17, 17, 17, 0.08);
}

.lifestyle-panel__image {
  width: 100%;
  height: 100%;
  min-height: 520px;
  object-fit: cover;
  display: block;
}

.lifestyle-panel__image-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top,
      rgba(17, 17, 17, 0.18) 0%,
      rgba(17, 17, 17, 0.02) 40%,
      rgba(17, 17, 17, 0) 100%);
  pointer-events: none;
}

.lifestyle-panel__dots {
  position: absolute;
  bottom: 20px;
  left: 22px;
  display: flex;
  gap: 8px;
  z-index: 2;
}

.lifestyle-panel__dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  border: none;
  background: rgba(255, 255, 255, 0.45);
  cursor: pointer;
  transition: transform 0.25s ease, background 0.25s ease;
}

.lifestyle-panel__dot--active {
  background: #ffffff;
  transform: scale(1.15);
}

.lifestyle-panel__text {
  padding: 10px 0;
}

.lifestyle-panel__label {
  display: inline-block;
  margin-bottom: 14px;
  font-family: 'Outfit', sans-serif;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: #b88e4a;
}

.lifestyle-panel__title {
  margin: 0 0 18px;
  font-family: 'Playfair Display', serif;
  font-size: clamp(22px, 2.4vw, 38px);
  line-height: 1.08;
  color: #111111;
}

.lifestyle-panel__description {
  margin: 0 0 24px;
  font-family: 'Outfit', sans-serif;
  font-size: 15px;
  line-height: 1.9;
  color: rgba(17, 17, 17, 0.72);
}

.lifestyle-panel__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 28px;
}

.lifestyle-panel__chip {
  display: inline-flex;
  align-items: center;
  padding: 10px 16px;
  border-radius: 999px;
  background: #ffffff;
  border: 1px solid rgba(17, 17, 17, 0.08);
  font-family: 'Outfit', sans-serif;
  font-size: 14px;
  color: #111111;
}

.lifestyle-panel__cta {
  border: none;
  background: #C9A96E;
  color: #333333;
  padding: 14px 22px;
  border-radius: 999px;
  font-family: 'fredoka', sans-serif;
  font-weight: bold;
  font-size: 14px;
  cursor: pointer;
  transition: transform 0.3s ease, opacity 0.3s ease;
  box-shadow: 2px 6px 18px rgba(201, 169, 110, 0.8);
}

.lifestyle-panel__cta:hover {
  transform: translateY(-2px);
  opacity: 0.92;
}

.image-fade-enter-active,
.image-fade-leave-active {
  transition: opacity 0.45s ease, transform 0.45s ease;
}

.image-fade-enter-from,
.image-fade-leave-to {
  opacity: 0;
  transform: scale(1.02);
}

@media (max-width: 1024px) {
  .lifestyle-section {
    padding: 90px 0 100px;
  }

  .lifestyle-section__container {
    padding: 0 24px;
  }

  .lifestyle-section__layout {
    grid-template-columns: 1fr;
    gap: 30px;
  }

  .lifestyle-tabs {
    position: static;
    flex-direction: row;
    flex-wrap: wrap;
    gap: 12px;
  }

  .lifestyle-tabs__item {
    padding: 10px 14px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.65);
  }

  .lifestyle-tabs__item::before {
    display: none;
  }

  .lifestyle-tabs__item--active {
    background: #111111;
    color: #ffffff;
    transform: none;
  }

  .lifestyle-panel__content {
    grid-template-columns: 1fr;
  }

  .lifestyle-panel__media,
  .lifestyle-panel__image {
    min-height: 380px;
  }
}

@media (max-width: 768px) {
  .lifestyle-section__container {
    padding: 0 18px;
  }

  .lifestyle-panel__media,
  .lifestyle-panel__image {
    min-height: 300px;
  }

  .lifestyle-panel__title {
    font-size: 32px;
  }
}
</style>