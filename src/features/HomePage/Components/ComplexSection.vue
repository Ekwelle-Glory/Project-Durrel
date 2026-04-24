<template>
  <section
    class="cs"
    ref="sectionRef"
    :class="{ 'cs--visible': isVisible }"
    aria-label="Nos complexes"
  >
    <div class="cs__grain" aria-hidden="true" />

    <div class="cs__inner">

      <header class="cs__header">

        <Transition name="wm" mode="out-in">
          <span :key="activeIndex" class="cs__watermark" aria-hidden="true">
            {{ String(activeIndex + 1).padStart(2, '0') }}
          </span>
        </Transition>

        <span class="cs__eyebrow">Nos Complexes</span>

        <h2 class="cs__title">
          <span
            v-for="(char, i) in titleChars"
            :key="i"
            class="cs__title-char"
            :style="{ animationDelay: `${i * 0.03}s` }"
          >{{ char === ' ' ? '\u00A0' : char }}</span>
        </h2>

        <p class="cs__intro">
          Explorez nos destinations emblématiques, pensées pour offrir un cadre de vie
          raffiné, connecté et résolument premium.
        </p>

        <div class="cs__sep" aria-hidden="true">
          <span class="cs__sep-line" /><span class="cs__sep-ornament">✦</span><span class="cs__sep-line" />
        </div>
      </header>

      <!-- ÉTAT CHARGEMENT -->
      <div v-if="isLoading" class="cs__state">
        <span class="cs__loader" />
      </div>

      <!-- ÉTAT ERREUR -->
      <div v-else-if="error" class="cs__state cs__state--error">{{ error }}</div>

      <!-- CAROUSEL -->
      <div v-else-if="complexes.length" class="cs__carousel" aria-live="polite">

        <!-- Bouton précédent -->
        <button class="cs__nav cs__nav--prev" @click="goPrev"
                aria-label="Complexe précédent" :disabled="complexes.length <= 1">
          <svg width="12" height="22" viewBox="0 0 12 22" fill="none">
            <polyline points="10,2 2,11 10,20" stroke="currentColor"
                      stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>

        <!--
          TRACK avec perspective 3D.
          La perspective est sur le parent (.cs__track-wrap),
          les rotateY sur chaque card créent la profondeur réelle.
        -->
        <div class="cs__track-wrap">
          <div class="cs__track" :style="trackStyle">

            <article
              v-for="(complex, idx) in complexes"
              :key="complex.id"
              class="cs__card"
              :class="cardClass(idx)"
              :style="cardTransform(idx)"
              @click="idx !== activeIndex && setActive(idx)"
              :aria-current="idx === activeIndex ? 'true' : undefined"
              :role="idx !== activeIndex ? 'button' : undefined"
              :tabindex="idx !== activeIndex ? 0 : undefined"
              @keydown.enter="setActive(idx)"
            >
              <!-- Image plein fond -->
              <div class="cs__card-bg"
                   :style="{ backgroundImage: `url(${resolveImage(complex)})` }" />

              <!--
                Overlay gradient concentré en bas.
                Le contenu texte repose sur ce fond sombre.
              -->
              <div class="cs__card-overlay" />

              <!-- Corps de la carte — visible seulement sur la carte active -->
              <div class="cs__card-body">

                <!-- Badge localisation haut gauche -->
                <div class="cs__card-loc">
                  <svg width="9" height="12" viewBox="0 0 9 12" fill="none">
                    <path d="M4.5 0C2.015 0 0 2.015 0 4.5 0 7.875 4.5 12 4.5 12S9 7.875 9 4.5C9 2.015 6.985 0 4.5 0z"
                          fill="currentColor"/>
                    <circle cx="4.5" cy="4.5" r="1.6" fill="rgba(255,255,255,0.55)"/>
                  </svg>
                  <span>{{ complex.city?.name }}</span>
                  <template v-if="complex.address">
                    <span class="cs__card-loc-dot">·</span>
                    <span class="cs__card-loc-addr">{{ complex.address }}</span>
                  </template>
                </div>

                <!-- Texte bas -->
                <div class="cs__card-text">
                  <h3 class="cs__card-title">{{ complex.name }}</h3>
                  <p class="cs__card-desc">{{ truncate(complex.description, 108) }}</p>
                  <a
                    v-if="complex.id"
                    :href="`/complexes/${complex.id}`"
                    class="cs__card-cta"
                    tabindex="-1"
                  >
                    <span>Découvrir</span>
                    <svg width="16" height="8" viewBox="0 0 16 8" fill="none">
                      <line x1="0" y1="4" x2="12" y2="4" stroke="currentColor" stroke-width="1.2"/>
                      <polyline points="9,1 13,4 9,7" fill="none" stroke="currentColor" stroke-width="1.2"/>
                    </svg>
                  </a>
                </div>

              </div>
            </article>

          </div>
        </div>

        <!-- Bouton suivant -->
        <button class="cs__nav cs__nav--next" @click="goNext"
                aria-label="Complexe suivant" :disabled="complexes.length <= 1">
          <svg width="12" height="22" viewBox="0 0 12 22" fill="none">
            <polyline points="2,2 10,11 2,20" stroke="currentColor"
                      stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>

      </div>

      <!-- INDICATEURS TIRETS -->
      <div v-if="complexes.length > 1" class="cs__dots" role="tablist">
        <button
          v-for="(_, i) in complexes"
          :key="i"
          class="cs__dot"
          :class="{ 'cs__dot--active': i === activeIndex }"
          @click="setActive(i)"
          :aria-label="`Complexe ${i + 1}`"
          role="tab"
          :aria-selected="i === activeIndex"
        />
      </div>

    </div>
  </section>
</template>


<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { getFeaturedComplexes } from '../api'
import type { Complex } from '../types'

// ─── Constantes ───────────────────────────────────────────────────────────────
const CARD_W   = 420    // px largeur carte active
const CARD_GAP = 32     // px gap entre cartes

// ─── État ─────────────────────────────────────────────────────────────────────
const complexes   = ref<Complex[]>([])
const isLoading   = ref(true)
const error       = ref<string | null>(null)
const activeIndex = ref(0)
const isVisible   = ref(false)
const sectionRef  = ref<HTMLElement | null>(null)

// ─── Computed ─────────────────────────────────────────────────────────────────
const titleChars = computed(() => 'Découvrez nos destinations'.split(''))

/**
 * Translate le track pour que la carte active soit toujours centrée
 * dans le viewport. Formule :
 *   50% de la largeur du track-wrap
 *   - (activeIndex * (CARD_W + GAP) + CARD_W/2)
 */
const trackStyle = computed(() => ({
  transform: `translateX(calc(50% - ${activeIndex.value * (CARD_W + CARD_GAP) + CARD_W / 2}px))`,
}))

// ─── Helpers ──────────────────────────────────────────────────────────────────
function cardClass(idx: number) {
  const d = idx - activeIndex.value
  return {
    'cs__card--active': d === 0,
    'cs__card--prev':   d === -1,
    'cs__card--next':   d === 1,
    'cs__card--far':    Math.abs(d) > 1,
  }
}

/**
 * rotateY appliqué inline pour les cartes adjacentes.
 * On utilise --ry comme variable CSS locale passée à la classe.
 */
function cardTransform(idx: number): Record<string, string> {
  const d = idx - activeIndex.value
  if (d === -1) return { '--ry': '-12deg' }
  if (d ===  1) return { '--ry':  '12deg' }
  return {}
}

function resolveImage(c: Complex): string {
  if (c.coverImage) return c.coverImage
  const main = c.images?.find(i => i.isMain && i.isActive)
  if (main) return main.imagePath
  const first = c.images?.find(i => i.isActive)
  if (first) return first.imagePath
  return 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80'
}

function truncate(text: string | null | undefined, max: number): string {
  if (!text) return ''
  return text.length <= max ? text : text.slice(0, max).trimEnd() + '…'
}

// ─── Navigation ───────────────────────────────────────────────────────────────
function setActive(idx: number) { activeIndex.value = idx }
function goPrev() {
  const n = complexes.value.length
  if (n) activeIndex.value = (activeIndex.value - 1 + n) % n
}
function goNext() {
  const n = complexes.value.length
  if (n) activeIndex.value = (activeIndex.value + 1) % n
}
function onKey(e: KeyboardEvent) {
  if (e.key === 'ArrowLeft')  goPrev()
  if (e.key === 'ArrowRight') goNext()
}

// ─── Observer ─────────────────────────────────────────────────────────────────
let obs: IntersectionObserver | null = null

onMounted(async () => {
  obs = new IntersectionObserver(([e]) => {
    if (e.isIntersecting) { isVisible.value = true; obs?.disconnect() }
  }, { threshold: 0.08 })
  if (sectionRef.value) obs.observe(sectionRef.value)

  window.addEventListener('keydown', onKey)

  try {
    complexes.value = await getFeaturedComplexes()
  } catch (e) {
    console.error('[ComplexesSection]', e)
    error.value = 'Impossible de charger les complexes.'
  } finally {
    isLoading.value = false
  }
})

onUnmounted(() => {
  obs?.disconnect()
  window.removeEventListener('keydown', onKey)
})
</script>


<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Outfit:wght@300;400;500;600&display=swap');

/* ─── Variables ─────────────────────────────────────────────────────────────── */
.cs {
  --gold:     #C9A96E;
  --gold-lt:  #E2C99A;
  --gold-dim: rgba(201, 169, 110, 0.26);
  --cream:    #F5F0E8;
  --ink:      #1A1612;
  --ink-60:   rgba(26, 22, 18, 0.60);
  --t:        0.65s;
  --ease:     cubic-bezier(0.16, 1, 0.3, 1);
}

/* ════════════════════════════════════════════════════════════════
   SECTION
════════════════════════════════════════════════════════════════ */
.cs {
  position: relative;
  background: var(--cream);
  padding: 9rem 0 8rem;
  overflow: hidden;
  opacity: 0;
  transform: translateY(28px);
  transition: opacity 0.9s ease, transform 0.9s var(--ease);
}
.cs--visible { opacity: 1; transform: translateY(0); }

.cs__grain {
  position: absolute; inset: 0; z-index: 0;
  opacity: 0.025; pointer-events: none;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  background-size: 200px;
}

.cs__inner {
  position: relative; z-index: 1;
  max-width: 1500px; margin: 0 auto; padding: 0 3rem;
}

/* ════════════════════════════════════════════════════════════════
   HEADER
════════════════════════════════════════════════════════════════ */
.cs__header {
  position: relative;
  text-align: center;
  margin-bottom: 2rem;
}

/* Watermark numéro géant */
.cs__watermark {
  position: absolute;
  top: -2rem; left: 50%;
  transform: translateX(-50%);
  font-family: 'Playfair Display', serif;
  font-size: clamp(7rem, 18vw, 18rem);
  font-weight: 700; line-height: 1;
  color: rgba(201, 169, 110, 0.065);
  pointer-events: none; user-select: none; white-space: nowrap;
}
.wm-enter-active, .wm-leave-active { transition: opacity 0.4s ease; }
.wm-enter-from, .wm-leave-to { opacity: 0; }

.cs__eyebrow {
  display: inline-block;
  font-family: 'Outfit', sans-serif;
  font-size: 0.66rem; font-weight: 600;
  letter-spacing: 0.34em; text-transform: uppercase;
  color: var(--gold); margin-bottom: 1rem;
}

.cs__title {
  font-family: 'Playfair Display', serif;
  font-size: clamp(2.2rem, 4.8vw, 4.8rem);
  font-weight: 700; line-height: 1.06;
  color: var(--ink); margin: 0 0 1.4rem;
}

/* Révélation caractère par caractère */
.cs__title-char {
  display: inline-block;
  opacity: 0; transform: translateY(14px);
}
.cs--visible .cs__title-char {
  animation: charIn 0.5s var(--ease) forwards;
}
@keyframes charIn { to { opacity: 1; transform: translateY(0); } }

.cs__intro {
  font-family: 'Outfit', sans-serif;
  font-size: clamp(0.88rem, 1.05vw, 1rem);
  font-weight: 300; line-height: 1.85;
  color: var(--ink-60);
  max-width: 540px; margin: 0 auto 2rem;
}

.cs__sep {
  display: flex; align-items: center; justify-content: center; gap: 0.9rem;
}
.cs__sep-line { width: 32px; height: 1px; background: var(--gold-dim); }
.cs__sep-ornament { font-size: 0.48rem; color: rgba(201,169,110,0.45); }

/* ════════════════════════════════════════════════════════════════
   ÉTATS
════════════════════════════════════════════════════════════════ */
.cs__state {
  display: flex; justify-content: center; align-items: center; min-height: 280px;
}
.cs__loader {
  width: 30px; height: 30px;
  border: 1.5px solid rgba(201,169,110,0.2); border-top-color: var(--gold);
  border-radius: 50%; animation: spin 0.9s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }
.cs__state--error { font-family: 'Outfit', sans-serif; font-size: 0.85rem; color: #a94442; }

/* ════════════════════════════════════════════════════════════════
   CAROUSEL
════════════════════════════════════════════════════════════════ */
.cs__carousel {
  position: relative; display: flex; align-items: center;
}

/* ── Navigation ─────────────────────────────────────────────────────────────── */
.cs__nav {
  flex-shrink: 0; width: 46px; height: 46px;
  display: flex; align-items: center; justify-content: center;
  background: transparent;
  border: 1px solid var(--gold-dim);
  color: var(--ink-60);
  cursor: pointer; z-index: 10;
  transition: border-color 0.3s, color 0.3s, background 0.3s;
}
.cs__nav:hover:not(:disabled) {
  border-color: var(--gold); color: var(--gold);
  background: rgba(201,169,110,0.06);
}
.cs__nav:disabled { opacity: 0.28; cursor: default; }

/* ── Track 3D ───────────────────────────────────────────────────────────────── */
.cs__track-wrap {
  flex: 1;
  overflow: hidden;
  padding: 1rem 0 4rem;
  /*
    perspective ici = clé du 3D.
    1400px → profondeur réaliste, pas de distorsion excessive sur les cartes latérales.
  */
  perspective: 1400px;
}

.cs__track {
  display: flex;
  align-items: center;
  gap: 32px;
  transition: transform var(--t) var(--ease);
  will-change: transform;
}

/* ════════════════════════════════════════════════════════════════
   CARTES
════════════════════════════════════════════════════════════════ */
.cs__card {
  flex: 0 0 420px; width: 420px;
  height: 560px;     /* ratio portrait ~3:4 — format éditorial luxe */
  position: relative;
  overflow: hidden;
  cursor: pointer;
  --ry: 0deg;

  /*
    État par défaut = cartes lointaines (|diff| > 1).
    Complètement invisibles.
  */
  transform: scale(0.68) rotateY(var(--ry));
  opacity: 0;
  filter: blur(6px);
  transition:
    transform var(--t) var(--ease),
    opacity   var(--t) ease,
    filter    var(--t) ease,
    box-shadow var(--t) ease;
  transform-style: preserve-3d;
}

/* Carte adjacente gauche */
.cs__card--prev {
  transform: scale(0.80) rotateY(var(--ry));
  opacity: 0.46;
  filter: blur(3px);
  cursor: pointer;
}

/* Carte adjacente droite */
.cs__card--next {
  transform: scale(0.80) rotateY(var(--ry));
  opacity: 0.46;
  filter: blur(3px);
  cursor: pointer;
}

/* Carte active — pleine, nette, ombre profonde */
.cs__card--active {
  transform: scale(1) rotateY(0deg);
  opacity: 1; filter: blur(0); cursor: default;
  box-shadow:
    0 48px 96px rgba(26, 22, 18, 0.30),
    0 12px 28px rgba(26, 22, 18, 0.18);
  z-index: 2;
  border-radius: 18px
}

/* Cartes très lointaines — invisibles, non interactives */
.cs__card--far { opacity: 0; pointer-events: none; }

/* Image de fond */
.cs__card-bg {
  position: absolute; inset: 0;
  background-size: cover; background-position: center;
  transition: transform 0.9s var(--ease);
}
.cs__card--active:hover .cs__card-bg { transform: scale(1.05); }

/*
  Overlay gradient double :
  - Bas fort → fond pour le texte
  - Vignette radiale → profondeur périphérique
*/
.cs__card-overlay {
  position: absolute; inset: 0;
  background:
    linear-gradient(
      to top,
      rgba(8, 6, 4, 0.96)  0%,
      rgba(8, 6, 4, 0.65)  28%,
      rgba(8, 6, 4, 0.18)  58%,
      rgba(8, 6, 4, 0.04)  80%,
      transparent          100%
    ),
    radial-gradient(ellipse at center, transparent 48%, rgba(8,6,4,0.38) 100%);
}

/* Contenu carte — invisible sur cartes inactives */
.cs__card-body {
  position: absolute; inset: 0; z-index: 1;
  display: flex; flex-direction: column;
  justify-content: space-between;
  padding: 1.5rem;
  opacity: 0;
  transition: opacity 0.4s ease 0.12s;
}
.cs__card--active .cs__card-body { opacity: 1; }

/* Badge localisation */
.cs__card-loc {
  display: inline-flex; align-items: center; gap: 0.4rem;
  align-self: flex-start;
  background: rgba(201, 169, 110, 0.14);
  border: 1px solid rgba(201, 169, 110, 0.32);
  backdrop-filter: blur(10px);
  padding: 0.32rem 0.75rem;
  font-family: 'Outfit', sans-serif;
  font-size: 0.68rem; font-weight: 500; letter-spacing: 0.1em;
  color: var(--gold-lt);
}
.cs__card-loc svg { color: var(--gold); }
.cs__card-loc-dot { color: rgba(201,169,110,0.4); }
.cs__card-loc-addr { color: rgba(201,169,110,0.65); font-size: 0.63rem; }

/* Zone texte bas */
.cs__card-text {
  display: flex; flex-direction: column; gap: 0.6rem;
}

.cs__card-title {
  font-family: 'Playfair Display', serif;
  font-size: clamp(1.5rem, 2vw, 2rem);
  font-weight: 700; line-height: 1.12;
  color: #F4EFE6; margin: 0;
}

.cs__card-desc {
  font-family: 'Outfit', sans-serif;
  font-size: 0.8rem; font-weight: 300; line-height: 1.72;
  color: rgba(244, 239, 230, 0.65); margin: 0;
}

/* CTA avec flèche animée */
.cs__card-cta {
  display: inline-flex; align-items: center; gap: 0.65rem;
  align-self: flex-start;
  font-family: 'Outfit', sans-serif;
  font-size: 0.65rem; font-weight: 500;
  letter-spacing: 0.22em; text-transform: uppercase;
  color: var(--gold); text-decoration: none;
  border-bottom: 1px solid rgba(201,169,110,0.32);
  padding-bottom: 0.35rem;
  transition: color 0.3s, border-color 0.3s;
}
.cs__card-cta svg { transition: transform 0.35s var(--ease); }
.cs__card-cta:hover { color: var(--gold-lt); border-color: var(--gold); }
.cs__card-cta:hover svg { transform: translateX(5px); }

/* ════════════════════════════════════════════════════════════════
   INDICATEURS TIRETS
════════════════════════════════════════════════════════════════ */
.cs__dots {
  display: flex; align-items: center; justify-content: center;
  gap: 0.5rem; margin-top: 2.5rem;
}
.cs__dot {
  height: 2px; width: 18px;
  border: none; background: var(--gold-dim);
  cursor: pointer; padding: 0;
  transition: width 0.4s var(--ease), background 0.4s ease;
}
/* Actif → s'élargit */
.cs__dot--active { width: 48px; background: var(--gold); }

/* ════════════════════════════════════════════════════════════════
   RESPONSIVE
════════════════════════════════════════════════════════════════ */
@media (max-width: 1100px) {
  .cs__card { flex: 0 0 360px; width: 360px; height: 490px; }
}
@media (max-width: 860px) {
  .cs { padding: 6rem 0 5rem; }
  .cs__inner { padding: 0 1.5rem; }
  .cs__card { flex: 0 0 290px; width: 290px; height: 400px; }
  .cs__card--prev, .cs__card--next { opacity: 0.32; filter: blur(4px); }
}
@media (max-width: 580px) {
  .cs__card { flex: 0 0 252px; width: 252px; height: 350px; }
  .cs__nav { width: 36px; height: 36px; }
  .cs__header { margin-bottom: 2.5rem; }
}
</style>