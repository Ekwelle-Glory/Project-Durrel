<template>
    <footer class="footer" ref="footerRef" :class="{ 'footer--visible': isVisible }">

        <!-- Grain texture (cohérence avec le reste du site) -->
        <div class="footer__grain" aria-hidden="true" />

        <!-- Filet or supérieur -->
        <div class="footer__topline" aria-hidden="true" />

        <div class="footer__inner">

            <!-- ── GRILLE 3 COLONNES ─────────────────────────── -->
            <div class="footer__grid">

                <!-- Col 1 : Logo + description + réseaux -->
                <div class="footer__col footer__col--brand">
                    <div class="footer__logo">
                        <span class="footer__logo-mark">✦</span>
                        <span class="footer__logo-text">DEVRIM CAESAR</span>
                    </div>

                    <p class="footer__desc">
                        Un écosystème résidentiel de référence — où chaque espace,
                        chaque service et chaque détail sont pensés pour élever
                        votre art de vivre.
                    </p>

                    <!-- Réseaux sociaux -->
                    <div class="footer__socials">
                        <a v-for="social in SOCIALS" :key="social.label" :href="social.href" class="footer__social"
                            :aria-label="social.label" target="_blank" rel="noopener">
                            <!-- Icônes SVG inline pour éviter toute dépendance externe -->
                            <component :is="social.icon" />
                        </a>
                    </div>
                </div>

                <!-- Col 2 : Navigation -->
                <div class="footer__col">
                    <p class="footer__col-title">Navigation</p>
                    <ul class="footer__nav">
                        <li v-for="link in NAV_LINKS" :key="link.label">
                            <a :href="link.href" class="footer__nav-link">
                                <span class="footer__nav-dash" aria-hidden="true" />
                                {{ link.label }}
                            </a>
                        </li>
                    </ul>
                </div>

                <!-- Col 3 : Contact -->
                <div class="footer__col">
                    <p class="footer__col-title">Contact</p>
                    <ul class="footer__contact-list">
                        <li v-for="info in CONTACT_INFOS" :key="info.text" class="footer__contact-item">
                            <div class="footer__contact-icon">
                                <component :is="info.icon" />
                            </div>
                            <span>{{ info.text }}</span>
                        </li>
                    </ul>
                </div>

            </div>

            <!-- ── SÉPARATEUR ─────────────────────────────────── -->
            <div class="footer__sep">
                <span class="footer__sep-line" />
                <span class="footer__sep-orn">✦</span>
                <span class="footer__sep-line" />
            </div>

            <!-- ── BAS DE PAGE ────────────────────────────────── -->
            <div class="footer__bottom">
                <p class="footer__copy">
                    © {{ currentYear }} DEVRIM CAESAR . Tous droits réservés.
                </p>
            </div>

        </div>
    </footer>
</template>


<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

// ─── Année courante ────────────────────────────────────────────────────────────
const currentYear = new Date().getFullYear()

// ─── Données statiques ─────────────────────────────────────────────────────────
const NAV_LINKS = [
    { label: 'Accueil', href: '/' },
    { label: 'Résidences', href: '/residences' },
    { label: 'Commodités', href: '/commodites' },
    { label: 'Faire une demande', href: '/contact' },
]

const CONTACT_INFOS = [
    { icon: IconPin, text: 'Nord Chypre' },
    { icon: IconPhone, text: '+90 533 866 35 21' },
    { icon: IconMail, text: 'devrimcaesar@gmail.com' },
]

const SOCIALS = [
    { label: 'Facebook', href: '#', icon: IconFacebook },
    { label: 'Instagram', href: '#', icon: IconInstagram },
    { label: 'WhatsApp', href: '#', icon: IconWhatsapp },
]

// ─── IntersectionObserver : fade au scroll ─────────────────────────────────────
const footerRef = ref<HTMLElement | null>(null)
const isVisible = ref(false)
let observer: IntersectionObserver | null = null

onMounted(() => {
    observer = new IntersectionObserver(
        ([entry]) => {
            if (entry.isIntersecting) {
                isVisible.value = true
                observer?.disconnect()
            }
        },
        { threshold: 0.08 }
    )
    if (footerRef.value) observer.observe(footerRef.value)
})
onUnmounted(() => observer?.disconnect())
</script>

<script lang="ts">
import { h } from 'vue'

const IconPin = {
  render() {
    return h('svg', {
      width: '13',
      height: '15',
      viewBox: '0 0 13 15',
      fill: 'none',
      'aria-hidden': 'true',
    }, [
      h('path', {
        d: 'M6.5 0C3.46 0 1 2.46 1 5.5c0 4.125 5.5 9.5 5.5 9.5S12 9.625 12 5.5C12 2.46 9.54 0 6.5 0z',
        stroke: 'currentColor',
        'stroke-width': '1.2',
        fill: 'none',
      }),
      h('circle', {
        cx: '6.5',
        cy: '5.5',
        r: '1.8',
        stroke: 'currentColor',
        'stroke-width': '1.2',
        fill: 'none',
      }),
    ])
  }
}
const IconPhone = {
  render() {
    return h('svg', {
      width: '14',
      height: '14',
      viewBox: '0 0 14 14',
      fill: 'none',
      'aria-hidden': 'true',
    }, [
      h('path', {
        d: 'M13 10.33l-2.5-1.08a1 1 0 00-1.17.29l-1.1 1.34A10.06 10.06 0 013.11 5.77l1.34-1.1A1 1 0 004.74 3.5L3.67 1C3.46.5 2.91.23 2.4.38L.9.8A1 1 0 000 1.78C0 8.56 5.44 14 12.22 14a1 1 0 00.98-.9l.42-1.5A1 1 0 0013 10.33z',
        fill: 'currentColor',
        opacity: '.85',
      }),
    ])
  }
}
const IconMail = {
  render() {
    return h('svg', {
      width: '14',
      height: '11',
      viewBox: '0 0 14 11',
      fill: 'none',
      'aria-hidden': 'true',
    }, [
      h('rect', {
        x: '1',
        y: '1',
        width: '12',
        height: '9',
        rx: '1',
        stroke: 'currentColor',
        'stroke-width': '1.2',
      }),
      h('polyline', {
        points: '1,1 7,6.5 13,1',
        stroke: 'currentColor',
        'stroke-width': '1.2',
        fill: 'none',
      }),
    ])
  }
}
const IconFacebook = {
  render() {
    return h('svg', {
      width: '10',
      height: '16',
      viewBox: '0 0 10 16',
      fill: 'none',
      'aria-hidden': 'true',
    }, [
      h('path', {
        d: 'M6.5 16V8.75H9l.375-3H6.5V3.75C6.5 2.88 6.75 2.25 8 2.25H9.5V0a21 21 0 00-2.18-.12C5.02-.12 3.5 1.27 3.5 4v1.75H1v3h2.5V16h3z',
        fill: 'currentColor',
      }),
    ])
  }
}
const IconInstagram = {
  render() {
    return h('svg', {
      width: '16',
      height: '16',
      viewBox: '0 0 16 16',
      fill: 'none',
      'aria-hidden': 'true',
    }, [
      h('rect', {
        x: '1',
        y: '1',
        width: '14',
        height: '14',
        rx: '4',
        stroke: 'currentColor',
        'stroke-width': '1.3',
      }),
      h('circle', {
        cx: '8',
        cy: '8',
        r: '3',
        stroke: 'currentColor',
        'stroke-width': '1.3',
      }),
      h('circle', {
        cx: '12',
        cy: '4',
        r: '1',
        fill: 'currentColor',
      }),
    ])
  }
}
const IconWhatsapp = {
  render() {
    return h('svg', {
      width: '16',
      height: '16',
      viewBox: '0 0 16 16',
      fill: 'none',
      'aria-hidden': 'true',
    }, [
      h('path', {
        d: 'M8 1a7 7 0 016.08 10.46L15 15l-3.54-.92A7 7 0 118 1z',
        stroke: 'currentColor',
        'stroke-width': '1.3',
        fill: 'none',
      }),
      h('path', {
        d: 'M5.5 6.5c.3.9 1 1.8 2 2.5s1.6 1 2.5 1c.3-.6.5-1 .4-1.2-.1-.2-.4-.3-.7-.4l-.8-.3c-.2-.1-.4 0-.6.2l-.3.4c-.1.1-.2.1-.3 0-.4-.3-.8-.8-1-1.2 0-.1 0-.2.1-.3l.3-.4c.2-.2.2-.4.1-.6l-.3-.8c-.1-.3-.2-.6-.4-.7-.2-.1-.6.1-1.2.4-.1.6-.1 1.1.2 1.4z',
        fill: 'currentColor',
      }),
    ])
  }
}
</script>


<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;600&family=Outfit:wght@300;400;500&display=swap');

/* ─── Variables ─────────────────────────────────────────────────────────────── */
.footer {
    --gold: #C9A96E;
    --gold-lt: #E2C99A;
    --gold-dim: rgba(201, 169, 110, 0.22);
    --obsidian: #070707;
    --warm-white: #F2EDE4;
    --txt: rgba(242, 237, 228, 0.72);
    --txt-dim: rgba(242, 237, 228, 0.38);
}

/* ════════════════════════════════════════════════════════════════════════════
   FOOTER
════════════════════════════════════════════════════════════════════════════ */
.footer {
    position: relative;
    background: var(--obsidian);
    overflow: hidden;

    /* Reveal au scroll */
    opacity: 0;
    transform: translateY(24px);
    transition: opacity 0.9s ease, transform 0.9s cubic-bezier(0.16, 1, 0.3, 1);
}

.footer--visible {
    opacity: 1;
    transform: translateY(0);
}

/* Grain */
.footer__grain {
    position: absolute;
    inset: 0;
    z-index: 0;
    opacity: 0.04;
    pointer-events: none;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    background-size: 200px;
}

/* Filet or en haut */
.footer__topline {
    width: 100%;
    height: 1px;
    background: linear-gradient(to right,
            transparent 0%,
            rgba(201, 169, 110, 0.45) 30%,
            rgba(201, 169, 110, 0.45) 70%,
            transparent 100%);
}

.footer__inner {
    position: relative;
    z-index: 1;
    max-width: 1340px;
    margin: 0 auto;
    padding: 5rem 4rem 2rem;
}

/* ────────────────────────────────────────────────────────
   GRILLE
──────────────────────────────────────────────────────── */
.footer__grid {
    display: grid;
    grid-template-columns: 1.4fr 1fr 1fr;
    gap: 4rem;
    margin-bottom: 4rem;
}

/* ── Col 1 : brand ──────────────────────────────────── */
.footer__logo {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 1.4rem;
}

.footer__logo-mark {
    color: var(--gold);
    font-size: 0.72rem;
}

.footer__logo-text {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.45rem;
    font-weight: 600;
    letter-spacing: 0.32em;
    text-transform: uppercase;
    color: var(--warm-white);
}

.footer__desc {
    font-family: 'Outfit', sans-serif;
    font-size: 0.82rem;
    font-weight: 300;
    line-height: 1.85;
    color: var(--txt);
    max-width: 300px;
    margin: 0 0 1.8rem;
}

/* Réseaux sociaux */
.footer__socials {
    display: flex;
    gap: 0.6rem;
}

.footer__social {
    width: 36px;
    height: 36px;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px solid rgba(201, 169, 110, 0.2);
    color: rgba(242, 237, 228, 0.5);
    text-decoration: none;
    transition: border-color 0.3s, color 0.3s, background 0.3s;
}

.footer__social:hover {
    border-color: var(--gold);
    color: var(--gold);
    background: rgba(201, 169, 110, 0.06);
}

/* ── Titre de colonne ───────────────────────────────── */
.footer__col-title {
    font-family: 'Outfit', sans-serif;
    font-size: 0.62rem;
    font-weight: 600;
    letter-spacing: 0.32em;
    text-transform: uppercase;
    color: var(--gold);
    margin: 0 0 1.4rem;
}

/* ── Navigation ─────────────────────────────────────── */
.footer__nav {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 0.7rem;
}

.footer__nav-link {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    font-family: 'Outfit', sans-serif;
    font-size: 0.82rem;
    font-weight: 300;
    color: var(--txt);
    text-decoration: none;
    transition: color 0.3s;
}

/* Tiret doré qui apparaît au hover */
.footer__nav-dash {
    display: block;
    width: 0;
    height: 1px;
    background: var(--gold);
    transition: width 0.35s cubic-bezier(0.16, 1, 0.3, 1);
    flex-shrink: 0;
}

.footer__nav-link:hover {
    color: var(--warm-white);
}

.footer__nav-link:hover .footer__nav-dash {
    width: 14px;
}

/* ── Contact ─────────────────────────────────────────── */
.footer__contact-list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 0.9rem;
}

.footer__contact-item {
    display: flex;
    align-items: center;
    gap: 0.8rem;
    font-family: 'Outfit', sans-serif;
    font-size: 0.8rem;
    font-weight: 300;
    color: var(--txt);
    line-height: 1.5;
}

.footer__contact-icon {
    width: 30px;
    height: 30px;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px solid rgba(201, 169, 110, 0.18);
    color: var(--gold);
    border-radius: 0;
    /* carré, cohérent avec le reste du design */
    background: rgba(201, 169, 110, 0.05);
}

/* ── Séparateur ─────────────────────────────────────── */
.footer__sep {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin-bottom: 2rem;
}

.footer__sep-line {
    flex: 1;
    height: 1px;
    background: rgba(201, 169, 110, 0.14);
}

.footer__sep-orn {
    font-size: 0.48rem;
    color: rgba(201, 169, 110, 0.35);
    line-height: 1;
}

/* ── Bas de page ─────────────────────────────────────── */
.footer__bottom {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    flex-wrap: wrap;
}

.footer__copy {
    font-family: 'Outfit', sans-serif;
    font-size: 0.72rem;
    font-weight: 300;
    color: var(--txt-dim);
    margin: 0;
}

.footer__legal {
    display: flex;
    align-items: center;
    gap: 0.8rem;
}

.footer__legal-link {
    font-family: 'Outfit', sans-serif;
    font-size: 0.7rem;
    font-weight: 300;
    color: var(--txt-dim);
    text-decoration: none;
    transition: color 0.3s;
}

.footer__legal-link:hover {
    color: var(--gold);
}

.footer__legal-dot {
    color: rgba(242, 237, 228, 0.18);
    font-size: 0.7rem;
}

/* ─── Responsive ─────────────────────────────────────── */
@media (max-width: 900px) {
    .footer__grid {
        grid-template-columns: 1fr 1fr;
        gap: 3rem;
    }

    .footer__col--brand {
        grid-column: 1 / -1;
    }

    .footer__inner {
        padding: 4rem 2.5rem 2.5rem;
    }
}

@media (max-width: 600px) {
    .footer__grid {
        grid-template-columns: 1fr;
        gap: 2.5rem;
    }

    .footer__inner {
        padding: 3.5rem 1.8rem 2rem;
    }

    .footer__bottom {
        flex-direction: column;
        align-items: flex-start;
        gap: 0.8rem;
    }
}
</style>