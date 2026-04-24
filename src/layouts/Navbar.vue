<template>
    <nav class="navbar" :class="{ 'navbar--scrolled': isScrolled }">
        <a href="/">
            <div class="navbar__logo">
                <span class="navbar__logo-text">Devrim Caesar</span>
            </div>
        </a>

        <!-- <div class="navbar__search">
      <button
        class="navbar__search-toggle"
        @click="toggleSearch"
        aria-label="Rechercher"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <circle cx="6.5" cy="6.5" r="5" stroke="currentColor" stroke-width="1.3"/>
          <line x1="10.5" y1="10.5" x2="14.5" y2="14.5"
                stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
        </svg>
      </button>

      <Transition name="search-slide">
        <div v-if="searchOpen" class="navbar__search-field">
          <input
            ref="searchInputRef"
            v-model="searchQuery"
            class="navbar__search-input"
            type="text"
            placeholder="Résidences, commodités…"
            @keydown.escape="closeSearch"
            @keydown.enter="submitSearch"
          />
          <button class="navbar__search-close" @click="closeSearch" aria-label="Fermer">✕</button>
        </div>
      </Transition>
    </div> -->
        <ul class="navbar__links">
            <li><a href="#residences" class="navbar__link">Résidences</a></li>
            <li><a href="#commodites" class="navbar__link">Commodités</a></li>
            <li class="navbar__cta-item">
                <a href="/contact" class="navbar__link navbar__link--cta">
                    Faire une demande
                </a>
            </li>
        </ul>

        <button class="navbar__burger" :class="{ 'is-open': mobileOpen }" @click="mobileOpen = !mobileOpen"
            aria-label="Menu">
            <span /><span /><span />
        </button>

        <Transition name="drawer">
            <div v-if="mobileOpen" class="navbar__drawer">
                <div class="navbar__drawer-search">
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                        <circle cx="6.5" cy="6.5" r="5" stroke="currentColor" stroke-width="1.3" />
                        <line x1="10.5" y1="10.5" x2="14.5" y2="14.5" stroke="currentColor" stroke-width="1.3"
                            stroke-linecap="round" />
                    </svg>
                    <input type="text" placeholder="Rechercher…" class="navbar__drawer-search-input" />
                </div>
                <a href="/residences" class="navbar__drawer-link" @click="mobileOpen = false">Résidences</a>
                <a href="#commodites" class="navbar__drawer-link" @click="mobileOpen = false">Commodités</a>
                <a href="#contact" class="navbar__drawer-link navbar__drawer-link--cta" @click="mobileOpen = false">
                    Faire une demande
                </a>
            </div>
        </Transition>

    </nav>
</template>

<script setup lang="ts">
import { ref, nextTick, onMounted, onUnmounted } from 'vue'

const isScrolled = ref(false)
const mobileOpen = ref(false)
const searchOpen = ref(false)
const searchQuery = ref('')
const searchInputRef = ref<HTMLInputElement | null>(null)

function handleScroll() {
    isScrolled.value = window.scrollY > 60
}

async function toggleSearch() {
    searchOpen.value = !searchOpen.value
    if (searchOpen.value) {
        await nextTick()
        searchInputRef.value?.focus()
    }
}

function closeSearch() {
    searchOpen.value = false
    searchQuery.value = ''
}

function submitSearch() {
    if (searchQuery.value.trim()) {
        // TODO : brancher sur votre logique de recherche
        console.log('[Navbar Search]', searchQuery.value)
    }
    closeSearch()
}

onMounted(() => window.addEventListener('scroll', handleScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', handleScroll))
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;600&family=Outfit:wght@300;400;500&display=swap');

:root {
    --gold: #C9A96E;
    --gold-light: #E2C99A;
    --obsidian: #070707;
    --warm-white: #F2EDE4;
}

.navbar {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 100;
    display: flex;
    align-items: center;
    gap: 1.6rem;
    padding: 1.4rem 3.5rem;
    background: linear-gradient(180deg,
            rgba(5, 5, 5, 0.62) 0%,
            rgba(5, 5, 5, 0.0) 100%);
    transition: background 0.5s ease, padding 0.4s ease, backdrop-filter 0.5s ease;
}

/* Scrollé : fond solide + flou */
.navbar--scrolled {
    background: rgba(7, 7, 7, 0.84);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    padding: 1rem 3.5rem;
    border-bottom: 1px solid rgba(201, 169, 110, 0.12);
}

.navbar__logo {
    flex-shrink: 0;
    display: flex;
    align-items: center;
    gap: 0.45rem;
    cursor: pointer;
    filter: drop-shadow(0 2px 8px rgba(0, 0, 0, 0.75));
}

.navbar a {
    text-decoration: none;
}

.navbar__logo-mark {
    color: var(--gold);
    font-size: 0.72rem;
}

.navbar__logo-text {
    font-family: 'fredoka', serif;
    font-size: 1.5rem;
    font-weight: 600;
    letter-spacing: 0.1em;
    color: white;
    text-transform: uppercase;
}

.navbar__search {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    flex: 1;
    max-width: 320px;
}

.navbar__search-toggle {
    flex-shrink: 0;
    background: none;
    border: none;
    cursor: pointer;
    padding: 5px;
    color: rgba(242, 237, 228, 0.8);
    display: flex;
    align-items: center;
    filter: drop-shadow(0 1px 5px rgba(0, 0, 0, 0.6));
    transition: color 0.25s ease;
}

.navbar__search-toggle:hover {
    color: var(--gold);
}

.navbar__search-field {
    display: flex;
    align-items: center;
    gap: 0.3rem;
    flex: 1;
}

.navbar__search-input {
    flex: 1;
    background: rgba(255, 255, 255, 0.07);
    border: none;
    border-bottom: 1px solid rgba(201, 169, 110, 0.5);
    color: var(--warm-white);
    font-family: 'Outfit', sans-serif;
    font-size: 0.76rem;
    letter-spacing: 0.05em;
    padding: 0.3rem 0.5rem;
    outline: none;
    min-width: 0;
    backdrop-filter: blur(4px);
    transition: border-color 0.25s ease;
}

.navbar__search-input::placeholder {
    color: rgba(242, 237, 228, 0.35);
}

.navbar__search-input:focus {
    border-bottom-color: var(--gold);
}

.navbar__search-close {
    flex-shrink: 0;
    background: none;
    border: none;
    color: rgba(242, 237, 228, 0.45);
    font-size: 0.72rem;
    cursor: pointer;
    transition: color 0.25s ease;
    padding: 2px 4px;
}

.navbar__search-close:hover {
    color: var(--warm-white);
}

.search-slide-enter-active {
    transition: opacity 0.3s ease, max-width 0.35s ease;
}

.search-slide-leave-active {
    transition: opacity 0.2s ease, max-width 0.25s ease;
}

.search-slide-enter-from {
    opacity: 0;
    max-width: 0;
}

.search-slide-leave-to {
    opacity: 0;
    max-width: 0;
}

.search-slide-enter-to,
.search-slide-leave-from {
    max-width: 280px;
}

.navbar__links {
    display: flex;
    align-items: center;
    gap: 2.2rem;
    list-style: none;
    margin: 0 0 0 auto;
    padding: 0;
    flex-shrink: 0;
}

.navbar__link {
    font-family: 'Outfit', sans-serif;
    font-size: 0.75rem;
    font-weight: 400;
    letter-spacing: 0.17em;
    text-transform: uppercase;
    color: rgba(242, 237, 228, 0.92);
    text-decoration: none;
    white-space: nowrap;
    position: relative;
    transition: color 0.3s ease;
    text-shadow:
        0 1px 4px rgba(0, 0, 0, 0.8),
        0 2px 14px rgba(0, 0, 0, 0.5);
}

.navbar__link::after {
    content: '';
    position: absolute;
    bottom: -4px;
    left: 0;
    width: 0;
    height: 1px;
    background: var(--gold);
    transition: width 0.35s ease;
}

.navbar__link:hover {
    color: var(--warm-white);
}

.navbar__link:hover::after {
    width: 100%;
}

/* CTA "Faire une demande" */
.navbar__cta-item {
    flex-shrink: 0;
}


.navbar__link--cta {
    /* border: 1px solid rgba(201, 169, 110, 0.6); */
    padding: 0.48rem 1.25rem;
    color: var(--gold-light);
    background-color: rgba(201, 169, 110, 0.8);
    text-shadow: 0 1px 5px rgba(0, 0, 0, 0.65);
    border-radius: 8px;
}

.navbar__link--cta::after {
    display: none;
}

.navbar__link--cta:hover {
    background: white;
    color: var(--obsidian);
    border-color: var(--gold);
    text-shadow: none;
}

/* ── Burger mobile ──────────────────────────────────────────── */
.navbar__burger {
    display: none;
    flex-direction: column;
    gap: 5px;
    background: none;
    border: none;
    cursor: pointer;
    padding: 4px;
    margin-left: auto;
    filter: drop-shadow(0 1px 6px rgba(0, 0, 0, 0.65));
}

.navbar__burger span {
    display: block;
    width: 24px;
    height: 1.5px;
    background: var(--warm-white);
    transition: transform 0.3s ease, opacity 0.3s ease;
}

.navbar__burger.is-open span:nth-child(1) {
    transform: translateY(6.5px) rotate(45deg);
}

.navbar__burger.is-open span:nth-child(2) {
    opacity: 0;
}

.navbar__burger.is-open span:nth-child(3) {
    transform: translateY(-6.5px) rotate(-45deg);
}

/* ── Drawer mobile ──────────────────────────────────────────── */
.navbar__drawer {
    position: fixed;
    top: 0;
    right: 0;
    width: 75vw;
    max-width: 320px;
    height: 100dvh;
    background: rgba(7, 7, 7, 0.96);
    backdrop-filter: blur(24px);
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    padding: 3rem;
    gap: 2.2rem;
    border-left: 1px solid rgba(201, 169, 110, 0.15);
}

.navbar__drawer-search {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    width: 100%;
    border-bottom: 1px solid rgba(201, 169, 110, 0.28);
    padding-bottom: 0.5rem;
    color: rgba(242, 237, 228, 0.45);
}

.navbar__drawer-search-input {
    background: none;
    border: none;
    outline: none;
    color: var(--warm-white);
    font-family: 'Outfit', sans-serif;
    font-size: 0.82rem;
    letter-spacing: 0.05em;
    width: 100%;
}

.navbar__drawer-search-input::placeholder {
    color: rgba(242, 237, 228, 0.32);
}

.navbar__drawer-link {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.85rem;
    font-weight: 300;
    color: var(--warm-white);
    text-decoration: none;
    letter-spacing: 0.03em;
    transition: color 0.3s ease;
}

.navbar__drawer-link:hover {
    color: var(--gold);
}

.navbar__drawer-link--cta {
    font-family: 'Outfit', sans-serif;
    font-size: 0.76rem;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--gold);
    border: 1px solid rgba(201, 169, 110, 0.45);
    padding: 0.7rem 1.5rem;
}

.drawer-enter-active,
.drawer-leave-active {
    transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.drawer-enter-from,
.drawer-leave-to {
    transform: translateX(100%);
}

/* ── Responsive ─────────────────────────────────────────────── */
@media (max-width: 1100px) {

    /* Tablette : on cache la search bar desktop, les liens restent */
    .navbar__search {
        display: none;
    }

    .navbar {
        padding: 1.3rem 2.2rem;
        gap: 1.2rem;
    }

    .navbar--scrolled {
        padding: 1rem 2.2rem;
    }

    .navbar__links {
        gap: 1.6rem;
    }
}

@media (max-width: 768px) {
    .navbar__links {
        display: none;
    }

    .navbar__search {
        display: none;
    }

    .navbar__burger {
        display: flex;
    }

    .navbar {
        padding: 1.1rem 1.6rem;
    }
}
</style>