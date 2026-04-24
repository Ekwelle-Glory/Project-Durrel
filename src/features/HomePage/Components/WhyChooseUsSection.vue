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

            <div class="why-cards" ref="cardsRef">
                <article v-for="(card, index) in cards" :key="card.id" class="why-card"
                    :style="{ '--card-delay': `${index * 0.12}s` }">
                    <div class="why-card__media">
                        <img :src="card.image" :alt="card.title" class="why-card__image" />
                        <div class="why-card__overlay" />
                        <span class="why-card__number">{{ card.number }}</span>
                    </div>

                    <div class="why-card__content">
                        <h3 class="why-card__title">{{ card.title }}</h3>
                        <p class="why-card__text">{{ card.text }}</p>
                    </div>
                </article>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { gsap } from 'gsap'

const sectionRef = ref<HTMLElement | null>(null)
const introRef = ref<HTMLElement | null>(null)
const cardsRef = ref<HTMLElement | null>(null)

const cards = [
    {
        id: 1,
        number: '01',
        title: 'Un réseau de destinations',
        text: 'Habiter chez nous, c’est accéder à plusieurs complexes pensés comme un ensemble cohérent, au service d’un même art de vivre.',
        image:
            'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1400&q=80',
    },
    {
        id: 2,
        number: '02',
        title: 'Des services qui enrichissent le quotidien',
        text: 'Chaque espace est conçu pour prolonger l’expérience résidentielle : bien-être, loisirs, convivialité et sérénité.',
        image:
            'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80',
    },
    {
        id: 3,
        number: '03',
        title: 'Une qualité portée dans chaque détail',
        text: 'Architecture, atmosphère, finitions et services s’alignent pour offrir une exigence constante à travers tout le réseau.',
        image:
            'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1400&q=80',
    },
]

let ctx: gsap.Context | null = null

onMounted(() => {
    ctx = gsap.context(() => {
        const tl = gsap.timeline({
            defaults: { ease: 'power3.out' },
        })

        tl.from(introRef.value, {
            y: 30,
            opacity: 0,
            duration: 0.9,
        }).from(
            '.why-card',
            {
                y: 40,
                opacity: 0,
                stagger: 0.15,
                duration: 0.75,
            },
            '-=0.45',
        )

        gsap.from('.why-card__image', {
            scale: 1.08,
            duration: 1.4,
            stagger: 0.12,
            ease: 'power2.out',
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
    padding: 110px 0 120px;
}

.why-section__container {
    max-width: 1440px;
    margin: 0 auto;
    padding: 0 40px;
    box-sizing: border-box;
}

.why-section__intro {
    /* max-width: 760px; */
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
    margin: 0;
    /* max-width: 680px; */
    max-width: 640px;
    margin: 0 auto 2rem;
    font-family: 'Outfit', sans-serif;
    font-size: 16px;
    line-height: 1.85;
    color: rgba(17, 17, 17, 0.72);
}

.why-cards {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;
}

.why-card {
    display: flex;
    flex-direction: column;
    background: #ffffff;
    border-radius: 28px;
    overflow: hidden;
    box-shadow: 0 18px 45px rgba(17, 17, 17, 0.06);
    transition:
        transform 0.35s ease,
        box-shadow 0.35s ease;
}

.why-card:hover {
    transform: translateY(-6px);
    box-shadow: 0 24px 60px rgba(17, 17, 17, 0.1);
}

.why-card__media {
    position: relative;
    height: 300px;
    overflow: hidden;
}

.why-card__image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 0.45s ease;
}

.why-card:hover .why-card__image {
    transform: scale(1.04);
}

.why-card__overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(to top,
            rgba(17, 17, 17, 0.28) 0%,
            rgba(17, 17, 17, 0.04) 40%,
            rgba(17, 17, 17, 0) 100%);
}

.why-card__number {
    position: absolute;
    top: 18px;
    left: 18px;
    z-index: 2;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 46px;
    height: 46px;
    padding: 0 12px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.78);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    font-family: 'Outfit', sans-serif;
    font-size: 13px;
    font-weight: 600;
    color: #111111;
}

.why-card__content {
    padding: 24px 22px 26px;
}

.why-card__title {
    margin: 0 0 12px;
    font-family: 'Playfair Display', serif;
    font-size: 28px;
    line-height: 1.12;
    color: #111111;
}

.why-card__text {
    margin: 0;
    font-family: 'Outfit', sans-serif;
    font-size: 14px;
    line-height: 1.8;
    color: rgba(17, 17, 17, 0.7);
}

@media (max-width: 1100px) {
    .why-cards {
        grid-template-columns: 1fr;
    }

    .why-card__media {
        height: 260px;
    }
}

@media (max-width: 768px) {
    .why-section {
        padding: 90px 0 100px;
    }

    .why-section__container {
        padding: 0 20px;
    }

    .why-card__title {
        font-size: 24px;
    }
}
</style>