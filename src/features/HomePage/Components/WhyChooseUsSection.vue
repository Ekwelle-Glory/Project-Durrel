<template>
    <section class="why-section" ref="sectionRef">
        <div class="why-section__container">
            <div class="why-section__intro" ref="introRef">
                <span class="why-section__eyebrow">Pourquoi nous choisir</span>

                <h2 class="why-section__title">
                    Une expérience résidentielle pensée pour durer
                </h2>

                <p class="why-section__description">
                    Notre réseau ne se limite pas à proposer des lieux de résidence.
                    Il crée un environnement cohérent, où destination, confort, services
                    et qualité de vie se prolongent naturellement.
                </p>
            </div>

            <div class="filmstrip-gallery" ref="galleryRef">
                <div class="filmstrip-gallery__fade filmstrip-gallery__fade--left"></div>
                <div class="filmstrip-gallery__fade filmstrip-gallery__fade--right"></div>

                <div class="filmstrip-gallery__track">
                    <div class="filmstrip-gallery__loop">
                        <article v-for="card in cards" :key="`a-${card.id}`" class="film-card">
                            <img v-if="card.type === 'image'" :src="card.src" :alt="card.title"
                                class="film-card__media" />

                            <video v-else :src="card.src" class="film-card__media" muted autoplay loop playsinline />

                            <div class="film-card__caption">
                                {{ card.title }}
                            </div>
                        </article>
                    </div>

                    <div class="filmstrip-gallery__loop" aria-hidden="true">
                        <article v-for="card in cards" :key="`b-${card.id}`" class="film-card">
                            <img v-if="card.type === 'image'" :src="card.src" :alt="card.title"
                                class="film-card__media" />

                            <video v-else :src="card.src" class="film-card__media" muted autoplay loop playsinline />

                            <div class="film-card__caption">
                                {{ card.title }}
                            </div>
                        </article>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { gsap } from 'gsap'

const sectionRef = ref<HTMLElement | null>(null)
const introRef = ref<HTMLElement | null>(null)
const galleryRef = ref<HTMLElement | null>(null)

const cards = [
    {
        id: 1,
        title: 'Résidence',
        type: 'image',
        src: 'https://gntxbmnqhmszmoefsavo.supabase.co/storage/v1/object/public/media/galleries/9%20651%20-%20Copy.jpg',
    },
    {
        id: 2,
        title: 'Kinden garden',
        type: 'image',
        src: 'https://gntxbmnqhmszmoefsavo.supabase.co/storage/v1/object/public/media/galleries/9%20375.jpg',
    },
    {
        id: 3,
        title: 'complexe',
        type: 'image',
        src: 'https://gntxbmnqhmszmoefsavo.supabase.co/storage/v1/object/public/media/galleries/DJI_0362.JPG',
    },
    {
        id: 4,
        title: 'Spa',
        type: 'image',
        src: 'https://gntxbmnqhmszmoefsavo.supabase.co/storage/v1/object/public/media/galleries/DJI_20250720172103_0085_D.jpg',
    },
    {
        id: 5,
        title: 'Espace premium',
        type: 'image',
        src: 'https://gntxbmnqhmszmoefsavo.supabase.co/storage/v1/object/public/media/galleries/20201114-_94B9214.jpg',
    },
    {
        id: 6,
        title: 'Piscine',
        type: 'image',
        src: 'https://gntxbmnqhmszmoefsavo.supabase.co/storage/v1/object/public/media/galleries/IMG_6664.JPG',
    },
   
]

let ctx: gsap.Context | null = null

onMounted(() => {
    ctx = gsap.context(() => {
        gsap.from(introRef.value, {
            y: 30,
            opacity: 0,
            duration: 0.9,
            ease: 'power3.out',
        })

        gsap.from('.filmstrip-gallery', {
            y: 36,
            opacity: 0,
            duration: 1,
            delay: 0.25,
            ease: 'power3.out',
        })
    }, sectionRef)
})

onBeforeUnmount(() => {
    ctx?.revert()
})
</script>

<style scoped>
.why-section {
    position: relative;
    background: #f7f3ed;
    padding: 0 0 70px;
    overflow: hidden;
}

.why-section__container {
    max-width: 1440px;
    margin: 0 auto;
    padding: 0 40px;
    box-sizing: border-box;
}

.why-section__intro {
    margin-bottom: 54px;
    text-align: center;
}

.why-section__eyebrow {
    display: inline-block;
    margin-bottom: 14px;
    font-family: 'Outfit', sans-serif;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.28em;
    text-transform: uppercase;
    color: #b88e4a;
}

.why-section__title {
    margin: 0 0 18px;
    font-family: 'Playfair Display', serif;
    font-size: clamp(38px, 4.8vw, 72px);
    line-height: 1.04;
    color: #111111;
}

.why-section__description {
    max-width: 640px;
    margin: 0 auto;
    font-family: 'Outfit', sans-serif;
    font-size: 16px;
    line-height: 1.85;
    color: rgba(17, 17, 17, 0.72);
}

/* FILMSTRIP */
.filmstrip-gallery {
    position: relative;
    width: 110vw;
    margin-left: calc(50% - 55vw);
    margin-right: calc(50% - 55vw);
    padding: 44px 0;
    overflow: hidden;
    background: linear-gradient(90deg, rgba(20, 20, 20, 0.2), rgba(45, 38, 32, 0.5)), #111111;
    box-shadow:
        0 20px 60px rgba(0, 0, 0, 0.4),
        inset 0 1px 0 rgba(201, 169, 110, 0.15),
        inset 0 -1px 0 rgba(201, 169, 110, 0.15);
}

.filmstrip-gallery::before,
.filmstrip-gallery::after {
    content: "";
    position: absolute;
    left: 0;
    width: 100%;
    height: 22px;
    z-index: 4;
    background-image: radial-gradient(circle,
            rgba(247, 243, 237, 0.92) 0 5px,
            transparent 6px);
    background-size: 38px 22px;
    background-repeat: repeat-x;
    opacity: 0.9;
}

.filmstrip-gallery::before {
    top: 10px;
}

.filmstrip-gallery::after {
    bottom: 10px;
}

.filmstrip-gallery__track {
    display: flex;
    width: max-content;
    animation: filmScroll 46s linear infinite;
}

.filmstrip-gallery:hover .filmstrip-gallery__track {
    animation-play-state: paused;
}

.filmstrip-gallery__loop {
    display: flex;
    gap: 24px;
    padding-right: 24px;
}

.film-card {
    position: relative;
    width: 280px;
    height: 360px;
    flex: 0 0 auto;
    overflow: hidden;
    border-radius: 18px;
    background: #000;
    box-shadow:
        0 22px 48px rgba(0, 0, 0, 0.38),
        inset 0 0 0 1px rgba(255, 255, 255, 0.08);
    transform: translateY(0);
    transition:
        transform 0.35s ease,
        box-shadow 0.35s ease,
        filter 0.35s ease;
}

.film-card:nth-child(odd) {
    transform: translateY(16px);
}

.film-card:nth-child(even) {
    transform: translateY(-10px);
}

.film-card:hover {
    transform: translateY(-18px) scale(1.04);
    z-index: 5;
    box-shadow:
        0 34px 72px rgba(0, 0, 0, 0.48),
        inset 0 0 0 1px rgba(201, 169, 110, 0.22);
}

.film-card__media {
    width: 100%;
    height: 100%;
    display: block;
    object-fit: cover;
    filter: saturate(0.94) contrast(1.04);
    transition: transform 0.45s ease, filter 0.45s ease;
}

.film-card:hover .film-card__media {
    transform: scale(1.06);
    filter: saturate(1.08) contrast(1.02);
}

.film-card__caption {
    position: absolute;
    left: 14px;
    right: 14px;
    bottom: 14px;
    padding: 10px 12px;
    border-radius: 999px;
    background: rgba(17, 17, 17, 0.58);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    color: #ffffff;
    font-family: 'Outfit', sans-serif;
    font-size: 13px;
    font-weight: 600;
    text-align: center;
    opacity: 0;
    transform: translateY(8px);
    transition: opacity 0.25s ease, transform 0.25s ease;
}

.film-card:hover .film-card__caption {
    opacity: 1;
    transform: translateY(0);
}

.filmstrip-gallery__fade {
    position: absolute;
    top: 0;
    bottom: 0;
    width: 180px;
    z-index: 6;
    pointer-events: none;
}

.filmstrip-gallery__fade--left {
    left: 0;
    background: linear-gradient(to right, #111111 0%, rgba(17, 17, 17, 0) 100%);
}

.filmstrip-gallery__fade--right {
    right: 0;
    background: linear-gradient(to left, #111111 0%, rgba(17, 17, 17, 0) 100%);
}

@keyframes filmScroll {
    from {
        transform: translateX(0);
    }

    to {
        transform: translateX(-50%);
    }
}

@media (max-width: 900px) {
    .why-section__container {
        padding: 0 20px;
    }

    .film-card {
        width: 210px;
        height: 300px;
    }

    .filmstrip-gallery__fade {
        width: 80px;
    }
}

@media (max-width: 560px) {
    .why-section {
        padding: 70px 0 90px;
    }

    .film-card {
        width: 170px;
        height: 250px;
    }

    .filmstrip-gallery__loop {
        gap: 16px;
        padding-right: 16px;
    }
}
</style>