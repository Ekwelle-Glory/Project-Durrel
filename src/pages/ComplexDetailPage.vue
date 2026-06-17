<template>
  <main class="complex-detail">
    <section v-if="isLoading" class="state">
      Chargement du complexe...
    </section>

    <section v-else-if="errorMessage" class="state state--error">
      {{ errorMessage }}
    </section>

    <template v-else-if="complex">
      <!-- HERO -->
      <section class="hero">
        <img :src="heroImage" :alt="complex.name" class="hero__image" />
        <div class="hero__overlay"></div>

        <div class="hero__content">
          <span class="hero__eyebrow">
            {{ complex.city?.name }}
            <template v-if="complex.address"> · {{ complex.address }}</template>
          </span>

          <h1>{{ complex.name }}</h1>

        </div>
      </section>

      <!-- DESCRIPTION -->
      <section class="description-section">
        <div class="section-container section-container--narrow">
          <!-- <span class="section-eyebrow">Présentation</span>

          <h2>Une adresse pensée pour votre quotidien</h2> -->

          <p>
            {{
              complex.description ||
              'Ce complexe propose un cadre résidentiel moderne, confortable et sécurisé, pensé pour accompagner chaque moment de vie.'
            }}
          </p>
        </div>
      </section>

      <!-- RESIDENCES COVERFLOW -->
      <section class="residences-section">
        <div class="section-container">
          <div class="section-heading">
            <span class="section-eyebrow">Résidences</span>
            <h2>Choisissez votre espace de vie</h2>
            <p>
              Découvrez les résidences disponibles dans ce complexe, avec une mise en avant claire de chaque typologie.
            </p>
          </div>

          <div v-if="!displayedResidences.length" class="empty-box">
            Aucune résidence active pour ce complexe.
          </div>

          <div v-else class="coverflow">
            <div class="coverflow__fade coverflow__fade--left"></div>
            <div class="coverflow__fade coverflow__fade--right"></div>

            <button class="coverflow__nav coverflow__nav--left" type="button" @click="goPrevResidence">
              ‹
            </button>

            <div class="coverflow__stage">
              <article v-for="(residence, index) in displayedResidences" :key="residence.id" class="residence-card"
                :class="getResidenceClass(index)" :style="getResidenceStyle(index)"
                @click="activeResidenceIndex = index">
                <img :src="getResidenceImage(residence)" :alt="residence.title" />

                <div class="residence-card__body">
                  <span>{{ formatResidenceType(residence.type) }}</span>
                  <h3>{{ residence.title }}</h3>
                  <p>{{ truncateText(residence.description, 90) }}</p>

                  <div class="residence-card__footer">
                    <strong>{{ formatPrice(residence.price) }}</strong>
                    <RouterLink :to="`/residences/${residence.id}`">
                      Voir détails
                    </RouterLink>
                  </div>
                </div>
              </article>
            </div>

            <button class="coverflow__nav coverflow__nav--right" type="button" @click="goNextResidence">
              ›
            </button>
          </div>
        </div>
      </section>

      <!-- VIDEO -->
      <section class="video-section">
        <div class="video-card">
          <!-- <div class="video-card__text">
            <span class="section-eyebrow">Immersion</span>
            <h2>Découvrez l’ambiance du complexe</h2>
            <p>
              Une courte vidéo pour ressentir l’atmosphère, les espaces et l’expérience proposée.
            </p>
          </div> -->

          <div class="video-card__media">
            <video src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4" controls muted
              playsinline
              poster="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80"></video>
          </div>
        </div>
      </section>

      <!-- AMENITIES -->
      <section class="amenities-section">
        <div class="section-container amenities-layout">
          <div class="amenities-intro">
            <span class="section-eyebrow">Commodités</span>
            <h2>Des services pensés pour simplifier la vie</h2>
            <p>
              Chaque commodité ajoute une couche de confort, de sécurité ou de bien-être à l’expérience résidentielle.
            </p>
          </div>

          <div class="amenities-list">
            <article v-for="item in displayedAmenities" :key="item.amenity.id" class="amenity-card">
              <img v-if="item.amenity.imagePath" :src="item.amenity.imagePath" :alt="item.amenity.name" />

              <div v-else class="amenity-card__placeholder">
                {{ item.amenity.name.charAt(0) }}
              </div>

              <div>
                <span>{{ item.amenity.category }}</span>
                <h3>{{ item.amenity.name }}</h3>
                <p>
                  {{
                    item.amenity.description ||
                    'Une commodité pensée pour enrichir votre expérience au quotidien.'
                  }}
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <!-- FAQ / CTA -->
      <section class="faq-section">
        <div class="section-container faq-layout">
          <div>
            <span class="section-eyebrow">Questions utiles</span>
            <h2>Avant de faire votre choix</h2>
          </div>

          <div class="faq-list">
            <details open>
              <summary>Comment visiter ce complexe ?</summary>
              <p>
                Vous pouvez faire une demande depuis la page contact afin de planifier une visite ou recevoir plus
                d’informations.
              </p>
            </details>

            <details>
              <summary>Les résidences sont-elles toutes disponibles ?</summary>
              <p>
                La disponibilité dépend de chaque résidence. Les informations peuvent être confirmées après votre
                demande.
              </p>
            </details>

            <details>
              <summary>Les commodités sont-elles incluses ?</summary>
              <p>
                Les commodités affichées sont liées au complexe. Certaines peuvent dépendre du type de résidence ou des
                conditions d’accès.
              </p>
            </details>
          </div>
        </div>
      </section>
    </template>
  </main>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { getComplexDetailById } from '../features/complex-details/api'
import type {
  ComplexDetail,
  Residence,
} from '../features/complex-details/types'

const route = useRoute()

const complex = ref<ComplexDetail | null>(null)
const isLoading = ref(false)
const errorMessage = ref<string | null>(null)
const activeResidenceIndex = ref(0)

const fallbackImage =
  'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1600&q=80'

const heroImage = computed(() => {
  if (!complex.value) return fallbackImage

  if (complex.value.coverImage) return complex.value.coverImage

  const mainImage = complex.value.images?.find((image) => image.isMain && image.isActive)
  if (mainImage) return mainImage.imagePath

  const firstImage = complex.value.images?.find((image) => image.isActive)
  return firstImage?.imagePath || fallbackImage
})

const displayedResidences = computed(() => {
  if (!complex.value) return []

  return [...complex.value.residences]
    .filter((residence) => residence.isActive)
    .sort((a, b) => a.sortOrder - b.sortOrder)
})

const displayedAmenities = computed(() => {
  if (!complex.value) return []

  return [...complex.value.amenities]
    .filter((item) => item.amenity?.isActive)
    .sort((a, b) => a.amenity.sortOrder - b.amenity.sortOrder)
})

function getResidenceImage(residence: Residence): string {
  if (residence.coverImage) return residence.coverImage

  const mainImage = residence.images?.find((image) => image.isMain && image.isActive)
  if (mainImage?.imagePath) return mainImage.imagePath

  const firstImage = residence.images?.find((image) => image.isActive)
  if (firstImage?.imagePath) return firstImage.imagePath

  return fallbackImage
}

function formatResidenceType(type?: string): string {
  const map: Record<string, string> = {
    STUDIO: 'Studio',
    APARTMENT: 'Appartement',
    PENTHOUSE: 'Penthouse',
    VILLA: 'Villa',
    HOUSE: 'Maison',
    DUPLEX: 'Duplex',
  }

  return type ? map[type] ?? type : 'Résidence'
}

function formatPrice(price?: string | number | null): string {
  if (!price) return 'Prix sur demande'
  return `${price} GPB`
}

function truncateText(text?: string | null, max = 100): string {
  if (!text) return 'Description à venir.'
  return text.length <= max ? text : text.slice(0, max).trimEnd() + '…'
}

function getResidenceClass(index: number) {
  const diff = index - activeResidenceIndex.value

  return {
    'residence-card--active': diff === 0,
    'residence-card--prev': diff === -1,
    'residence-card--next': diff === 1,
    'residence-card--hidden': Math.abs(diff) > 1,
  }
}

function getResidenceStyle(index: number) {
  const diff = index - activeResidenceIndex.value
  const x = diff * 410
  const scale = diff === 0 ? 1 : 0.82
  const rotate = diff < 0 ? -8 : diff > 0 ? 8 : 0
  const opacity = Math.abs(diff) > 1 ? 0 : diff === 0 ? 1 : 0.42

  return {
    transform: `translateX(${x}px) scale(${scale}) rotateY(${rotate}deg)`,
    opacity,
    zIndex: String(10 - Math.abs(diff)),
  }
}

function goPrevResidence() {
  const total = displayedResidences.value.length
  if (!total) return
  activeResidenceIndex.value =
    (activeResidenceIndex.value - 1 + total) % total
}

function goNextResidence() {
  const total = displayedResidences.value.length
  if (!total) return
  activeResidenceIndex.value =
    (activeResidenceIndex.value + 1) % total
}

async function loadComplex() {
  try {
    isLoading.value = true
    errorMessage.value = null

    const id = Number(route.params.id)
    complex.value = await getComplexDetailById(id)

    console.log('DETAIL COMPLEX:', complex.value)
    console.log('RESIDENCES:', complex.value?.residences)
    console.log('FIRST RESIDENCE IMAGES:', complex.value?.residences?.[0]?.images)
    activeResidenceIndex.value = 0
  } catch (error) {
    console.error(error)
    errorMessage.value = 'Impossible de charger le détail du complexe.'
  } finally {
    isLoading.value = false
  }
}

watch(() => route.params.id, loadComplex)

onMounted(() => {
  loadComplex()
})
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Outfit:wght@300;400;500;600;700&display=swap');

.complex-detail {
  --cream: #f8f4ee;
  --ink: #111111;
  --muted: rgba(17, 17, 17, 0.64);
  --gold: #c8a96e;
  --soft-card: rgba(255, 255, 255, 0.68);

  min-height: 100vh;
  background: var(--cream);
  color: var(--ink);
}

.state {
  min-height: 70vh;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Outfit', sans-serif;
  color: var(--muted);
}

.state--error {
  color: #9d2b2b;
}

.section-container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 40px;
  box-sizing: border-box;
}

.section-container--narrow {
  max-width: 920px;
}

.section-eyebrow {
  display: inline-block;
  margin-bottom: 14px;
  font-family: 'Outfit', sans-serif;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: var(--gold);
}

.section-heading {
  max-width: 760px;
  margin: 0 auto 46px;
  text-align: center;
}

.section-heading h2,
.description-section h2,
.video-card h2,
.amenities-intro h2,
.faq-layout h2 {
  margin: 0 0 16px;
  font-family: 'Playfair Display', serif;
  font-size: clamp(30px, 3vw, 48px);
  line-height: 1.08;
}

.section-heading p,
.description-section p,
.video-card p,
.amenities-intro p,
.faq-list p {
  margin: 0;
  font-family: 'Outfit', sans-serif;
  font-size: 13px;
  line-height: 1.85;
  color: var(--muted);
}

.description-section p {
  font-size: 16px;
  color: #333333;
}

/* HERO */
.hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: flex-end;
  overflow: hidden;
  background: #111;
}

.hero__image {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.hero__overlay {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(to bottom, rgba(0, 0, 0, 0.54), rgba(0, 0, 0, 0.06) 36%),
    linear-gradient(to top, rgba(0, 0, 0, 0.82), rgba(0, 0, 0, 0.08) 70%),
    linear-gradient(to right, rgba(0, 0, 0, 0.42), transparent 54%);
}

.hero__content {
  position: relative;
  z-index: 2;
  max-width: 920px;
  padding: 0 56px 80px;
  color: #fff;
}

.hero__eyebrow {
  display: inline-block;
  margin-bottom: 18px;
  font-family: 'Outfit', sans-serif;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.24em;
  /* text-transform: uppercase; */
  color: #e7c98b;
}

.hero h1 {
  margin: 0;
  font-family: 'fredoka', serif;
  font-size: clamp(38px, 5vw, 76px);
  line-height: 0.98;
  color: #fff;
  text-shadow: 0 8px 28px rgba(0, 0, 0, 0.48);
  text-transform: capitalize;
}


/* DESCRIPTION */
.description-section {
  background: var(--cream);
  padding: 110px 0 95px;
  text-align: center;
}

.description-section p {
  white-space: pre-line;
}

/* RESIDENCES */
.residences-section {
  background: var(--cream);
  padding: 70px 0 110px;
  overflow: hidden;
}

.empty-box {
  padding: 34px;
  border-radius: 28px;
  background: var(--soft-card);
  text-align: center;
  font-family: 'Outfit', sans-serif;
  color: var(--muted);
}

.coverflow {
  position: relative;
  height: 560px;
  display: flex;
  align-items: center;
  justify-content: center;
  perspective: 1400px;
}

.coverflow__stage {
  position: relative;
  width: 520px;
  height: 520px;
  transform-style: preserve-3d;
}

.coverflow__fade {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 260px;
  z-index: 12;
  pointer-events: none;
}

.coverflow__fade--left {
  left: 0;
  background: linear-gradient(to right, var(--cream), rgba(248, 244, 238, 0));
}

.coverflow__fade--right {
  right: 0;
  background: linear-gradient(to left, var(--cream), rgba(248, 244, 238, 0));
}

.coverflow__nav {
  position: absolute;
  z-index: 20;
  width: 52px;
  height: 52px;
  border: 1px solid rgba(17, 17, 17, 0.08);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.78);
  color: #111;
  font-size: 42px;
  line-height: 1;
  cursor: pointer;
}

.coverflow__nav--left {
  left: 8%;
}

.coverflow__nav--right {
  right: 8%;
}

.residence-card {
  position: absolute;
  inset: 0;
  width: 420px;
  height: 520px;
  border-radius: 32px;
  overflow: hidden;
  background: #fff;
  border: 1px solid rgba(17, 17, 17, 0.055);
  box-shadow: 0 24px 58px rgba(17, 17, 17, 0.1);
  transition:
    transform 0.65s cubic-bezier(0.16, 1, 0.3, 1),
    opacity 0.5s ease;
  cursor: pointer;
}

.residence-card--hidden {
  pointer-events: none;
}

.residence-card img {
  width: 100%;
  height: 300px;
  object-fit: cover;
  display: block;
}

.residence-card__body {
  padding: 24px;
}

.residence-card__body span {
  display: inline-block;
  margin-bottom: 10px;
  font-family: 'Outfit', sans-serif;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--gold);
}

.residence-card__body h3 {
  margin: 0 0 10px;
  font-family: 'Playfair Display', serif;
  font-size: 28px;
}

.residence-card__body p {
  margin: 0;
  font-family: 'Outfit', sans-serif;
  font-size: 14px;
  line-height: 1.7;
  color: var(--muted);
}

.residence-card__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 18px;
}

.residence-card__footer strong {
  font-family: 'Outfit', sans-serif;
  font-size: 13px;
}

.residence-card__footer a {
  color: var(--gold);
  font-family: 'Outfit', sans-serif;
  font-size: 13px;
  font-weight: 700;
  text-decoration: none;
}

/* VIDEO */
.video-section {
  background: var(--cream);
  padding: 30px 40px 110px;
}

.video-card {
  max-width: 1180px;
  margin: 0 auto;
  padding: 34px;
  border-radius: 42px;
  background: #ebe1d4;
}

.video-card__media {
  overflow: hidden;
  border-radius: 32px;
  background: #111;
  aspect-ratio: 16/9;
}

.video-card__media--full {
  width: 100%;
}

.video-card__media video {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

/* AMENITIES */
.amenities-section {
  background: var(--cream);
  padding: 100px 0 110px;
}

.amenities-layout {
  display: grid;
  grid-template-columns: 0.7fr 1.3fr;
  gap: 40px;
  align-items: start;
}

.amenities-intro {
  position: sticky;
  top: 100px;
}

.amenities-list {
  display: grid;
  gap: 18px;
}

.amenity-card {
  display: grid;
  grid-template-columns: 400px 1fr;
  gap: 22px;
  align-items: center;
  min-height: 150px;
  max-height: 200px;
  padding: 14px;
  border-radius: 28px;
  background: rgba(255, 255, 255, 0.62);
  border: 1px solid rgba(17, 17, 17, 0.045);
  overflow: hidden;
}

.amenity-card img,
.amenity-card__placeholder {
  width: 400px;
  height: 200px;
  border-radius: 22px;
  object-fit: cover;
  flex-shrink: 0;
}

.amenity-card div {
  min-width: 0;
}

.amenity-card span {
  display: inline-block;
  margin-bottom: 6px;
  font-family: 'Outfit', sans-serif;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--gold);
}

.amenity-card h3 {
  margin: 0 0 8px;
  font-family: 'Playfair Display', serif;
  font-size: 24px;
}

.amenity-card p {
  margin: 0;
  font-family: 'Outfit', sans-serif;
  font-size: 14px;
  line-height: 1.55;
  color: var(--muted);

  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* FAQ */
.faq-section {
  background: var(--cream);
  padding: 30px 0 120px;
}

.faq-layout {
  display: grid;
  grid-template-columns: 0.75fr 1.25fr;
  gap: 56px;
}

.faq-list {
  display: grid;
  gap: 14px;
}

.faq-list details {
  padding: 20px 22px;
  border-radius: 22px;
  background: rgba(255, 255, 255, 0.58);
  border: 1px solid rgba(17, 17, 17, 0.045);
}

.faq-list summary {
  cursor: pointer;
  font-family: 'Outfit', sans-serif;
  font-weight: 700;
}

.faq-list p {
  margin-top: 12px;
}

/* RESPONSIVE */
@media (max-width: 980px) {

  .video-card,
  .amenities-layout,
  .faq-layout {
    grid-template-columns: 1fr;
  }

  .amenities-intro {
    position: static;
  }

  .coverflow {
    height: 500px;
  }

  .residence-card,
  .coverflow__stage {
    width: 340px;
    height: 470px;
  }

  .residence-card img {
    height: 250px;
  }
}

@media (max-width: 680px) {
  .section-container {
    padding: 0 20px;
  }

  .hero__content {
    padding: 0 24px 60px;
  }

  .hero h1 {
    font-size: clamp(42px, 13vw, 68px);
  }

  .description-section,
  .residences-section,
  .amenities-section {
    padding-top: 76px;
    padding-bottom: 76px;
  }

  .video-section {
    padding: 20px 18px 76px;
  }

  .video-card {
    padding: 18px;
    border-radius: 28px;
  }

  .coverflow__nav {
    display: none;
  }

  .amenity-card {
    grid-template-columns: 1fr;
    max-height: none;
  }

  .amenity-card img,
  .amenity-card__placeholder {
    width: 100%;
    height: 190px;
  }
}
</style>