<template>
  <div class="cdp">

    <!-- ══════ CHARGEMENT ══════ -->
    <div v-if="isLoading" class="cdp__state">
      <span class="cdp__loader" />
    </div>
    <div v-else-if="errorMessage" class="cdp__state cdp__state--error">{{ errorMessage }}</div>

    <template v-else-if="complex">

      <!-- ══════════════════════════════════════════════════════════════════
           §1  HERO — plein écran, titre massive, ligne or verticale
      ══════════════════════════════════════════════════════════════════ -->
      <section class="hero" ref="heroRef">
        <div class="hero__media">
          <img :src="heroImage" :alt="complex.name" class="hero__img" />
          <div class="hero__overlay" />
        </div>

        <!-- Ligne décorative verticale dorée à gauche du titre -->
        <div class="hero__vline" ref="heroVlineRef" />

        <div class="hero__body">
          <span class="hero__eyebrow" ref="heroEyebrowRef">
            <svg width="8" height="11" viewBox="0 0 8 11" fill="none" aria-hidden="true">
              <path d="M4 0C1.79 0 0 1.79 0 4c0 3 4 7 4 7s4-4 4-7c0-2.21-1.79-4-4-4z" fill="currentColor" />
              <circle cx="4" cy="4" r="1.4" fill="rgba(255,255,255,0.45)" />
            </svg>
            {{ complex.city?.name }}<template v-if="complex.address"> · {{ complex.address }}</template>
          </span>

          <h1 class="hero__title" ref="heroTitleRef">{{ complex.name }}</h1>

          <p class="hero__tagline" ref="heroTaglineRef">
            Un cadre résidentiel pensé pour conjuguer destination, confort et excellence de vie.
          </p>

          <!-- CTA hero -->
          <!-- <a href="#residences" class="hero__cta" ref="heroCtaRef">
            <span>Explorer</span>
            <svg width="18" height="8" viewBox="0 0 18 8" fill="none">
              <line x1="0" y1="4" x2="14" y2="4" stroke="currentColor" stroke-width="1.2"/>
              <polyline points="11,1 15,4 11,7" fill="none" stroke="currentColor" stroke-width="1.2"/>
            </svg>
          </a> -->
        </div>

        <!-- Scroll hint animé -->
        <div class="hero__scroll-hint" ref="scrollHintRef">
          <div class="hero__scroll-line" />
          <span class="hero__scroll-label">Découvrir</span>
        </div>
      </section>

      <!-- ══════════════════════════════════════════════════════════════════
           §2  STATS — chiffres clés flottant sur le hero (z-index élevé)
           Compteurs animés au moment où les cartes entrent dans le viewport.
      ══════════════════════════════════════════════════════════════════ -->
      <section class="stats" ref="statsRef">
        <article v-for="(stat, i) in statsData" :key="stat.label" class="stat-card"
          :ref="el => { if (el) statCardRefs[i] = el as HTMLElement }">
          <span class="stat-card__value" :ref="el => { if (el) statNumRefs[i] = el as HTMLElement }">
            0
          </span>
          <span class="stat-card__label">{{ stat.label }}</span>
          <!-- Barre dorée décorative en bas de la card -->
          <div class="stat-card__bar" />
        </article>
      </section>

      <!-- ══════════════════════════════════════════════════════════════════
           §3  GALERIE — layout asymétrique inspiré du wireframe
           ┌─────────────────────┬──────────────────┐
           │                     │ picture  picture  │
           │  Image principale   ├──────────────────┤
           │  (tombe du haut)    │ picture principale│
           │                     ├──────────────────┤
           │                     │ picture  picture  │
           └─────────────────────┴──────────────────┘
           Animations ScrollTrigger :
           - image principale : y:-140 → 0, opacity 0→1
           - colonne droite cartes : stagger depuis les bords (x: ±80 → 0)
      ══════════════════════════════════════════════════════════════════ -->
      <section class="gallery" ref="gallerySectionRef">
        <div class="gallery__header" ref="galleryHeaderRef">
          <span class="eyebrow">Galerie</span>
          <h2 class="section-title">Immersion visuelle</h2>
        </div>

        <div class="gallery__layout">

          <!-- Image principale — côté gauche — TOMBE DU HAUT au scroll -->
          <div class="gallery__main" ref="galleryMainRef">
            <img :src="heroImage" :alt="complex.name" />
            <div class="gallery__main-badge">
              <span>{{ complex.name }}</span>
            </div>
          </div>

          <!--
            Colonne droite — 4 images.
            Chaque image arrive depuis le bord opposé en alternance :
            card 0 → depuis la gauche (x: -80)
            card 1 → depuis la droite (x: +80)
            card 2 → depuis la gauche
            card 3 → depuis la droite
            Le stagger GSAP gère le décalage temporel entre elles.
          -->
          <div class="gallery__aside">
            <div v-for="(img, i) in galleryImages.slice(0, 4)" :key="i" class="gallery__aside-card"
              :class="i === 1 ? 'gallery__aside-card--large' : ''"
              :ref="el => { if (el) galleryCardRefs[i] = el as HTMLElement }">
              <img :src="img" :alt="`${complex.name} — visuel ${i + 1}`" />
            </div>
          </div>
        </div>

        <div class="gallery__footer" ref="galleryFooterRef">
          <button class="ghost-btn" type="button">
            <span>Voir toute la galerie</span>
            <svg width="16" height="8" viewBox="0 0 16 8" fill="none">
              <line x1="0" y1="4" x2="12" y2="4" stroke="currentColor" stroke-width="1.2" />
              <polyline points="9,1 13,4 9,7" fill="none" stroke="currentColor" stroke-width="1.2" />
            </svg>
          </button>
        </div>
      </section>

      <!-- ══════════════════════════════════════════════════════════════════
           §4  RÉSIDENCES — wireframe : info card gauche + carousel droite
           Layout :
           ┌──────────────────────┬───────────────────────────────┐
           │  Particularités      │  Carousel résidences          │
           │  (infos utiles)      │  ← image ←  image ← image →  │
           │                      │     [Voir Plus]               │
           └──────────────────────┴───────────────────────────────┘
      ══════════════════════════════════════════════════════════════════ -->
      <section class="residences" id="residences" ref="residencesRef">

        <!-- Colonne gauche : carte infos -->
        <div class="residences__info" ref="residencesInfoRef">
          <span class="eyebrow">Particularités</span>
          <h2 class="section-title">Des résidences conçues pour chaque mode de vie</h2>

          <ul class="info-list">
            <li class="info-list__item">
              <span class="info-list__key">Ville</span>
              <span class="info-list__val">{{ complex.city?.name }}</span>
            </li>
            <li v-if="complex.address" class="info-list__item">
              <span class="info-list__key">Adresse</span>
              <span class="info-list__val">{{ complex.address }}</span>
            </li>
            <li class="info-list__item">
              <span class="info-list__key">Résidences</span>
              <span class="info-list__val info-list__val--gold">{{ complex.residences.length }}</span>
            </li>
            <li class="info-list__item">
              <span class="info-list__key">Commodités</span>
              <span class="info-list__val info-list__val--gold">{{ complex.amenities.length }}</span>
            </li>
          </ul>

          <p class="info-note">
            Vous pouvez nous contacter pour passer en revue nos résidences en détail et trouver celle qui correspond à
            votre
            style de vie.
          </p>

          <a href="#contact" class="gold-btn">
            <span>Nous contacter</span>
          </a>
        </div>

        <!-- Colonne droite : carousel horizontal résidences -->
        <div class="residences__carousel-wrap">
          <span class="eyebrow">Nos résidences</span>

          <!-- Boutons nav carousel -->
          <div class="carousel-nav" ref="residenceNavRef">
            <button class="carousel-nav__btn" @click="residencePrev" aria-label="Précédent">
              <svg width="10" height="18" viewBox="0 0 10 18" fill="none">
                <polyline points="8,2 2,9 8,16" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"
                  stroke-linejoin="round" />
              </svg>
            </button>
            <button class="carousel-nav__btn" @click="residenceNext" aria-label="Suivant">
              <svg width="10" height="18" viewBox="0 0 10 18" fill="none">
                <polyline points="2,2 8,9 2,16" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"
                  stroke-linejoin="round" />
              </svg>
            </button>
          </div>

          <!-- Track carousel -->
          <div class="res-carousel" ref="residenceTrackRef">
            <div class="res-carousel__track" :style="{ transform: `translateX(-${residenceIdx * 100}%)` }">
              <article v-for="residence in displayedResidences" :key="residence.id" class="res-card">
                <div class="res-card__media">
                  <img :src="getResidenceImage(residence)" :alt="residence.title" />
                </div>
                <div class="res-card__body">
                  <h3 class="res-card__title">{{ residence.title }}</h3>
                  <p class="res-card__desc">{{ truncateText(residence.description, 100) }}</p>
                  <span class="res-card__cta">Voir la résidence →</span>
                </div>
              </article>
            </div>
          </div>

          <!-- Indicateurs -->
          <div class="res-dots">
            <button v-for="(_, i) in displayedResidences" :key="i" class="res-dot"
              :class="{ 'res-dot--active': i === residenceIdx }" @click="residenceIdx = i" />
          </div>
        </div>

      </section>

      <!-- ══════════════════════════════════════════════════════════════════
           §5  TYPEWRITER BRIDGE
           Texte qui s'écrit lettre par lettre au scroll
           pour introduire la section commodités.
           Fond tabac (comme l'editorial block) pour créer un contraste fort.
      ══════════════════════════════════════════════════════════════════ -->
      <section class="typewriter-bridge" ref="typewriterRef">
        <div class="typewriter-bridge__inner">
          <span class="eyebrow eyebrow--light">Ce qui vous attend</span>
          <p class="typewriter-bridge__text">
            <span v-for="(char, i) in typewriterChars" :key="i" class="tw-char"
              :ref="el => { if (el) twCharRefs[i] = el as HTMLElement }">{{ char === ' ' ? '\u00A0' : char }}</span>
          </p>
          <!-- Ligne or décorative qui "grandit" au scroll -->
          <div class="typewriter-bridge__line" ref="twLineRef" />
        </div>
      </section>

      <!-- ══════════════════════════════════════════════════════════════════
           §6  COMMODITÉS — wireframe : image carousel gauche + menu droite
           ┌───────────────────────┬─────────────────────────────┐
           │  Image carousel       │  Menu catégories dynamique  │
           │  (Spa / Bar / Pool…)  │  Spa                        │
           │                       │  Bar                        │
           │                       │  Aquapark      [description]│
           └───────────────────────┴─────────────────────────────┘
      ══════════════════════════════════════════════════════════════════ -->
      <section class="amenities" ref="amenitiesRef">

        <!-- Colonne gauche : image qui change avec transition -->
        <div class="amenities__visual" ref="amenitiesVisualRef">
          <Transition name="amenity-img" mode="out-in">
            <img :key="activeAmenityId" :src="activeAmenityImage" :alt="activeAmenity?.amenity.name"
              class="amenities__img" />
          </Transition>
          <!-- Badge nom de l'amenité active sur l'image -->
          <div class="amenities__img-badge">
            <Transition name="badge-text" mode="out-in">
              <span :key="activeAmenityId">{{ activeAmenity?.amenity.name }}</span>
            </Transition>
          </div>
        </div>

        <!-- Colonne droite : menu + description -->
        <div class="amenities__content" ref="amenitiesContentRef">
          <span class="eyebrow">Nos commodités</span>
          <h2 class="section-title">
            Un écosystème complet pensé pour votre bien-être
          </h2>

          <!--
            Menu catégories dynamique.
            Chaque item devient actif au clic → change l'image gauche + la description.
            Les items s'animent depuis la droite (x: 30 → 0) en stagger.
          -->
          <div class="amenity-menu" ref="amenityMenuRef">
            <button v-for="item in normalizedAmenities" :key="item.amenity.id" class="amenity-menu__btn"
              :class="{ 'amenity-menu__btn--active': item.amenity.id === activeAmenityId }"
              @click="setActiveAmenity(item.amenity.id)">
              <span class="amenity-menu__dot" />
              <span class="amenity-menu__name">{{ item.amenity.name }}</span>
              <!-- Flèche qui apparaît sur l'actif -->
              <svg v-if="item.amenity.id === activeAmenityId" class="amenity-menu__arrow" width="14" height="6"
                viewBox="0 0 14 6" fill="none">
                <line x1="0" y1="3" x2="10" y2="3" stroke="currentColor" stroke-width="1.2" />
                <polyline points="7.5,0.5 10.5,3 7.5,5.5" fill="none" stroke="currentColor" stroke-width="1.2" />
              </svg>
            </button>
          </div>

          <!-- Panneau description — transition slide -->
          <Transition name="panel-slide" mode="out-in">
            <div :key="activeAmenityId" class="amenity-panel">
              <h3 class="amenity-panel__title">{{ activeAmenity?.amenity.name }}</h3>
              <p class="amenity-panel__desc">
                {{
                  activeAmenity?.amenity.description ||
                  'Une commodité pensée pour prolonger le confort et la qualité de vie au sein du complexe.'
                }}
              </p>
            </div>
          </Transition>
        </div>

      </section>

    </template>
  </div>
</template>


<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { getComplexDetailById } from '../features/complex-details/api'
import type { ComplexAmenityItem, ComplexDetail, Residence } from '../features/complex-details/types'

// ─── GSAP Plugin ───────────────────────────────────────────────────────────────
gsap.registerPlugin(ScrollTrigger)

// ─── Route ────────────────────────────────────────────────────────────────────
const route = useRoute()

// ─── État principal ────────────────────────────────────────────────────────────
const complex = ref<ComplexDetail | null>(null)
const isLoading = ref(true)
const errorMessage = ref<string | null>(null)

// ─── Commodités ───────────────────────────────────────────────────────────────
const activeAmenityId = ref<number | null>(null)

// ─── Carousel résidences ──────────────────────────────────────────────────────
const residenceIdx = ref(0)

// ─── Refs DOM ─────────────────────────────────────────────────────────────────
const heroRef = ref<HTMLElement | null>(null)
const heroVlineRef = ref<HTMLElement | null>(null)
const heroEyebrowRef = ref<HTMLElement | null>(null)
const heroTitleRef = ref<HTMLElement | null>(null)
const heroTaglineRef = ref<HTMLElement | null>(null)
const heroCtaRef = ref<HTMLElement | null>(null)
const scrollHintRef = ref<HTMLElement | null>(null)

const statsRef = ref<HTMLElement | null>(null)
const statCardRefs = ref<HTMLElement[]>([])
const statNumRefs = ref<HTMLElement[]>([])

const gallerySectionRef = ref<HTMLElement | null>(null)
const galleryHeaderRef = ref<HTMLElement | null>(null)
const galleryMainRef = ref<HTMLElement | null>(null)
const galleryCardRefs = ref<HTMLElement[]>([])
const galleryFooterRef = ref<HTMLElement | null>(null)

const residencesRef = ref<HTMLElement | null>(null)
const residencesInfoRef = ref<HTMLElement | null>(null)
const residenceNavRef = ref<HTMLElement | null>(null)
const residenceTrackRef = ref<HTMLElement | null>(null)

const typewriterRef = ref<HTMLElement | null>(null)
const twCharRefs = ref<HTMLElement[]>([])
const twLineRef = ref<HTMLElement | null>(null)

const amenitiesRef = ref<HTMLElement | null>(null)
const amenitiesVisualRef = ref<HTMLElement | null>(null)
const amenitiesContentRef = ref<HTMLElement | null>(null)
const amenityMenuRef = ref<HTMLElement | null>(null)

// ─── Typewriter text ──────────────────────────────────────────────────────────
const TYPEWRITER_TEXT = 'Des espaces conçus pour chaque instant de votre quotidien.'
const typewriterChars = computed(() => TYPEWRITER_TEXT.split(''))

// ─── Données ──────────────────────────────────────────────────────────────────
const fallbackImage = 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=80'

const normalizedAmenities = computed<ComplexAmenityItem[]>(() => {
  if (!complex.value) return []
  return complex.value.amenities
    .filter(item => item.amenity?.isActive)
    .sort((a, b) => a.amenity.sortOrder - b.amenity.sortOrder)
})

const activeAmenity = computed(() =>
  normalizedAmenities.value.find(i => i.amenity.id === activeAmenityId.value)
  ?? normalizedAmenities.value[0]
)

const activeAmenityImage = computed(() =>
  activeAmenity.value?.amenity.imagePath ?? galleryImages.value[0] ?? heroImage.value
)

const heroImage = computed(() => {
  if (!complex.value) return fallbackImage
  if (complex.value.coverImage) return complex.value.coverImage
  const main = complex.value.images.find(i => i.isMain && i.isActive)
  if (main) return main.imagePath
  const first = complex.value.images.find(i => i.isActive)
  return first?.imagePath ?? fallbackImage
})

const galleryImages = computed(() => {
  if (!complex.value) return [fallbackImage]
  const set = new Set<string>()
  if (complex.value.coverImage) set.add(complex.value.coverImage)
  complex.value.images
    .filter(i => i.isActive)
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .forEach(i => set.add(i.imagePath))
  if (!set.size) set.add(fallbackImage)
  return [...set]
})

const displayedResidences = computed(() => {
  if (!complex.value) return []
  return [...complex.value.residences]
    .filter(r => r.isActive)
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .slice(0, 6)
})

/** Stats pour les 3 cartes */
const statsData = computed(() => [
  { label: 'Résidences', target: complex.value?.residences.length ?? 0 },
  { label: 'Commodités', target: complex.value?.amenities.length ?? 0 },
  { label: 'Visuels', target: galleryImages.value.length ?? 0 },
])

// ─── Helpers ──────────────────────────────────────────────────────────────────
function setActiveAmenity(id: number) { activeAmenityId.value = id }

function getResidenceImage(r: Residence): string {
  return r.coverImage ?? fallbackImage
}

function truncateText(text: string | null, max: number): string {
  if (!text) return 'Description à venir.'
  return text.length <= max ? text : text.slice(0, max).trimEnd() + '…'
}

// ─── Carousel résidences ──────────────────────────────────────────────────────
function residenceNext() {
  const n = displayedResidences.value.length
  if (n) residenceIdx.value = (residenceIdx.value + 1) % n
}
function residencePrev() {
  const n = displayedResidences.value.length
  if (n) residenceIdx.value = (residenceIdx.value - 1 + n) % n
}

// ─── Animations GSAP ScrollTrigger ────────────────────────────────────────────
const triggers: ScrollTrigger[] = []

function animatePage() {

  /* ── §1 HERO — animation d'entrée (pas de ScrollTrigger, direct) ── */
  const heroTl = gsap.timeline()
  heroTl
    .from(heroVlineRef.value, {
      scaleY: 0, transformOrigin: 'top center',
      duration: 1.0, ease: 'power3.out'
    })
    .from(heroEyebrowRef.value, {
      opacity: 0, y: 14, duration: 0.6, ease: 'power3.out'
    }, '-=0.4')
    .from(heroTitleRef.value, {
      opacity: 0, y: 36, duration: 0.9, ease: 'power3.out'
    }, '-=0.35')
    .from(heroTaglineRef.value, {
      opacity: 0, y: 20, duration: 0.7, ease: 'power3.out'
    }, '-=0.45')
    .from(heroCtaRef.value, {
      opacity: 0, y: 16, duration: 0.6, ease: 'power3.out'
    }, '-=0.4')
    .from(scrollHintRef.value, {
      opacity: 0, y: 10, duration: 0.5, ease: 'power2.out'
    }, '-=0.3')

  /* ── §2 STATS — compteurs animés au ScrollTrigger ── */
  if (statCardRefs.value.length) {
    const st = ScrollTrigger.create({
      trigger: statsRef.value,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        // Cards entrent depuis le bas en stagger
        gsap.from(statCardRefs.value, {
          opacity: 0, y: 40, stagger: 0.14,
          duration: 0.75, ease: 'power3.out'
        })
        // Compteurs numériques animés
        statsData.value.forEach((stat, i) => {
          const el = statNumRefs.value[i]
          if (!el) return
          gsap.to({ val: 0 }, {
            val: stat.target,
            duration: 1.8,
            delay: i * 0.14 + 0.3,
            ease: 'power2.out',
            onUpdate() { el.textContent = String(Math.round((this as any).targets()[0].val)) }
          })
        })
      }
    })
    triggers.push(st)
  }

  /* ── §3 GALERIE ── */
  if (gallerySectionRef.value) {

    // Header de section
    const stHeader = ScrollTrigger.create({
      trigger: galleryHeaderRef.value,
      start: 'top 88%', once: true,
      onEnter: () => {
        gsap.from(galleryHeaderRef.value!.children, {
          opacity: 0, y: 24, stagger: 0.12, duration: 0.7, ease: 'power3.out'
        })
      }
    })
    triggers.push(stHeader)

    /*
      IMAGE PRINCIPALE — tombe du haut.
      y: -140 → 0 + opacity 0→1 + léger blur qui se dissout.
    */
    const stMain = ScrollTrigger.create({
      trigger: galleryMainRef.value,
      start: 'top 80%', once: true,
      onEnter: () => {
        gsap.from(galleryMainRef.value, {
          opacity: 0,
          y: -140,
          duration: 1.1,
          ease: 'power4.out'
        })
      }
    })
    triggers.push(stMain)

    /*
      CARTES LATÉRALES — alternent gauche/droite.
      card 0 : x: -80 → 0
      card 1 : x: +80 → 0
      card 2 : x: -80 → 0
      card 3 : x: +80 → 0
    */
    const stCards = ScrollTrigger.create({
      trigger: galleryMainRef.value,
      start: 'top 75%', once: true,
      onEnter: () => {
        galleryCardRefs.value.forEach((card, i) => {
          if (!card) return
          gsap.from(card, {
            opacity: 0,
            x: i % 2 === 0 ? -80 : 80,
            y: 20,
            duration: 0.85,
            delay: i * 0.12 + 0.15,
            ease: 'power3.out'
          })
        })
      }
    })
    triggers.push(stCards)

    // Footer galerie
    const stFooter = ScrollTrigger.create({
      trigger: galleryFooterRef.value,
      start: 'top 90%', once: true,
      onEnter: () => {
        gsap.from(galleryFooterRef.value, {
          opacity: 0, y: 18, duration: 0.6, ease: 'power3.out'
        })
      }
    })
    triggers.push(stFooter)
  }

  /* ── §4 RÉSIDENCES ── */
  if (residencesRef.value) {
    const stRes = ScrollTrigger.create({
      trigger: residencesRef.value,
      start: 'top 80%', once: true,
      onEnter: () => {
        gsap.from(residencesInfoRef.value, {
          opacity: 0, x: -50, duration: 0.9, ease: 'power3.out'
        })
        gsap.from(residenceTrackRef.value, {
          opacity: 0, x: 60, duration: 0.9, delay: 0.15, ease: 'power3.out'
        })
        gsap.from(residenceNavRef.value, {
          opacity: 0, y: 12, duration: 0.5, delay: 0.3, ease: 'power3.out'
        })
      }
    })
    triggers.push(stRes)
  }

  /* ── §5 TYPEWRITER — chaque caractère apparaît en stagger ── */
  if (typewriterRef.value && twCharRefs.value.length) {
    const stTw = ScrollTrigger.create({
      trigger: typewriterRef.value,
      start: 'top 70%', once: true,
      onEnter: () => {
        // La ligne dorée monte d'abord
        gsap.from(twLineRef.value, {
          scaleX: 0, transformOrigin: 'left center',
          duration: 0.8, ease: 'power3.out'
        })
        // Les caractères apparaissent un par un (stagger très serré)
        gsap.from(twCharRefs.value, {
          opacity: 0,
          y: 22,
          stagger: 0.028,
          duration: 0.4,
          delay: 0.3,
          ease: 'power2.out'
        })
      }
    })
    triggers.push(stTw)
  }

  /* ── §6 COMMODITÉS ── */
  if (amenitiesRef.value) {
    const stAm = ScrollTrigger.create({
      trigger: amenitiesRef.value,
      start: 'top 80%', once: true,
      onEnter: () => {
        // Image slide depuis la gauche
        gsap.from(amenitiesVisualRef.value, {
          opacity: 0, x: -60, duration: 1.0, ease: 'power3.out'
        })
        // Contenu depuis la droite
        gsap.from(amenitiesContentRef.value!.children, {
          opacity: 0, x: 40, stagger: 0.1, duration: 0.75, ease: 'power3.out'
        })
        // Items du menu en stagger depuis la droite
        const menuItems = amenityMenuRef.value?.querySelectorAll('.amenity-menu__btn')
        if (menuItems?.length) {
          gsap.from(menuItems, {
            opacity: 0, x: 30, stagger: 0.07,
            duration: 0.5, delay: 0.3, ease: 'power3.out'
          })
        }
      }
    })
    triggers.push(stAm)
  }
}

// ─── Chargement ───────────────────────────────────────────────────────────────
async function loadComplex() {
  try {
    isLoading.value = true
    errorMessage.value = null
    statCardRefs.value = []
    statNumRefs.value = []
    galleryCardRefs.value = []
    twCharRefs.value = []

    // Tuer les triggers existants avant rechargement
    triggers.forEach(t => t.kill())
    triggers.length = 0

    const id = Number(route.params.id)
    complex.value = await getComplexDetailById(id)

    if (normalizedAmenities.value.length) {
      activeAmenityId.value = normalizedAmenities.value[0].amenity.id
    }

    await nextTick()
    animatePage()

  } catch (e) {
    console.error('[ComplexDetail]', e)
    errorMessage.value = 'Impossible de charger le complexe.'
  } finally {
    isLoading.value = false
  }
}

watch(() => route.params.id, loadComplex)
onMounted(loadComplex)
onUnmounted(() => {
  triggers.forEach(t => t.kill())
  ScrollTrigger.getAll().forEach(t => t.kill())
})
</script>


<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Outfit:wght@300;400;500;600&family=Cormorant+Garamond:ital,wght@1,400;1,500&display=swap');

/* ─── Variables globales de page ─────────────────────────────────────────────── */
.cdp {
  --gold: #C9A96E;
  --gold-lt: #E2C99A;
  --gold-dim: rgba(201, 169, 110, 0.24);
  --ink: #1A1612;
  --ink-60: rgba(26, 22, 18, 0.60);
  --ink-38: rgba(26, 22, 18, 0.38);
  --cream: #F5F0E8;
  --tabac: #0D0A07;
  --white: #FFFFFF;
  --ease: cubic-bezier(0.16, 1, 0.3, 1);

  background: var(--cream);
  color: var(--ink);
}

/* ─── États ─────────────────────────────────────────────────────────────────── */
.cdp__state {
  min-height: 70vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

.cdp__loader {
  width: 32px;
  height: 32px;
  border: 1.5px solid rgba(201, 169, 110, 0.2);
  border-top-color: var(--gold);
  border-radius: 50%;
  animation: spin 0.9s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.cdp__state--error {
  font-family: 'Outfit', sans-serif;
  color: #a94442;
}

/* ─── Utilitaires typographie ────────────────────────────────────────────────── */
.eyebrow {
  display: inline-block;
  font-family: 'Outfit', sans-serif;
  font-size: 0.66rem;
  font-weight: 600;
  letter-spacing: 0.34em;
  text-transform: uppercase;
  color: var(--gold);
  margin-bottom: 0.9rem;
}

.eyebrow--light {
  color: rgba(201, 169, 110, 0.75);
}

.section-title {
  font-family: 'Playfair Display', serif;
  font-size: clamp(1.8rem, 3vw, 3rem);
  font-weight: 700;
  line-height: 1.1;
  color: var(--ink);
  margin: 0 0 1.4rem;
}

/* ─── Boutons ────────────────────────────────────────────────────────────────── */
.ghost-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.7rem;
  background: transparent;
  border: 1px solid rgba(26, 22, 18, 0.18);
  padding: 0.7rem 1.6rem;
  font-family: 'Outfit', sans-serif;
  font-size: 0.75rem;
  font-weight: 400;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--ink);
  cursor: pointer;
  transition: border-color 0.3s, color 0.3s, background 0.3s;
}

.ghost-btn svg {
  transition: transform 0.35s var(--ease);
}

.ghost-btn:hover {
  border-color: var(--gold);
  color: var(--gold);
}

.ghost-btn:hover svg {
  transform: translateX(5px);
}

.gold-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  background: var(--gold);
  color: var(--tabac);
  border: none;
  padding: 0.8rem 1.8rem;
  font-family: 'Outfit', sans-serif;
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  text-decoration: none;
  cursor: pointer;
  transition: background 0.3s, color 0.3s;
}

.gold-btn:hover {
  background: var(--gold-lt);
}

/* ════════════════════════════════════════════════════════════════════════════
   §1 HERO
════════════════════════════════════════════════════════════════════════════ */
.hero {
  position: relative;
  height: 100vh;
  min-height: 700px;
  display: flex;
  align-items: flex-end;
  overflow: hidden;
}

.hero__media {
  position: absolute;
  inset: 0;
}

.hero__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.hero__overlay {
  position: absolute;
  inset: 0;
  background:
    /* Top sombre pour la navbar */
    linear-gradient(to bottom, rgba(5, 5, 5, 0.55) 0%, transparent 22%),
    /* Bas fort pour le texte */
    linear-gradient(to top, rgba(10, 8, 5, 0.92) 0%, rgba(10, 8, 5, 0.55) 32%, transparent 65%),
    /* Latéral gauche */
    linear-gradient(to right, rgba(10, 8, 5, 0.45) 0%, transparent 50%);
}

/* Ligne décorative verticale dorée — à gauche du titre */
.hero__vline {
  position: absolute;
  left: 52px;
  bottom: 130px;
  width: 2px;
  height: 200px;
  background: linear-gradient(to bottom, var(--gold) 0%, rgba(201, 169, 110, 0.1) 100%);
  transform-origin: bottom center;
  z-index: 2;
}

.hero__body {
  position: relative;
  z-index: 3;
  padding: 0 56px 56px 80px;
  max-width: 840px;
  color: #fff;
  top: -60px;
}

.hero__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-family: 'Outfit', sans-serif;
  font-size: 0.7rem;
  font-weight: 500;
  letter-spacing: 0.26em;
  text-transform: uppercase;
  color: var(--gold);
  /* margin-bottom: 1rem; */
}

.hero__eyebrow svg {
  flex-shrink: 0;
}

.hero__title {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(40px, 5vw, 72px);
  font-weight: 400;
  line-height: 1.05;
  color: var(--blanc);
  /* margin: 0 0 1.2rem; */
  padding-left: 0.5rem;
  border-left: 2px solid var(--or);
  margin-bottom: 15px;
  margin-top: 15px;
}

.hero__tagline {
  font-family: 'Outfit', sans-serif;
  font-size: clamp(0.9rem, 1.2vw, 1.05rem);
  font-weight: 300;
  line-height: 1.85;
  color: rgba(255, 255, 255, 0.78);
  max-width: 500px;
  margin: 0 0 2rem;
}

.hero__cta {
  display: inline-flex;
  align-items: center;
  gap: 0.9rem;
  font-family: 'Outfit', sans-serif;
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--gold-lt);
  text-decoration: none;
  border-bottom: 1px solid rgba(201, 169, 110, 0.4);
  padding-bottom: 0.3rem;
  transition: color 0.3s, border-color 0.3s;
}

.hero__cta svg {
  transition: transform 0.35s var(--ease);
}

.hero__cta:hover {
  color: #fff;
  border-color: #fff;
}

.hero__cta:hover svg {
  transform: translateX(6px);
}

.hero__scroll-hint {
  position: absolute;
  bottom: 2.5rem;
  right: 3rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.6rem;
  z-index: 3;
}

.hero__scroll-line {
  width: 1px;
  height: 56px;
  background: linear-gradient(to bottom, transparent, rgba(201, 169, 110, 0.6));
  animation: scrollPulse 2s ease-in-out infinite;
}

@keyframes scrollPulse {

  0%,
  100% {
    opacity: 0.4;
    transform: scaleY(0.8);
  }

  50% {
    opacity: 1;
    transform: scaleY(1);
  }
}

.hero__scroll-label {
  font-family: 'Outfit', sans-serif;
  font-size: 0.58rem;
  font-weight: 500;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: rgba(201, 169, 110, 0.6);
  writing-mode: vertical-rl;
}

/* ════════════════════════════════════════════════════════════════════════════
   §2 STATS — flottent sur le bas du hero
════════════════════════════════════════════════════════════════════════════ */
.stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 5px;
  padding: 0 56px;
  margin-top: -48px;
  position: relative;
  z-index: 10;
  /* max-width: 500px; */
}

.stat-card {
  background: rgba(255, 255, 255, 0.88);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.5);
  border-radius: 12px;
  box-shadow: 0 16px 40px rgba(26, 22, 18, 0.10);
  padding: 2rem 1.8rem 1.6rem;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  position: relative;
  overflow: hidden;
  max-width: 280px;
}

.stat-card__value {
  font-family: 'Playfair Display', serif;
  font-size: 3.2rem;
  font-weight: 700;
  line-height: 1;
  color: var(--ink);
}

.stat-card__label {
  font-family: 'Outfit', sans-serif;
  font-size: 0.7rem;
  font-weight: 500;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--ink-60);
}

/* Barre dorée animée en bas de la card */
.stat-card__bar {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 2px;
  background: var(--gold);
  transition: width 1.2s var(--ease) 0.5s;
}

.stat-card:hover .stat-card__bar {
  width: 100%;
}

/* ════════════════════════════════════════════════════════════════════════════
   §3 GALERIE
════════════════════════════════════════════════════════════════════════════ */
.gallery {
  padding: 7rem 56px 5rem;
}

.gallery__header {
  margin-bottom: 3.5rem;
  display: flex;
  flex-direction: column;
}

.gallery__layout {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 20px;
  align-items: start;
}

/* Image principale — grande, prend toute la hauteur */
.gallery__main {
  position: relative;
  overflow: hidden;
  aspect-ratio: 3/4;
}

.gallery__main img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.9s var(--ease);
}

.gallery__main:hover img {
  transform: scale(1.04);
}

/* Badge flottant sur l'image principale */
.gallery__main-badge {
  position: absolute;
  bottom: 1.2rem;
  left: 1.2rem;
  background: rgba(13, 10, 7, 0.72);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(201, 169, 110, 0.3);
  padding: 0.45rem 1rem;
  font-family: 'Outfit', sans-serif;
  font-size: 0.68rem;
  font-weight: 500;
  letter-spacing: 0.16em;
  color: var(--gold-lt);
}

/* Colonne droite — 4 cards empilées */
.gallery__aside {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.gallery__aside-card {
  overflow: hidden;
  position: relative;
}

.gallery__aside-card img {
  width: 100%;
  object-fit: cover;
  display: block;
  aspect-ratio: 16/9;
  transition: transform 0.7s var(--ease);
}

/* La 2e card (index 1) est plus grande — "picture principale" du wireframe */
.gallery__aside-card--large img {
  aspect-ratio: 4/3;
}

.gallery__aside-card:hover img {
  transform: scale(1.05);
}

.gallery__footer {
  margin-top: 2.5rem;
  display: flex;
  justify-content: center;
}

/* ════════════════════════════════════════════════════════════════════════════
   §4 RÉSIDENCES
════════════════════════════════════════════════════════════════════════════ */
.residences {
  padding: 6rem 56px;
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  gap: 5rem;
  align-items: start;
}

/* Colonne infos */
.residences__info {
  display: flex;
  flex-direction: column;
  gap: 0;
  position: sticky;
  top: 6rem;
  /* colle pendant le scroll de la colonne droite */
}

.info-list {
  list-style: none;
  margin: 0 0 1.8rem;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0;
}

.info-list__item {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  padding: 0.9rem 0;
  border-bottom: 1px solid rgba(26, 22, 18, 0.08);
  font-family: 'Outfit', sans-serif;
}

.info-list__key {
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--ink-60);
}

.info-list__val {
  font-size: 0.92rem;
  font-weight: 400;
  color: var(--ink);
}

.info-list__val--gold {
  font-family: 'Playfair Display', serif;
  font-size: 1.4rem;
  font-weight: 700;
  color: var(--gold);
}

.info-note {
  font-family: 'Outfit', sans-serif;
  font-size: 0.84rem;
  font-weight: 300;
  line-height: 1.8;
  color: var(--ink-60);
  margin: 0 0 1.8rem;
}

/* Carousel résidences */
.residences__carousel-wrap {
  display: flex;
  flex-direction: column;
  gap: 0;
}

.carousel-nav {
  display: flex;
  gap: 0.6rem;
  margin-bottom: 1.5rem;
  margin-top: 0.5rem;
  align-self: flex-end;
}

.carousel-nav__btn {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: 1px solid var(--gold-dim);
  color: var(--ink-60);
  cursor: pointer;
  transition: border-color 0.3s, color 0.3s, background 0.3s;
}

.carousel-nav__btn:hover {
  border-color: var(--gold);
  color: var(--gold);
  background: rgba(201, 169, 110, 0.06);
}

/* Carousel track */
.res-carousel {
  overflow: hidden;
}

.res-carousel__track {
  display: flex;
  transition: transform 0.65s var(--ease);
  will-change: transform;
}

.res-card {
  flex: 0 0 100%;
  width: 100%;
  background: #fff;
  box-shadow: 0 16px 40px rgba(26, 22, 18, 0.08);
}

.res-card__media {
  overflow: hidden;
  height: 280px;
}

.res-card__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.8s var(--ease);
}

.res-card:hover .res-card__media img {
  transform: scale(1.05);
}

.res-card__body {
  padding: 1.8rem;
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
}

.res-card__title {
  font-family: 'Playfair Display', serif;
  font-size: 1.6rem;
  font-weight: 700;
  color: var(--ink);
  margin: 0;
}

.res-card__desc {
  font-family: 'Outfit', sans-serif;
  font-size: 0.85rem;
  font-weight: 300;
  line-height: 1.75;
  color: var(--ink-60);
  margin: 0;
}

.res-card__cta {
  font-family: 'Outfit', sans-serif;
  font-size: 0.7rem;
  font-weight: 500;
  letter-spacing: 0.16em;
  color: var(--gold);
  align-self: flex-start;
  border-bottom: 1px solid rgba(201, 169, 110, 0.35);
  padding-bottom: 0.2rem;
}

/* Dots carousel */
.res-dots {
  display: flex;
  gap: 0.5rem;
  margin-top: 1.4rem;
}

.res-dot {
  height: 2px;
  width: 16px;
  background: var(--gold-dim);
  border: none;
  cursor: pointer;
  padding: 0;
  transition: width 0.4s var(--ease), background 0.4s;
}

.res-dot--active {
  width: 40px;
  background: var(--gold);
}

/* ════════════════════════════════════════════════════════════════════════════
   §5 TYPEWRITER BRIDGE
   Fond tabac profond — rupture visuelle forte avant les commodités.
════════════════════════════════════════════════════════════════════════════ */
.typewriter-bridge {
  background: var(--tabac);
  padding: 7rem 56px;
  position: relative;
  overflow: hidden;
}

/* Motif diagonal discret */
.typewriter-bridge::before {
  content: '';
  position: absolute;
  inset: 0;
  opacity: 0.018;
  background-image: repeating-linear-gradient(-45deg,
      var(--gold) 0px, var(--gold) 0.5px,
      transparent 0.5px, transparent 28px);
  pointer-events: none;
}

.typewriter-bridge__inner {
  max-width: 860px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
}

.typewriter-bridge__text {
  font-family: 'Playfair Display', serif;
  font-style: italic;
  font-size: clamp(1.8rem, 3.5vw, 3.2rem);
  font-weight: 400;
  line-height: 1.25;
  color: #EDE8E0;
  margin: 0 0 2.5rem;
}

/* Chaque caractère est un span individuel animé par GSAP */
.tw-char {
  display: inline-block;
}

/* Ligne dorée qui s'étend sous le texte */
.typewriter-bridge__line {
  height: 1.5px;
  width: 80px;
  background: var(--gold);
}

/* ════════════════════════════════════════════════════════════════════════════
   §6 COMMODITÉS
════════════════════════════════════════════════════════════════════════════ */
.amenities {
  padding: 7rem 56px 8rem;
  display: grid;
  grid-template-columns: 1fr 0.9fr;
  gap: 5rem;
  align-items: center;
}

/* Image gauche */
.amenities__visual {
  position: relative;
  aspect-ratio: 3/4;
  overflow: hidden;
}

.amenities__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

/* Badge sur l'image */
.amenities__img-badge {
  position: absolute;
  bottom: 1.4rem;
  left: 1.4rem;
  background: rgba(13, 10, 7, 0.75);
  backdrop-filter: blur(14px);
  border: 1px solid rgba(201, 169, 110, 0.3);
  padding: 0.5rem 1.1rem;
  font-family: 'Outfit', sans-serif;
  font-size: 0.7rem;
  font-weight: 500;
  letter-spacing: 0.18em;
  color: var(--gold-lt);
}

/* Transition de l'image */
.amenity-img-enter-active {
  transition: opacity 0.5s ease, transform 0.5s var(--ease);
}

.amenity-img-leave-active {
  transition: opacity 0.3s ease;
}

.amenity-img-enter-from {
  opacity: 0;
  transform: scale(1.04);
}

.amenity-img-leave-to {
  opacity: 0;
}

/* Transition badge text */
.badge-text-enter-active,
.badge-text-leave-active {
  transition: opacity 0.3s ease;
}

.badge-text-enter-from,
.badge-text-leave-to {
  opacity: 0;
}

/* Colonne droite */
.amenities__content {
  display: flex;
  flex-direction: column;
  gap: 0;
}

/* Menu dynamique catégories */
.amenity-menu {
  display: flex;
  flex-direction: column;
  gap: 0;
  margin: 0 0 2rem;
}

.amenity-menu__btn {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  background: none;
  border: none;
  border-bottom: 1px solid rgba(26, 22, 18, 0.07);
  padding: 1rem 0;
  text-align: left;
  cursor: pointer;
  font-family: 'Outfit', sans-serif;
  font-size: 0.88rem;
  font-weight: 400;
  color: var(--ink-60);
  transition: color 0.3s, padding-left 0.3s;
}

.amenity-menu__btn:hover {
  color: var(--ink);
}

.amenity-menu__btn--active {
  color: var(--ink);
  padding-left: 0.5rem;
}

.amenity-menu__dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--gold-dim);
  flex-shrink: 0;
  transition: background 0.3s, transform 0.3s;
}

.amenity-menu__btn--active .amenity-menu__dot {
  background: var(--gold);
  transform: scale(1.4);
}

.amenity-menu__name {
  flex: 1;
}

.amenity-menu__arrow {
  color: var(--gold);
  flex-shrink: 0;
}

/* Panneau description */
.amenity-panel {
  padding: 1.6rem;
  background: rgba(255, 255, 255, 0.6);
  backdrop-filter: blur(12px);
  border-left: 2px solid var(--gold);
}

.amenity-panel__title {
  font-family: 'Playfair Display', serif;
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--ink);
  margin: 0 0 0.7rem;
}

.amenity-panel__desc {
  font-family: 'Outfit', sans-serif;
  font-size: 0.88rem;
  font-weight: 300;
  line-height: 1.85;
  color: var(--ink-60);
  margin: 0;
}

/* Transition panneau */
.panel-slide-enter-active {
  transition: opacity 0.4s ease, transform 0.4s var(--ease);
}

.panel-slide-leave-active {
  transition: opacity 0.2s ease;
}

.panel-slide-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.panel-slide-leave-to {
  opacity: 0;
}

/* ════════════════════════════════════════════════════════════════════════════
   RESPONSIVE
════════════════════════════════════════════════════════════════════════════ */
@media (max-width: 1100px) {

  .gallery__layout,
  .residences,
  .amenities {
    grid-template-columns: 1fr;
    gap: 3rem;
  }

  .gallery {
    padding: 5rem 3rem 4rem;
  }

  .stats {
    padding: 0 3rem;
  }

  .residences {
    padding: 5rem 3rem;
  }

  .typewriter-bridge {
    padding: 5rem 3rem;
  }

  .amenities {
    padding: 5rem 3rem 6rem;
  }

  .residences__info {
    position: static;
  }

  .amenities__visual {
    aspect-ratio: 16/9;
  }
}

@media (max-width: 768px) {
  .hero__body {
    padding: 0 1.8rem 3rem 3rem;
  }

  .hero__vline {
    left: 1.8rem;
  }

  .hero__title {
    font-size: clamp(2.8rem, 10vw, 5rem);
  }

  .stats {
    padding: 0 1.8rem;
    margin-top: -40px;
    gap: 12px;
  }

  .stats {
    grid-template-columns: 1fr;
  }

  .gallery {
    padding: 4rem 1.8rem 3rem;
  }

  .residences {
    padding: 4rem 1.8rem;
  }

  .typewriter-bridge {
    padding: 4rem 1.8rem;
  }

  .amenities {
    padding: 4rem 1.8rem 5rem;
  }
}
</style>