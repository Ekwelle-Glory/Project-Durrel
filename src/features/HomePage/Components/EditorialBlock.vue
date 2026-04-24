<template>
    <section class="editorial" ref="sectionRef" :class="{ 'editorial--visible': isVisible }">
        <div class="editorial__grain" aria-hidden="true" />
        <div class="editorial__pattern" aria-hidden="true" />

        <div class="editorial__body">

            <div class="editorial__left">
                <div class="editorial__bar" aria-hidden="true" />

                <div class="editorial__text-wrap">
                    <span class="editorial__eyebrow">{{ EDITORIAL.eyebrow }}</span>

                    <h2 class="editorial__title">{{ EDITORIAL.title }}</h2>

                    <!-- Séparateur orné -->
                    <div class="editorial__divider" aria-hidden="true">
                        <span class="editorial__divider-line" />
                        <span class="editorial__divider-ornament">✦</span>
                        <span class="editorial__divider-line" />
                    </div>

                    <p class="editorial__desc">{{ EDITORIAL.description }}</p>

                    <!-- Signature / accroche bas de colonne -->
                    <div class="editorial__signature">
                        <span class="editorial__signature-line" />
                        <span class="editorial__signature-text">{{ EDITORIAL.signature }}</span>
                    </div>
                </div>
            </div>

            <!-- ── DROITE : glassmorphism + portraits ─────── -->
            <div class="editorial__right">
                <div class="editorial__glass-card">

                    <!-- En-tête label -->
                    <div class="glass-card__header">
                        <span class="glass-card__label">L'equipe</span>
                        <div class="glass-card__header-line" />
                    </div>

                    <!-- Grille 2 portraits -->
                    <div class="glass-card__members">
                        <div v-for="(member, idx) in TEAM_MEMBERS" :key="member.id" class="member-card"
                            :style="{ '--delay': `${idx * 0.2}s` }">
                            <!-- Cercle avatar avec anneau doré -->
                            <div class="member-card__avatar-wrap">
                                <div class="member-card__avatar-ring" />
                                <!--
                  Remplacer src par le chemin de la photo réelle.
                  Un placeholder SVG inline est utilisé en attendant.
                -->
                                <img v-if="member.photo" :src="member.photo" :alt="member.name"
                                    class="member-card__avatar" />
                                <!-- Placeholder si pas de photo -->
                                <div v-else class="member-card__avatar-placeholder">
                                    {{ member.name.charAt(0) }}
                                </div>
                            </div>

                            <!-- Identité -->
                            <h3 class="member-card__name">{{ member.name }}</h3>
                            <span class="member-card__position">{{ member.position }}</span>

                            <div class="member-card__sep" aria-hidden="true" />

                            <!-- Bio courte -->
                            <p class="member-card__bio">{{ member.bio }}</p>

                            <!--
                Citation — couleur définie par member.quoteColor.
                Changer la valeur hex directement dans TEAM_MEMBERS.
              -->
                            <blockquote class="member-card__quote" :style="{ '--q-color': member.quoteColor }">
                                <span class="member-card__qmark" aria-hidden="true">"</span>
                                {{ member.quote }}
                                <span class="member-card__qmark member-card__qmark--close" aria-hidden="true">"</span>
                            </blockquote>

                        </div>
                    </div>

                    <!-- Ornement décoratif coin bas-droite -->
                    <div class="glass-card__ornament" aria-hidden="true">✦</div>
                </div>
            </div>
        </div>

        <!-- ══════════════════════════════════════════════
         FONDU DE SORTIE
         Transition progressive du fond tabac vers
         le blanc de page — jamais d'arrêt net.
    ══════════════════════════════════════════════ -->
        <div class="editorial__fade-out" aria-hidden="true" />

    </section>
</template>


<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

// ════════════════════════════════════════════════════════════════
//  DONNÉES STATIQUES
//  ► Modifier directement ici pour changer le contenu.
//  ► member.photo : chemin relatif ou URL absolue vers la photo.
//    Laisser '' ou null pour afficher l'initiale à la place.
// ════════════════════════════════════════════════════════════════

const EDITORIAL = {
    eyebrow: 'Notre Vision',
    title: 'Un art de vivre pensé dans ses moindres détails',
    description: `Nous avons repensé la notion même de résidence.
    Être locataire ou employé au sein de notre complexe, c'est accéder à un
    écosystème complet : espaces de coworking, restauration gastronomique, spa,
    concierge disponible 24h/24 et bien plus encore. Un lifestyle sans compromis,
    conçu pour ceux qui refusent de choisir entre confort et excellence.`,
    signature: 'L\'excellence comme standard, le détail comme signature.',
}

const TEAM_MEMBERS = [
    {
        id: 1,
        name: 'Devrim Yavuzak',
        position: 'Fondateur & Manager',
        photo: '',
        bio: 'Architecte de formation, Awa a façonné des projets résidentiels haut de gamme à travers trois continents avant de créer Élara.',
        quote: 'Le luxe véritable n\'impose rien, il s\'adapte à chaque vie.',
        quoteColor: '#C9A96E',
    },
    {
        id: 2,
        name: 'Devrim Caesar',
        position: 'Co-Fondateur & COO',
        photo: '',
        bio: 'Entrepreneur série A, Khalil a structuré l\'opérationnel de complexes multi-services au Maghreb et en Europe du Sud.',
        quote: 'Chaque commodité pensée est une liberté offerte.',
        quoteColor: '#A8C4B8',
    },
]

// ════════════════════════════════════════════════════════════════
//  INTERSECTION OBSERVER — curtain reveal au scroll
// ════════════════════════════════════════════════════════════════

const sectionRef = ref<HTMLElement | null>(null)
const isVisible = ref(false)
let observer: IntersectionObserver | null = null

onMounted(() => {
    observer = new IntersectionObserver(
        (entries) => {
            if (entries[0].isIntersecting) {
                isVisible.value = true
                observer?.disconnect()  // Animation unique — on déconnecte après
            }
        },
        { threshold: 0.1 }
    )
    if (sectionRef.value) observer.observe(sectionRef.value)
})

onUnmounted(() => observer?.disconnect())
</script>


<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Cormorant+Garamond:ital,wght@1,400;1,500&family=Outfit:wght@300;400;500;600&display=swap');

/* ════════════════════════════════════════════════════════
   SECTION + VARIABLES LOCALES
════════════════════════════════════════════════════════ */
.editorial {
    --gold: #c9a96e;
    --gold-strong: #b88e4a;
    --gold-soft: rgba(201, 169, 110, 0.42);
    --gold-dim: rgba(201, 169, 110, 0.18);

    --tabac: #221a14;
    --tabac-soft: #2b2119;
    --page-bg: #f4ede2;

    --txt: #f7f2eb;
    --txt-soft: rgba(247, 242, 235, 0.82);
    --txt-dim: rgba(247, 242, 235, 0.70);

    --glass-bg: rgba(52, 41, 32, 0.58);
    --glass-bd: rgba(201, 169, 110, 0.12);
    --card-bg: rgba(255, 255, 255, 0.028);
    --card-hover: rgba(255, 255, 255, 0.045);

    position: relative;
    background:
        radial-gradient(circle at 16% 20%, rgba(201, 169, 110, 0.03), transparent 80%),
        radial-gradient(circle at 84% 16%, rgba(201, 169, 110, 0.025), transparent 28%),
        linear-gradient(180deg, #221a14 0%, #271d16 48%, #221a14 100%);
    border-top: 1px solid rgba(201, 169, 110, 0.14);
    overflow: hidden;
    padding: 110px 0 0;

    clip-path: inset(6% 0 0 0);
    opacity: 0;
    transition:
        clip-path 1.1s cubic-bezier(0.16, 1, 0.3, 1),
        opacity 0.85s ease;
}

.editorial--visible {
    clip-path: inset(0% 0 0 0);
    opacity: 1;
}

/* ── Grain ───────────────────────────────────────────── */
/* .editorial__grain {
    position: absolute;
    inset: 0;
    z-index: 0;
    opacity: 0.03;
    pointer-events: none;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    background-size: 220px;
} */

/* ── Motif discret ───────────────────────────────────── */
.editorial__pattern {
    position: absolute;
    inset: 0;
    z-index: 0;
    pointer-events: none;
    opacity: 0.015;
    background-image: repeating-linear-gradient(-45deg,
            rgba(201, 169, 110, 0.38) 0px,
            rgba(201, 169, 110, 0.38) 0.6px,
            transparent 0.6px,
            transparent 32px);
}

/* ════════════════════════════════════════════════════════
   BODY
════════════════════════════════════════════════════════ */
.editorial__body {
    position: relative;
    z-index: 1;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 72px;
    max-width: 1360px;
    margin: 0 auto;
    padding: 0 56px 72px;
    align-items: center;
}

/* ════════════════════════════════════════════════════════
   COLONNE GAUCHE
════════════════════════════════════════════════════════ */
.editorial__left {
    display: flex;
    gap: 26px;
    align-items: flex-start;
}

.editorial__bar {
    flex-shrink: 0;
    width: 2px;
    min-height: 270px;
    align-self: stretch;
    background: linear-gradient(to bottom,
            rgba(201, 169, 110, 0.72) 0%,
            rgba(201, 169, 110, 0.08) 100%);
    transform: scaleY(0);
    transform-origin: top center;
    transition: transform 1.25s cubic-bezier(0.16, 1, 0.3, 1) 0.25s;
}

.editorial--visible .editorial__bar {
    transform: scaleY(1);
}

.editorial__text-wrap {
    display: flex;
    flex-direction: column;
    gap: 24px;
}

.editorial__eyebrow {
    font-family: 'Outfit', sans-serif;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.32em;
    text-transform: uppercase;
    color: var(--gold);
    opacity: 0;
    transform: translateY(12px);
    transition: opacity 0.7s ease 0.45s, transform 0.7s ease 0.45s;
}

.editorial--visible .editorial__eyebrow {
    opacity: 1;
    transform: translateY(0);
}

.editorial__title {
    font-family: 'Playfair Display', serif;
    font-size: clamp(42px, 4.2vw, 70px);
    font-weight: 700;
    line-height: 1.06;
    color: var(--txt);
    margin: 0;
    opacity: 0;
    transform: translateY(20px);
    transition: opacity 0.85s ease 0.6s, transform 0.85s ease 0.6s;
}

.editorial--visible .editorial__title {
    opacity: 1;
    transform: translateY(0);
}

.editorial__divider {
    display: flex;
    align-items: center;
    gap: 12px;
    opacity: 0;
    transition: opacity 0.6s ease 0.78s;
}

.editorial--visible .editorial__divider {
    opacity: 1;
}

.editorial__divider-line {
    flex: 1;
    max-width: 44px;
    height: 1px;
    background: rgba(201, 169, 110, 0.28);
}

.editorial__divider-ornament {
    font-size: 10px;
    color: rgba(201, 169, 110, 0.56);
    line-height: 1;
}

.editorial__desc {
    font-family: 'Outfit', sans-serif;
    font-size: clamp(15px, 1vw, 17px);
    font-weight: 300;
    line-height: 1.95;
    color: var(--txt-dim);
    margin: 0;
    white-space: pre-line;
    opacity: 0;
    transform: translateY(14px);
    transition: opacity 0.85s ease 0.88s, transform 0.85s ease 0.88s;
}

.editorial--visible .editorial__desc {
    opacity: 1;
    transform: translateY(0);
}

.editorial__signature {
    display: flex;
    align-items: center;
    gap: 14px;
    opacity: 0;
    transition: opacity 0.7s ease 1.05s;
}

.editorial--visible .editorial__signature {
    opacity: 1;
}

.editorial__signature-line {
    display: block;
    width: 30px;
    height: 1px;
    background: rgba(201, 169, 110, 0.68);
    flex-shrink: 0;
}

.editorial__signature-text {
    font-family: 'Cormorant Garamond', serif;
    font-style: italic;
    font-size: 18px;
    font-weight: 500;
    color: #d4b07a;
    letter-spacing: 0.015em;
}

/* ════════════════════════════════════════════════════════
   COLONNE DROITE
════════════════════════════════════════════════════════ */
.editorial__right {
    opacity: 0;
    transform: translateX(36px);
    transition:
        opacity 0.95s ease 0.5s,
        transform 0.95s cubic-bezier(0.16, 1, 0.3, 1) 0.5s;
}

.editorial--visible .editorial__right {
    opacity: 1;
    transform: translateX(0);
}

.editorial__glass-card {
    position: relative;
    background:
        linear-gradient(180deg,
            rgba(64, 51, 40, 0.56) 0%,
            rgba(53, 42, 33, 0.52) 100%);
    border: 1px solid rgba(201, 169, 110, 0.11);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    padding: 38px 28px 42px;
    box-shadow:
        inset 0 1px 0 rgba(201, 169, 110, 0.04),
        0 14px 34px rgba(0, 0, 0, 0.16);
}

.glass-card__header {
    display: flex;
    align-items: center;
    gap: 14px;
    margin-bottom: 30px;
}

.glass-card__label {
    font-family: 'Outfit', sans-serif;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.30em;
    text-transform: uppercase;
    color: var(--gold);
    flex-shrink: 0;
}

.glass-card__header-line {
    flex: 1;
    height: 1px;
    background: linear-gradient(to right,
            rgba(201, 169, 110, 0.26),
            transparent);
}

.glass-card__members {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 18px;
}

.glass-card__ornament {
    position: absolute;
    bottom: 14px;
    right: 16px;
    font-size: 10px;
    color: rgba(201, 169, 110, 0.22);
    pointer-events: none;
}

/* ════════════════════════════════════════════════════════
   MEMBER CARD
════════════════════════════════════════════════════════ */
.member-card {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 10px;
    padding: 26px 16px 22px;
    background: var(--card-bg);
    border: 1px solid rgba(201, 169, 110, 0.10);
    transition:
        background 0.4s ease,
        border-color 0.4s ease,
        transform 0.4s ease;
    opacity: 0;
    transform: translateY(16px);
}

.editorial--visible .member-card {
    animation: memberIn 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    animation-delay: calc(0.85s + var(--delay, 0s));
}

@keyframes memberIn {
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.member-card:hover {
    background: var(--card-hover);
    border-color: rgba(201, 169, 110, 0.16);
    transform: translateY(-4px);
}

.member-card__avatar-wrap {
    position: relative;
    width: 84px;
    height: 84px;
    margin-bottom: 4px;
}

.member-card__avatar-ring {
    position: absolute;
    inset: -5px;
    border-radius: 50%;
    border: 1.5px solid rgba(201, 169, 110, 0.34);
    transition: border-color 0.4s ease, transform 0.4s ease;
}

.member-card:hover .member-card__avatar-ring {
    border-color: var(--gold);
    transform: scale(1.08);
}

.member-card__avatar,
.member-card__avatar-placeholder {
    width: 84px;
    height: 84px;
    border-radius: 50%;
}

.member-card__avatar {
    object-fit: cover;
    display: block;
    filter: sepia(0.04) contrast(1.02);
    transition: filter 0.4s ease;
}

.member-card:hover .member-card__avatar {
    filter: none;
}

.member-card__avatar-placeholder {
    background: rgba(201, 169, 110, 0.07);
    border: 1px solid rgba(201, 169, 110, 0.16);
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'Playfair Display', serif;
    font-size: 28px;
    font-weight: 700;
    color: rgba(201, 169, 110, 0.66);
}

.member-card__name {
    font-family: 'Playfair Display', serif;
    font-size: 24px;
    font-weight: 700;
    color: var(--txt);
    margin: 0;
    line-height: 1.2;
}

.member-card__position {
    font-family: 'Outfit', sans-serif;
    font-size: 10px;
    font-weight: 500;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: var(--gold);
}

.member-card__sep {
    width: 24px;
    height: 1px;
    background: rgba(201, 169, 110, 0.28);
}

.member-card__bio {
    font-family: 'Outfit', sans-serif;
    font-size: 13px;
    font-weight: 300;
    line-height: 1.72;
    color: var(--txt-soft);
    margin: 0;
}

.member-card__quote {
    font-family: 'Cormorant Garamond', serif;
    font-style: italic;
    font-size: 16px;
    line-height: 1.6;
    margin: 8px 0 0;
    padding: 0;
    border: none;
    color: var(--q-color, var(--gold));
    opacity: 0.96;
}

.member-card__qmark {
    font-size: 1.35em;
    line-height: 0;
    vertical-align: -0.24em;
    opacity: 0.72;
}

.member-card__qmark--close {
    margin-left: 0.04em;
}

/* ════════════════════════════════════════════════════════
   FADE OUT — beaucoup plus doux et atmosphérique
════════════════════════════════════════════════════════ */
.editorial__fade-out {
    position: relative;
    z-index: 2;
    width: 100%;
    height: 210px;
    margin-top: -44px;
    pointer-events: none;
    background:
        linear-gradient(to bottom,
            rgba(34, 26, 20, 0) 0%,
            rgba(34, 26, 20, 0.10) 16%,
            rgba(34, 26, 20, 0.22) 32%,
            rgba(34, 26, 20, 0.36) 50%,
            rgba(244, 237, 226, 0.42) 78%,
            rgba(244, 237, 226, 0.92) 100%);
    filter: blur(12px);
    transform: scaleY(1.08);
    transform-origin: center top;
}

.editorial__fade-out::after {
    content: "";
    position: absolute;
    inset: 0;
    background:
        radial-gradient(ellipse at center,
            rgba(255, 255, 255, 0.14) 0%,
            rgba(255, 255, 255, 0.06) 34%,
            rgba(255, 255, 255, 0) 74%);
    filter: blur(26px);
    opacity: 0.85;
}

/* ════════════════════════════════════════════════════════
   RESPONSIVE
════════════════════════════════════════════════════════ */
@media (max-width: 1024px) {
    .editorial__body {
        grid-template-columns: 1fr;
        gap: 52px;
        padding: 0 32px 56px;
    }

    .editorial__right {
        transform: translateY(24px);
    }

    .editorial--visible .editorial__right {
        transform: translateY(0);
    }
}

@media (max-width: 768px) {
    .editorial {
        padding-top: 76px;
    }

    .editorial__body {
        padding: 0 22px 42px;
        gap: 42px;
    }

    .editorial__bar {
        display: none;
    }

    .editorial__title {
        font-size: clamp(34px, 8vw, 48px);
    }

    .glass-card__members {
        grid-template-columns: 1fr;
    }

    .editorial__glass-card {
        padding: 28px 18px 34px;
    }
}

@media (max-width: 480px) {
    .editorial__body {
        padding: 0 16px 34px;
    }
}
</style>