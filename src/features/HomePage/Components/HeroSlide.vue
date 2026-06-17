<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import type { HeroSlide } from '../types'
import { getHeroSlides } from '../api'


const SLIDE_DURATION = 2500

const slides = ref<HeroSlide[]>([])
const currentIdx = ref(0)
const isLoading = ref(true)
const hasError = ref(false)

const progressKey = ref(0)

let timer: ReturnType<typeof setInterval> | null = null

function startTimer() {
    timer = setInterval(advance, SLIDE_DURATION)
}

function stopTimer() {
    if (timer) { clearInterval(timer); timer = null }
}

function resetTimer() {
    stopTimer()
    startTimer()
}


const sortedSlides = computed(() =>
    slides.value
        .filter(s => s.isActive)
        .sort((a, b) => a.sortOrder - b.sortOrder)
)

const current = computed<HeroSlide | null>(
    () => sortedSlides.value[currentIdx.value] ?? null
)

const previews = computed(() => {
    const total = sortedSlides.value.length
    if (total <= 1) return []

    const count = Math.min(2, total - 1)
    return Array.from({ length: count }, (_, i) => {
        const idx = (currentIdx.value + i + 1) % total
        return { slide: sortedSlides.value[idx], idx }
    })
})

const counter = computed(() => ({
    current: String(currentIdx.value + 1).padStart(2, '0'),
    total: String(sortedSlides.value.length).padStart(2, '0'),
}))

function advance() {
    if (!sortedSlides.value.length) return
    currentIdx.value = (currentIdx.value + 1) % sortedSlides.value.length
    progressKey.value++
}

function goTo(idx: number) {
    if (idx === currentIdx.value) return
    currentIdx.value = idx
    progressKey.value++
    resetTimer()
}

function onKeydown(e: KeyboardEvent) {
    const total = sortedSlides.value.length
    if (!total) return
    if (e.key === 'ArrowRight') goTo((currentIdx.value + 1) % total)
    if (e.key === 'ArrowLeft') goTo((currentIdx.value - 1 + total) % total)
}

function imgUrl(path: string): string {
    return path
}

onMounted(async () => {
    try {
        slides.value = await getHeroSlides()
    } catch (e) {
        hasError.value = true
        console.error('[HeroSlide] Échec de chargement des slides :', e)
    } finally {
        isLoading.value = false
    }

    // On ne démarre le timer qu'avec plusieurs slides
    if (sortedSlides.value.length > 1) startTimer()

    window.addEventListener('keydown', onKeydown)
})

onUnmounted(() => {
    stopTimer()
    window.removeEventListener('keydown', onKeydown)
})
</script>

<template>

    <div v-if="isLoading" class="hero hero--loading" aria-busy="true" aria-label="Chargement en cours">
        <div class="loader">
            <span v-for="i in 3" :key="i" class="loader__dot" />
        </div>
    </div>

    <div v-else-if="hasError" class="hero hero--error" role="alert">
        <p class="error__msg">Le contenu est temporairement indisponible.</p>
    </div>

    <section v-else-if="sortedSlides.length" class="hero" aria-label="Présentation du complexe">

        <div class="hero__backgrounds" aria-hidden="true">
            <div v-for="(slide, i) in sortedSlides" :key="slide.id" class="hero__bg"
                :class="{ 'hero__bg--active': i === currentIdx }"
                :style="{ backgroundImage: `url(${imgUrl(slide.imagePath)})` }" />
        </div>

        <div class="hero__gradient" aria-hidden="true" />

        <Transition name="content" mode="out-in" appear>
            <div class="hero__content" :key="currentIdx">

                <h1 class="hero__title">{{ current?.title }}</h1>
                <p v-if="current?.subtitle" class="hero__subtitle">
                    {{ current.subtitle }}
                </p>
                <a v-if="current?.ctaLabel && current?.ctaLink" :href="current.ctaLink" class="hero__cta"
                    :aria-label="current.ctaLabel">
                    <span class="cta__label">{{ current.ctaLabel }}</span>
                    <span class="cta__arrow" aria-hidden="true">
                        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M3 9H15M15 9L9 3M15 9L9 15" stroke="currentColor" stroke-width="1.5"
                                stroke-linecap="round" stroke-linejoin="round" />
                        </svg>
                    </span>
                </a>

            </div>
        </Transition>
        <div v-if="previews.length" class="hero__previews" role="group" aria-label="Slides suivantes">
            <button v-for="(p, i) in previews" :key="p.slide.id" class="preview-card" :style="{
                backgroundImage: `url(${imgUrl(p.slide.imagePath)})`,
                /* Délai d'entrée décalé entre les deux cards */
                animationDelay: `${1.1 + i * 0.15}s`
            }" @click="goTo(p.idx)" :aria-label="`Voir : ${p.slide.title}`">
                <div class="preview-card__overlay" aria-hidden="true" />
                <!-- Numéro de la slide cible affiché en petit -->
                <span class="preview-card__num" aria-hidden="true">
                    {{ String(p.idx + 1).padStart(2, '0') }}
                </span>
                <span class="preview-card__title">{{ p.slide.title }}</span>
            </button>
        </div>
        <div v-if="sortedSlides.length > 1" class="hero__progress" role="progressbar" aria-hidden="true">
            <div class="progress__track" />
            <div :key="progressKey" class="progress__fill" />
        </div>
        <div class="hero__sideline" aria-hidden="true" />

    </section>

</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Raleway:wght@300;400;500;600&display=swap');

.hero {
    --or: #C8A96E;
    --or-clair: #DFC28A;
    --blanc: #F4EFE6;
    --gris: rgba(244, 239, 230, 0.7);
    --noir: #07080F;
    --dur-slide: 2.5s;
}

.hero {
    position: relative;
    width: 100%;
    height: 100vh;
    min-height: 680px;
    overflow: hidden;
    background: var(--noir);
    display: flex;
    align-items: flex-end;
}

.hero--loading,
.hero--error {
    display: flex;
    align-items: center;
    justify-content: center;
}

.loader {
    display: flex;
    gap: 10px;
    align-items: center;
}

.loader__dot {
    display: block;
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--or);
    animation: dotPulse 1.3s ease-in-out infinite;
}

.loader__dot:nth-child(1) {
    animation-delay: 0s;
}

.loader__dot:nth-child(2) {
    animation-delay: 0.18s;
}

.loader__dot:nth-child(3) {
    animation-delay: 0.36s;
}

@keyframes dotPulse {

    0%,
    100% {
        opacity: 0.25;
        transform: scale(0.75);
    }

    50% {
        opacity: 1;
        transform: scale(1);
    }
}

.error__msg {
    font-family: 'Raleway', sans-serif;
    font-size: 0.85rem;
    letter-spacing: 0.1em;
    color: var(--gris);
}

.hero__backgrounds {
    position: absolute;
    inset: 0;
    z-index: 0;
}

.hero__bg {
    position: absolute;
    inset: 0;
    background-size: cover;
    background-position: center;
    opacity: 0;
    transition: opacity 1.6s cubic-bezier(0.4, 0, 0.2, 1);
    animation-name: none;
    animation-duration: 7s;
    animation-timing-function: ease;
    animation-fill-mode: forwards;
}

.hero__bg--active {
    opacity: 1;
    animation-name: kenBurns;
}

@keyframes kenBurns {
    from {
        transform: scale(1) translateX(0);
    }

    to {
        transform: scale(1.06) translateX(-1%);
    }
}

.hero__gradient {
    position: absolute;
    inset: 0;
    z-index: 1;
    pointer-events: none;
    background:
        linear-gradient(to top,
            rgba(7, 8, 15, 0.92) 0%,
            rgba(7, 8, 15, 0.60) 30%,
            rgba(7, 8, 15, 0.18) 65%,
            rgba(7, 8, 15, 0.00) 100%),
        linear-gradient(to right,
            rgba(7, 8, 15, 0.50) 0%,
            rgba(7, 8, 15, 0.00) 55%);
}

.hero__content {
    position: relative;
    z-index: 10;
    padding: 0 0 4rem 5rem;
    max-width: 600px;
}

.hero__counter {
    display: flex;
    align-items: baseline;
    gap: 0.5rem;
    margin-bottom: 1.4rem;
    font-family: 'Raleway', sans-serif;
}

.counter__current {
    font-size: 1.8rem;
    font-weight: 300;
    color: var(--or);
    line-height: 1;
}

.counter__sep {
    font-size: 0.75rem;
    color: rgba(244, 239, 230, 0.25);
    margin: 0 1px;
}

.counter__total {
    font-size: 0.8rem;
    font-weight: 300;
    color: rgba(244, 239, 230, 0.35);
}

.hero__title {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(34px, 4.5vw, 72px);
    font-weight: 400;
    line-height: 1.05;
    color: var(--blanc);
    margin: 0 0 1.2rem;
    padding-left: 1.2rem;
    border-left: 2px solid var(--or);
}

.hero__subtitle {
    font-family: 'Raleway', sans-serif;
    font-size: 0.85rem;
    font-weight: 300;
    letter-spacing: 0.13em;
    line-height: 1.75;
    color: var(--gris);
    margin: 0 0 2.5rem;
    padding-left: 1.2rem;
    max-width: 360px;
}

.hero__cta {
    display: inline-flex;
    align-items: center;
    gap: 0.85rem;
    margin-left: 1.2rem;
    padding: 1rem 2.2rem;
    text-decoration: none;
    background: var(--or);
    color: var(--noir);
    font-family: 'poppins', sans-serif;
    font-size: 0.73rem;
    font-weight: 600;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    position: relative;
    overflow: hidden;
    transition: color 0.45s ease;
    box-shadow: 0 8px 32px rgba(200, 169, 110, 0.25);
    border-radius: 18px;
}

.hero__cta::before {
    content: '';
    position: absolute;
    inset: 0;
    background: var(--noir);
    border: 1px solid var(--or);
    transform: scaleX(0);
    transform-origin: right center;
    transition: transform 0.45s cubic-bezier(0.4, 0, 0.2, 1);
}

.hero__cta:hover {
    color: var(--or);
}

.hero__cta:hover::before {
    transform: scaleX(1);
}

.cta__label,
.cta__arrow {
    position: relative;
    z-index: 1;
}

.cta__arrow {
    display: flex;
    align-items: center;
    transition: transform 0.35s ease;
}

.hero__cta:hover .cta__arrow {
    transform: translateX(5px);
}

.hero__previews {
    position: absolute;
    bottom: 2.5rem;
    right: 4rem;
    z-index: 10;
    display: flex;
    gap: 1.1rem;
}

.preview-card {
    position: relative;
    width: 148px;
    height: 94px;
    background-size: cover;
    background-position: center;
    border: none;
    padding: 0;
    cursor: pointer;
    overflow: hidden;
    outline: 1px solid rgba(200, 169, 110, 0.5);
    outline-offset: -1px;
    transition:
        outline-color 0.35s ease,
        transform 0.45s cubic-bezier(0.16, 1, 0.3, 1);
    animation: previewIn 0.9s cubic-bezier(0.16, 1, 0.3, 1) both;
}

@keyframes previewIn {
    from {
        opacity: 0;
        transform: translateX(28px);
    }

    to {
        opacity: 1;
        transform: translateX(0);
    }
}

.preview-card:hover {
    outline-color: var(--or);
    transform: translateY(-4px);
}

.preview-card__overlay {
    position: absolute;
    inset: 0;
    background: rgba(7, 8, 15, 0.48);
    transition: background 0.35s ease;
}

.preview-card:hover .preview-card__overlay {
    background: rgba(7, 8, 15, 0.22);
}

.preview-card__num {
    position: absolute;
    top: 8px;
    right: 10px;
    font-family: 'Raleway', sans-serif;
    font-size: 0.6rem;
    font-weight: 500;
    color: var(--or);
    letter-spacing: 0.12em;
    z-index: 1;
}

.preview-card__title {
    position: absolute;
    bottom: 9px;
    left: 10px;
    right: 10px;
    font-family: 'Raleway', sans-serif;
    font-size: 0.6rem;
    font-weight: 500;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: rgba(244, 239, 230, 0.9);
    line-height: 1.3;
    z-index: 1;
    /* Tronquer les titres longs */
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.hero__progress {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 2px;
    z-index: 20;
}

.progress__track {
    position: absolute;
    inset: 0;
    background: rgba(200, 169, 110, 0.12);
}

.progress__fill {
    position: absolute;
    top: 0;
    left: 0;
    height: 100%;
    background: linear-gradient(to right, var(--or), var(--or-clair));
    /* La durée doit correspondre à SLIDE_DURATION (var --dur-slide) */
    animation: progressFill var(--dur-slide) linear forwards;
}

@keyframes progressFill {
    from {
        width: 0%;
    }

    to {
        width: 100%;
    }
}

.hero__sideline {
    position: absolute;
    left: 2.5rem;
    top: 50%;
    transform: translateY(-50%);
    width: 1px;
    height: 120px;
    z-index: 10;
    background: linear-gradient(to bottom,
            rgba(200, 169, 110, 0) 0%,
            rgba(200, 169, 110, 0.5) 50%,
            rgba(200, 169, 110, 0) 100%);
    animation: sidelineIn 1.5s ease 0.8s both;
}

@keyframes sidelineIn {
    from {
        opacity: 0;
        height: 0;
    }

    to {
        opacity: 1;
        height: 120px;
    }
}


/* -- Sortie : le contenu glisse vers le haut et disparaît -- */
.content-leave-active {
    transition:
        opacity 0.38s ease,
        transform 0.38s ease;
}

.content-leave-to {
    opacity: 0;
    transform: translateY(-16px);
}

/*
  -- Entrée initiale (appear) : animation d'ouverture du site --
  Plus ample (translateY 40px) et plus lente (1.2s) pour l'effet "waouh".
*/
.content-appear-active {
    transition:
        opacity 1.1s cubic-bezier(0.16, 1, 0.3, 1),
        transform 1.1s cubic-bezier(0.16, 1, 0.3, 1);
    transition-delay: 0.55s;
    /* Laisse le temps à l'image de s'afficher d'abord */
}

.content-appear-from {
    opacity: 0;
    transform: translateY(42px);
}

/* -- Entrée slide suivante : arrive doucement depuis le bas -- */
.content-enter-active {
    transition:
        opacity 0.65s cubic-bezier(0.16, 1, 0.3, 1),
        transform 0.65s cubic-bezier(0.16, 1, 0.3, 1);
    transition-delay: 0.08s;
    /* Court délai après la sortie */
}

.content-enter-from {
    opacity: 0;
    transform: translateY(22px);
}


@media (max-width: 768px) {
    .hero__content {
        padding: 0 0 7rem 2rem;
        max-width: 90vw;
    }

    .hero__title {
        font-size: clamp(2rem, 9vw, 3rem);
    }

    /* Sur mobile, les previews passent sous le contenu */
    .hero__previews {
        bottom: 2.5rem;
        right: 2rem;
        gap: 0.7rem;
    }

    .preview-card {
        width: 110px;
        height: 70px;
    }

    .hero__sideline {
        display: none;
    }
}
</style>