<template>
  <div class="iq">

    <section class="iq__hero">
      <div class="iq__hero-bg" />
      <div class="iq__hero-overlay" />
      <div class="iq__hero-body" ref="heroBodyRef">
        <span class="iq__hero-eyebrow">Contact</span>
        <h1 class="iq__hero-title">Faire une demande</h1>
        <p class="iq__hero-sub">
          Notre équipe vous répond sous 24h ouvrées.
        </p>
      </div>
      <div class="iq__hero-scroll" aria-hidden="true">
        <div class="iq__hero-scroll-line" />
      </div>
    </section>

    <div class="iq__body" ref="bodyRef">

      <aside class="iq__aside" ref="asideRef">

        <div class="iq__aside-inner">
          <span class="eyebrow">Pourquoi nous contacter ?</span>
          <h2 class="iq__aside-title">
            Un interlocuteur dédié<br />pour chaque demande
          </h2>
          <p class="iq__aside-text">
            Que vous souhaitiez obtenir des informations sur nos complexes,
            planifier une visite ou formaliser une réservation, notre équipe
            est disponible pour vous accompagner à chaque étape.
          </p>

          <div class="iq__contacts">
            <div class="iq__contact-item" v-for="c in CONTACT_INFO" :key="c.label">
              <div class="iq__contact-icon">
                <component :is="c.icon" />
              </div>
              <div>
                <span class="iq__contact-label">{{ c.label }}</span>
                <span class="iq__contact-val">{{ c.value }}</span>
              </div>
            </div>
          </div>

          <!-- Délimiteur décoratif bas -->
          <div class="iq__aside-sep">
            <span /><span class="iq__sep-orn">✦</span><span />
          </div>

          <p class="iq__aside-note">
            Toutes les informations transmises restent strictement confidentielles
            et ne sont utilisées qu'aux fins de traitement de votre demande.
          </p>
        </div>

      </aside>

      <!-- ── FORMULAIRE ──────────────────────────────────────── -->
      <main class="iq__form-wrap" ref="formWrapRef">

        <!-- ══ ÉTAT SUCCÈS ══════════════════════════════════════ -->
        <Transition name="success-pop">
          <div v-if="formState === 'success'" class="iq__success">
            <div class="iq__success-icon">
              <!-- Check animé SVG -->
              <svg class="iq__check-svg" viewBox="0 0 52 52" fill="none">
                <circle class="iq__check-circle" cx="26" cy="26" r="25" />
                <polyline class="iq__check-mark" points="14,27 22,35 38,18" />
              </svg>
            </div>
            <h3 class="iq__success-title">Demande envoyée</h3>
            <p class="iq__success-text">
              Merci <strong>{{ form.fullName }}</strong>. Votre demande a bien été reçue.
              Notre équipe vous contactera sous 24h ouvrées à
              <strong>{{ form.email }}</strong>.
            </p>
            <button class="gold-btn" @click="resetForm">
              Faire une nouvelle demande
            </button>
          </div>
        </Transition>

        <!-- ══ FORMULAIRE ════════════════════════════════════════ -->
        <form v-if="formState !== 'success'" class="iq__form" @submit.prevent="submitForm" novalidate>
          <div class="iq__form-header">
            <span class="eyebrow">Votre demande</span>
            <p class="iq__form-note">
              Les champs marqués <span class="iq__required-star">*</span> sont obligatoires.
            </p>
          </div>

          <!-- ── TYPE DE DEMANDE ──────────────────────────────── -->
          <fieldset class="iq__fieldset">
            <legend class="iq__legend">Type de demande <span class="iq__required-star">*</span></legend>
            <div class="iq__type-grid">
              <label v-for="type in INQUIRY_TYPES" :key="type.value" class="iq__type-card"
                :class="{ 'iq__type-card--active': form.inquiryType === type.value }">
                <input type="radio" :value="type.value" v-model="form.inquiryType" class="iq__sr-only" />
                <component :is="type.icon" class="iq__type-icon" />
                <span class="iq__type-label">{{ type.label }}</span>
              </label>
            </div>
            <p v-if="errors.inquiryType" class="iq__error">{{ errors.inquiryType }}</p>
          </fieldset>

          <!-- ── IDENTITÉ ────────────────────────────────────── -->
          <div class="iq__row">
            <div class="iq__field" :class="{ 'iq__field--error': errors.fullName }">
              <label class="iq__label" for="fullName">
                Nom complet <span class="iq__required-star">*</span>
              </label>
              <div class="iq__input-wrap">
                <input id="fullName" v-model="form.fullName" type="text" class="iq__input" placeholder="Jean Dupont"
                  autocomplete="name" @blur="validateField('fullName')" />
                <div class="iq__input-line" />
              </div>
              <p v-if="errors.fullName" class="iq__error">{{ errors.fullName }}</p>
            </div>

            <div class="iq__field" :class="{ 'iq__field--error': errors.phone }">
              <label class="iq__label" for="phone">
                Téléphone <span class="iq__required-star">*</span>
              </label>
              <div class="iq__input-wrap">
                <input id="phone" v-model="form.phone" type="tel" class="iq__input" placeholder="+237 6XX XXX XXX"
                  autocomplete="tel" @blur="validateField('phone')" />
                <div class="iq__input-line" />
              </div>
              <p v-if="errors.phone" class="iq__error">{{ errors.phone }}</p>
            </div>
          </div>

          <!-- ── EMAIL ─────────────────────────────────────────── -->
          <div class="iq__field" :class="{ 'iq__field--error': errors.email }">
            <label class="iq__label" for="email">
              Adresse email <span class="iq__required-star">*</span>
            </label>
            <div class="iq__input-wrap">
              <input id="email" v-model="form.email" type="email" class="iq__input" placeholder="jean.dupont@email.com"
                autocomplete="email" @blur="validateField('email')" />
              <div class="iq__input-line" />
            </div>
            <p v-if="errors.email" class="iq__error">{{ errors.email }}</p>
          </div>

          <!-- ── COMPLEXE (optionnel) ────────────────────────── -->
          <div class="iq__row">
            <div class="iq__field">
              <label class="iq__label" for="complexId">
                Complexe concerné
                <span class="iq__optional">(optionnel)</span>
              </label>
              <div class="iq__select-wrap">
                <select id="complexId" v-model="form.complexId" class="iq__select" @change="onComplexChange"
                  :disabled="isLoadingComplexes">
                  <option :value="null">— Aucun complexe sélectionné —</option>
                  <option v-for="c in complexOptions" :key="c.id" :value="c.id">
                    {{ c.name }}
                  </option>
                </select>
                <svg class="iq__select-chevron" width="10" height="6" viewBox="0 0 10 6" fill="none">
                  <polyline points="1,1 5,5 9,1" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"
                    stroke-linejoin="round" />
                </svg>
              </div>
            </div>

            <!-- Résidence (visible seulement si complexe sélectionné) -->
            <Transition name="slide-down">
              <div class="iq__field" v-if="form.complexId">
                <label class="iq__label" for="residenceId">
                  Résidence concernée
                  <span class="iq__optional">(optionnel)</span>
                </label>
                <div class="iq__select-wrap">
                  <select id="residenceId" v-model="form.residenceId" class="iq__select"
                    :disabled="isLoadingResidences || !residenceOptions.length">
                    <option :value="null">— Toutes les résidences —</option>
                    <option v-for="r in residenceOptions" :key="r.id" :value="r.id">
                      {{ r.title }}
                    </option>
                  </select>
                  <svg class="iq__select-chevron" width="10" height="6" viewBox="0 0 10 6" fill="none">
                    <polyline points="1,1 5,5 9,1" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"
                      stroke-linejoin="round" />
                  </svg>
                </div>
                <p v-if="isLoadingResidences" class="iq__hint">Chargement…</p>
                <p v-else-if="!residenceOptions.length" class="iq__hint">
                  Aucune résidence disponible pour ce complexe.
                </p>
              </div>
            </Transition>
          </div>

          <!-- ── MESSAGE ───────────────────────────────────────── -->
          <div class="iq__field" :class="{ 'iq__field--error': errors.message }">
            <label class="iq__label" for="message">
              Votre message <span class="iq__required-star">*</span>
            </label>
            <div class="iq__input-wrap">
              <textarea id="message" v-model="form.message" class="iq__textarea" rows="5"
                placeholder="Décrivez votre demande avec le plus de détails possible…"
                @blur="validateField('message')" />
              <div class="iq__input-line" />
            </div>
            <p v-if="errors.message" class="iq__error">{{ errors.message }}</p>
          </div>

          <!-- ── NOTES (optionnel) ──────────────────────────── -->
          <div class="iq__field">
            <label class="iq__label" for="notes">
              Informations complémentaires
              <span class="iq__optional">(optionnel)</span>
            </label>
            <div class="iq__input-wrap">
              <textarea id="notes" v-model="form.notes" class="iq__textarea iq__textarea--sm" rows="3"
                placeholder="Disponibilités, budget, préférences particulières…" />
              <div class="iq__input-line" />
            </div>
          </div>

          <!-- ── ERREUR GLOBALE ─────────────────────────────── -->
          <Transition name="fade">
            <div v-if="globalError" class="iq__global-error">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <circle cx="7" cy="7" r="6" stroke="currentColor" stroke-width="1.3" />
                <line x1="7" y1="4" x2="7" y2="7.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
                <circle cx="7" cy="10" r="0.8" fill="currentColor" />
              </svg>
              {{ globalError }}
            </div>
          </Transition>

          <!-- ── BOUTON SUBMIT ──────────────────────────────── -->
          <button type="submit" class="iq__submit" :class="{ 'iq__submit--loading': formState === 'submitting' }"
            :disabled="formState === 'submitting'">
            <span v-if="formState !== 'submitting'" class="iq__submit-label">
              Envoyer la demande
              <svg width="18" height="8" viewBox="0 0 18 8" fill="none">
                <line x1="0" y1="4" x2="14" y2="4" stroke="currentColor" stroke-width="1.2" />
                <polyline points="11,1 15,4 11,7" fill="none" stroke="currentColor" stroke-width="1.2" />
              </svg>
            </span>
            <span v-else class="iq__spinner" aria-label="Envoi en cours…" />
          </button>

        </form>
      </main>

    </div>
  </div>
</template>


<script setup lang="ts">
import { reactive, ref, onMounted } from 'vue'
import { createInquiry, getComplexOptions, getResidenceOptions } from '../features/inquiry/api'
import type { ComplexOption, CreateInquiryDto, ResidenceOption } from '../features/inquiry/types'

// ─── État du formulaire ────────────────────────────────────────────────────────
type FormState = 'idle' | 'submitting' | 'success' | 'error'

const formState = ref<FormState>('idle')
const globalError = ref<string | null>(null)

/** Valeurs du formulaire */
const form = reactive<CreateInquiryDto & { notes: string }>({
  fullName: '',
  email: '',
  phone: '',
  message: '',
  notes: '',
  inquiryType: 'INFORMATION',
  complexId: null,
  residenceId: null,
})

/** Erreurs de validation par champ */
const errors = reactive<Record<string, string>>({})

// ─── Selects dynamiques ───────────────────────────────────────────────────────
const complexOptions = ref<ComplexOption[]>([])
const residenceOptions = ref<ResidenceOption[]>([])
const isLoadingComplexes = ref(false)
const isLoadingResidences = ref(false)

// ─── Validation ───────────────────────────────────────────────────────────────
const VALIDATORS: Record<string, (v: string) => string | null> = {
  fullName: v => !v.trim() ? 'Le nom complet est obligatoire.' : null,
  email: v => !v.trim() ? 'L\'email est obligatoire.'
    : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? 'Email invalide.'
      : null,
  phone: v => !v.trim() ? 'Le téléphone est obligatoire.' : null,
  message: v => !v.trim() ? 'Le message est obligatoire.'
    : v.trim().length < 20 ? 'Merci de détailler votre message (20 car. min.).'
      : null,
}

function validateField(field: string) {
  const val = (form as any)[field] ?? ''
  const err = VALIDATORS[field]?.(val)
  if (err) errors[field] = err
  else delete errors[field]
}

function validateAll(): boolean {
  Object.keys(VALIDATORS).forEach(validateField)
  return Object.keys(errors).length === 0
}

// ─── Gestion du select complexe ────────────────────────────────────────────────
async function onComplexChange() {
  // Réinitialiser la résidence quand le complexe change
  form.residenceId = null
  residenceOptions.value = []

  if (!form.complexId) return

  try {
    isLoadingResidences.value = true
    residenceOptions.value = await getResidenceOptions(form.complexId)
  } catch {
    // Non bloquant — la résidence est optionnelle
  } finally {
    isLoadingResidences.value = false
  }
}

// ─── Soumission ───────────────────────────────────────────────────────────────
async function submitForm() {
  globalError.value = null
  if (!validateAll()) return   // Arrêt si validation échoue

  formState.value = 'submitting'

  try {
    await createInquiry({
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      message: form.message.trim(),
      notes: form.notes?.trim() || null,
      inquiryType: form.inquiryType,
      complexId: form.complexId || null,
      residenceId: form.residenceId || null,
    })
    formState.value = 'success'
  } catch (e: any) {
    formState.value = 'error'
    globalError.value =
      e?.message?.includes('400')
        ? 'Données invalides. Vérifiez les champs et réessayez.'
        : 'Une erreur est survenue. Veuillez réessayer dans quelques instants.'
    formState.value = 'idle'
  }
}

/** Réinitialiser complètement le formulaire après succès */
function resetForm() {
  Object.assign(form, {
    fullName: '', email: '', phone: '', message: '',
    notes: '', inquiryType: 'INFORMATION',
    complexId: null, residenceId: null,
  })
  Object.keys(errors).forEach(k => delete errors[k])
  globalError.value = null
  formState.value = 'idle'
}

// ─── Chargement initial ───────────────────────────────────────────────────────
onMounted(async () => {
  try {
    isLoadingComplexes.value = true
    complexOptions.value = await getComplexOptions()
  } catch {
    // Non bloquant
  } finally {
    isLoadingComplexes.value = false
  }
})
</script>


<!-- Composants SVG & données statiques dans un second script -->
<script lang="ts">
import { h } from 'vue'
// ── Icônes inline ──────────────────────────────────────────────────────────────
const IconInfo = {
  render() {
    return h('svg', {
      width: '18',
      height: '18',
      viewBox: '0 0 18 18',
      fill: 'none',
    }, [
      h('circle', {
        cx: '9',
        cy: '9',
        r: '8',
        stroke: 'currentColor',
        'stroke-width': '1.3',
      }),
      h('line', {
        x1: '9',
        y1: '8',
        x2: '9',
        y2: '13',
        stroke: 'currentColor',
        'stroke-width': '1.5',
        'stroke-linecap': 'round',
      }),
      h('circle', {
        cx: '9',
        cy: '5.5',
        r: '0.9',
        fill: 'currentColor',
      }),
    ])
  }
}
const IconVisit = {
  render() {
    return h('svg', {
      width: '18',
      height: '18',
      viewBox: '0 0 18 18',
      fill: 'none',
    }, [
      h('rect', {
        x: '2',
        y: '4',
        width: '14',
        height: '12',
        rx: '1',
        stroke: 'currentColor',
        'stroke-width': '1.3',
      }),
      h('line', {
        x1: '6',
        y1: '2',
        x2: '6',
        y2: '6',
        stroke: 'currentColor',
        'stroke-width': '1.3',
        'stroke-linecap': 'round',
      }),
      h('line', {
        x1: '12',
        y1: '2',
        x2: '12',
        y2: '6',
        stroke: 'currentColor',
        'stroke-width': '1.3',
        'stroke-linecap': 'round',
      }),
      h('line', {
        x1: '2',
        y1: '8',
        x2: '16',
        y2: '8',
        stroke: 'currentColor',
        'stroke-width': '1.3',
      }),
    ])
  }
}
const IconReservation = {
  render() {
    return h('svg', {
      width: '18',
      height: '18',
      viewBox: '0 0 18 18',
      fill: 'none',
    }, [
      h('path', {
        d: 'M9 2l1.8 3.6L15 6.3l-3 2.9.7 4.1L9 11.3l-3.7 2 .7-4.1L3 6.3l4.2-.7L9 2z',
        stroke: 'currentColor',
        'stroke-width': '1.3',
        fill: 'none',
        'stroke-linejoin': 'round',
      }),
    ])
  }
}
const IconPartnership = {
  render() {
    return h('svg', {
      width: '18',
      height: '18',
      viewBox: '0 0 18 18',
      fill: 'none',
    }, [
      h('path', {
        d: 'M2 9c0-1.1.9-2 2-2h10a2 2 0 012 2v5a2 2 0 01-2 2H4a2 2 0 01-2-2V9z',
        stroke: 'currentColor',
        'stroke-width': '1.3',
      }),
      h('path', {
        d: 'M6 7V5a3 3 0 016 0v2',
        stroke: 'currentColor',
        'stroke-width': '1.3',
        'stroke-linecap': 'round',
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
    }, [
      h('path', {
        d: 'M13 10.33l-2.5-1.08a1 1 0 00-1.17.29l-1.1 1.34A10.06 10.06 0 013.11 5.77l1.34-1.1A1 1 0 004.74 3.5L3.67 1C3.46.5 2.91.23 2.4.38L.9.8A1 1 0 000 1.78C0 8.56 5.44 14 12.22 14a1 1 0 00.98-.9l.42-1.5A1 1 0 0013 10.33z',
        fill: 'currentColor',
        opacity: '.8',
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
const IconPin = {
  render() {
    return h('svg', {
      width: '12',
      height: '15',
      viewBox: '0 0 12 15',
      fill: 'none',
    }, [
      h('path', {
        d: 'M6 0C2.69 0 0 2.69 0 6c0 4.5 6 9 6 9s6-4.5 6-9c0-3.31-2.69-6-6-6z',
        stroke: 'currentColor',
        'stroke-width': '1.2',
        fill: 'none',
      }),
      h('circle', {
        cx: '6',
        cy: '6',
        r: '1.8',
        stroke: 'currentColor',
        'stroke-width': '1.2',
        fill: 'none',
      }),
    ])
  }
}

// ── Données statiques ──────────────────────────────────────────────────────────
export const INQUIRY_TYPES = [
  { value: 'INFORMATION', label: 'Information', icon: IconInfo },
  { value: 'VISITE', label: 'Visite', icon: IconVisit },
  { value: 'RESERVATION', label: 'Réservation', icon: IconReservation },
  { value: 'PARTENARIAT', label: 'Partenariat', icon: IconPartnership },
  { value: 'ACHAT', label: 'Achat', icon: IconPin },
]

export const CONTACT_INFO = [
  { label: 'Téléphone', value: '+90 533 866 35 21', icon: IconPhone },
  { label: 'Email', value: 'devrimcaesar@gmail.com', icon: IconMail },
  { label: 'Adresse', value: 'Turquie, Turquie', icon: IconPin },
]

</script>


<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Outfit:wght@300;400;500;600&display=swap');

/* ─── Variables ─────────────────────────────────────────────────────────────── */
.iq {
  --gold: #C9A96E;
  --gold-lt: #E2C99A;
  --gold-dim: rgba(201, 169, 110, 0.22);
  --obsidian: #070707;
  --tabac: #0D0A07;
  --cream: #F5F0E8;
  --ink: #1A1612;
  --ink-60: rgba(26, 22, 18, 0.60);
  --ink-28: rgba(26, 22, 18, 0.28);
  --red: rgba(180, 60, 60, 0.85);
  --ease: cubic-bezier(0.16, 1, 0.3, 1);

  background: var(--cream);
  min-height: 100vh;
}

/* ────────────────────────────────────────────────────────
   EYEBROW (utilitaire)
──────────────────────────────────────────────────────── */
.eyebrow {
  display: inline-block;
  font-family: 'Outfit', sans-serif;
  font-size: 0.64rem;
  font-weight: 600;
  letter-spacing: 0.34em;
  text-transform: uppercase;
  color: var(--gold);
  margin-bottom: 0.8rem;
}

/* ════════════════════════════════════════════════════════════════════════════
   HERO MINIMAL
════════════════════════════════════════════════════════════════════════════ */
.iq__hero {
  position: relative;
  height: 46vh;
  min-height: 340px;
  display: flex;
  align-items: flex-end;
  overflow: hidden;
}

.iq__hero-bg {
  position: absolute;
  inset: 0;
  /* Image de fond — remplacer par une vraie image si disponible */
  background:
    radial-gradient(ellipse at 30% 60%, rgba(201, 169, 110, 0.08) 0%, transparent 55%),
    linear-gradient(135deg, #0D0A07 0%, #1a1208 50%, #0D0A07 100%);
}

/* Motif diagonal discret */
.iq__hero-bg::after {
  content: '';
  position: absolute;
  inset: 0;
  opacity: 0.02;
  background-image: repeating-linear-gradient(-45deg, var(--gold) 0px, var(--gold) 0.5px, transparent 0.5px, transparent 28px);
}

.iq__hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(13, 10, 7, 0.6) 0%, transparent 60%);
}

.iq__hero-body {
  position: relative;
  z-index: 2;
  padding: 0 5rem 3.5rem;
  color: #fff;
}

.iq__hero-eyebrow {
  display: inline-block;
  font-family: 'Outfit', sans-serif;
  font-size: 0.65rem;
  font-weight: 600;
  letter-spacing: 0.34em;
  text-transform: uppercase;
  color: var(--gold);
  margin-bottom: 0.7rem;
}

.iq__hero-title {
  font-family: 'Playfair Display', serif;
  font-size: clamp(2.2rem, 5vw, 4.5rem);
  font-weight: 700;
  line-height: 1.05;
  color: #fff;
  margin: 0 0 0.7rem;
}

.iq__hero-sub {
  font-family: 'Outfit', sans-serif;
  font-size: 0.88rem;
  font-weight: 300;
  line-height: 1.7;
  color: rgba(255, 255, 255, 0.62);
  margin: 0;
}

.iq__hero-scroll {
  position: absolute;
  bottom: 1.8rem;
  right: 3rem;
  z-index: 2;
}

.iq__hero-scroll-line {
  width: 1px;
  height: 50px;
  background: linear-gradient(to bottom, transparent, rgba(201, 169, 110, 0.5));
  animation: scrollPulse 2s ease-in-out infinite;
}

@keyframes scrollPulse {

  0%,
  100% {
    opacity: 0.4;
  }

  50% {
    opacity: 1;
  }
}

/* ════════════════════════════════════════════════════════════════════════════
   CORPS — 2 colonnes
════════════════════════════════════════════════════════════════════════════ */
.iq__body {
  display: grid;
  grid-template-columns: 0.85fr 1.15fr;
  gap: 0;
  min-height: 60vh;
}

/* ════════════════════════════════════════════════════════════════════════════
   ASIDE — panneau gauche
════════════════════════════════════════════════════════════════════════════ */
.iq__aside {
  background: var(--tabac);
  padding: 4.5rem 3.5rem;
  position: sticky;
  top: 0;
  height: fit-content;
  /* Grain */
  position: relative;
}

.iq__aside::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 0;
  opacity: 0.038;
  pointer-events: none;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  background-size: 200px;
}

.iq__aside-inner {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 0;
}

/* Override eyebrow couleur sur fond tabac */
.iq__aside .eyebrow {
  color: rgba(201, 169, 110, 0.75);
}

.iq__aside-title {
  font-family: 'Playfair Display', serif;
  font-size: clamp(1.5rem, 2.2vw, 2rem);
  font-weight: 700;
  line-height: 1.18;
  color: #EDE8E0;
  margin: 0 0 1.4rem;
}

.iq__aside-text {
  font-family: 'Outfit', sans-serif;
  font-size: 0.84rem;
  font-weight: 300;
  line-height: 1.85;
  color: rgba(237, 232, 224, 0.62);
  margin: 0 0 2.5rem;
}

/* Contacts */
.iq__contacts {
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
  margin-bottom: 2.5rem;
}

.iq__contact-item {
  display: flex;
  align-items: center;
  gap: 0.9rem;
}

.iq__contact-icon {
  width: 32px;
  height: 32px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(201, 169, 110, 0.2);
  background: rgba(201, 169, 110, 0.05);
  color: var(--gold);
}

.iq__contact-label {
  display: block;
  font-family: 'Outfit', sans-serif;
  font-size: 0.6rem;
  font-weight: 600;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: rgba(201, 169, 110, 0.55);
  margin-bottom: 0.1rem;
}

.iq__contact-val {
  display: block;
  font-family: 'Outfit', sans-serif;
  font-size: 0.8rem;
  font-weight: 300;
  color: rgba(237, 232, 224, 0.75);
}

/* Séparateur */
.iq__aside-sep {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  margin-bottom: 1.4rem;
}

.iq__aside-sep span:first-child,
.iq__aside-sep span:last-child {
  flex: 1;
  height: 1px;
  background: rgba(201, 169, 110, 0.15);
}

.iq__sep-orn {
  font-size: 0.45rem;
  color: rgba(201, 169, 110, 0.3);
}

.iq__aside-note {
  font-family: 'Outfit', sans-serif;
  font-size: 0.72rem;
  font-weight: 300;
  line-height: 1.75;
  color: rgba(237, 232, 224, 0.35);
  margin: 0;
  font-style: italic;
}

/* ════════════════════════════════════════════════════════════════════════════
   FORMULAIRE — panneau droit
════════════════════════════════════════════════════════════════════════════ */
.iq__form-wrap {
  padding: 4.5rem 4.5rem 5rem 4rem;
  background: var(--cream);
}

.iq__form-header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: 2.5rem;
  gap: 1rem;
  flex-wrap: wrap;
}

.iq__form-note {
  font-family: 'Outfit', sans-serif;
  font-size: 0.72rem;
  font-weight: 300;
  color: var(--ink-60);
  margin: 0;
}

.iq__required-star {
  color: var(--gold);
}

.iq__optional {
  font-size: 0.68rem;
  font-weight: 300;
  color: var(--ink-60);
  margin-left: 0.3rem;
}

/* ── Type de demande ────────────────────────────────────────────────────────── */
.iq__fieldset {
  border: none;
  padding: 0;
  margin: 0 0 2.5rem;
}

.iq__legend {
  font-family: 'Outfit', sans-serif;
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--ink-60);
  margin-bottom: 1rem;
  display: block;
}

.iq__type-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

.iq__type-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  padding: 1.1rem 0.6rem;
  background: #fff;
  border: 1px solid rgba(26, 22, 18, 0.1);
  cursor: pointer;
  transition: border-color 0.3s, background 0.3s, color 0.3s;
  color: var(--ink-60);
}

.iq__type-card:hover {
  border-color: var(--gold-dim);
  color: var(--ink);
}

.iq__type-card--active {
  border-color: var(--gold);
  background: rgba(201, 169, 110, 0.06);
  color: var(--gold);
}

.iq__type-icon {
  width: 18px;
  height: 18px;
}

.iq__type-label {
  font-family: 'Outfit', sans-serif;
  font-size: 0.68rem;
  font-weight: 500;
  letter-spacing: 0.06em;
  text-align: center;
}

.iq__sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
}

/* ── Champs texte ────────────────────────────────────────────────────────────── */
.iq__row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin-bottom: 1.8rem;
}

.iq__field {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  margin-bottom: 1.8rem;
}

.iq__field:last-of-type {
  margin-bottom: 0;
}

.iq__label {
  font-family: 'Outfit', sans-serif;
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ink-60);
}

/* Input avec bordure inférieure animée */
.iq__input-wrap {
  position: relative;
}

.iq__input,
.iq__textarea {
  width: 100%;
  padding: 0.75rem 0;
  background: transparent;
  border: none;
  border-bottom: 1px solid rgba(26, 22, 18, 0.2);
  outline: none;
  resize: none;
  font-family: 'Outfit', sans-serif;
  font-size: 0.9rem;
  font-weight: 300;
  color: var(--ink);
  transition: border-color 0.3s;
  box-sizing: border-box;
}

.iq__input::placeholder,
.iq__textarea::placeholder {
  color: rgba(26, 22, 18, 0.28);
}

.iq__input:focus,
.iq__textarea:focus {
  border-bottom-color: var(--gold);
}

/* Ligne or animée au focus */
.iq__input-line {
  position: absolute;
  bottom: 0;
  left: 0;
  height: 1.5px;
  width: 0;
  background: var(--gold);
  transition: width 0.4s var(--ease);
  pointer-events: none;
}

.iq__input:focus+.iq__input-line,
.iq__textarea:focus+.iq__input-line {
  width: 100%;
}

.iq__textarea--sm {
  min-height: 80px;
}

/* Erreur champ */
.iq__field--error .iq__input,
.iq__field--error .iq__textarea {
  border-bottom-color: var(--red);
}

.iq__error {
  font-family: 'Outfit', sans-serif;
  font-size: 0.7rem;
  font-weight: 400;
  color: var(--red);
  margin: 0;
}

.iq__hint {
  font-family: 'Outfit', sans-serif;
  font-size: 0.7rem;
  font-weight: 300;
  color: var(--ink-60);
  margin: 0.25rem 0 0;
}

/* Select */
.iq__select-wrap {
  position: relative;
}

.iq__select {
  width: 100%;
  padding: 0.75rem 2rem 0.75rem 0;
  background: transparent;
  border: none;
  border-bottom: 1px solid rgba(26, 22, 18, 0.2);
  outline: none;
  appearance: none;
  -webkit-appearance: none;
  font-family: 'Outfit', sans-serif;
  font-size: 0.9rem;
  font-weight: 300;
  color: var(--ink);
  cursor: pointer;
  transition: border-color 0.3s;
}

.iq__select:focus {
  border-bottom-color: var(--gold);
}

.iq__select:disabled {
  opacity: 0.5;
  cursor: default;
}

.iq__select-chevron {
  position: absolute;
  right: 0.2rem;
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
  color: var(--ink-60);
}

/* ── Erreur globale ───────────────────────────────────────────────────────────── */
.iq__global-error {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  background: rgba(180, 60, 60, 0.07);
  border: 1px solid rgba(180, 60, 60, 0.25);
  padding: 0.8rem 1rem;
  font-family: 'Outfit', sans-serif;
  font-size: 0.8rem;
  font-weight: 400;
  color: var(--red);
  margin-bottom: 1.5rem;
}

/* ── Submit ────────────────────────────────────────────────────────────────────── */
.iq__submit {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.9rem;
  width: 100%;
  padding: 1rem 2rem;
  background: var(--tabac);
  color: var(--gold-lt);
  border: 1px solid rgba(201, 169, 110, 0.3);
  font-family: 'Outfit', sans-serif;
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  cursor: pointer;
  margin-top: 2.5rem;
  transition: background 0.35s, border-color 0.35s, color 0.35s;
  position: relative;
  overflow: hidden;
}

.iq__submit::before {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--gold);
  transform: translateX(-100%);
  transition: transform 0.45s var(--ease);
  z-index: 0;
}

.iq__submit:hover:not(:disabled) {
  color: var(--tabac);
  border-color: var(--gold);
}

.iq__submit:hover:not(:disabled)::before {
  transform: translateX(0);
}

.iq__submit-label {
  display: flex;
  align-items: center;
  gap: 0.9rem;
  position: relative;
  z-index: 1;
}

.iq__submit-label svg {
  transition: transform 0.35s var(--ease);
}

.iq__submit:hover .iq__submit-label svg {
  transform: translateX(5px);
}

.iq__submit:disabled {
  opacity: 0.65;
  cursor: default;
}

/* Spinner dans le bouton */
.iq__spinner {
  display: block;
  width: 18px;
  height: 18px;
  border: 1.5px solid rgba(201, 169, 110, 0.3);
  border-top-color: var(--gold);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
  position: relative;
  z-index: 1;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* ════════════════════════════════════════════════════════════════════════════
   ÉTAT SUCCÈS
════════════════════════════════════════════════════════════════════════════ */
.iq__success {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  gap: 1.4rem;
  padding: 3rem 2rem;
  min-height: 400px;
}

.iq__success-icon {
  margin-bottom: 0.5rem;
}

/* Check animé SVG */
.iq__check-svg {
  width: 64px;
  height: 64px;
}

.iq__check-circle {
  stroke: var(--gold);
  stroke-width: 1.5;
  fill: none;
  stroke-dasharray: 157;
  stroke-dashoffset: 157;
  animation: circleIn 0.6s var(--ease) forwards;
}

.iq__check-mark {
  stroke: var(--gold);
  stroke-width: 2;
  fill: none;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 36;
  stroke-dashoffset: 36;
  animation: checkIn 0.45s ease forwards 0.55s;
}

@keyframes circleIn {
  to {
    stroke-dashoffset: 0;
  }
}

@keyframes checkIn {
  to {
    stroke-dashoffset: 0;
  }
}

.iq__success-title {
  font-family: 'Playfair Display', serif;
  font-size: 1.8rem;
  font-weight: 700;
  color: var(--ink);
  margin: 0;
}

.iq__success-text {
  font-family: 'Outfit', sans-serif;
  font-size: 0.88rem;
  font-weight: 300;
  line-height: 1.8;
  color: var(--ink-60);
  margin: 0;
  max-width: 380px;
}

.iq__success-text strong {
  font-weight: 500;
  color: var(--ink);
}

/* Bouton réinitialiser */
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
  cursor: pointer;
  margin-top: 0.5rem;
  transition: background 0.3s;
}

.gold-btn:hover {
  background: var(--gold-lt);
}

/* ════════════════════════════════════════════════════════════════════════════
   TRANSITIONS
════════════════════════════════════════════════════════════════════════════ */
.success-pop-enter-active {
  transition: opacity 0.5s ease, transform 0.5s var(--ease);
}

.success-pop-enter-from {
  opacity: 0;
  transform: scale(0.96) translateY(16px);
}

.slide-down-enter-active {
  transition: opacity 0.4s ease, transform 0.4s var(--ease);
}

.slide-down-leave-active {
  transition: opacity 0.2s ease;
}

.slide-down-enter-from {
  opacity: 0;
  transform: translateY(-10px);
}

.slide-down-leave-to {
  opacity: 0;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.35s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* ════════════════════════════════════════════════════════════════════════════
   RESPONSIVE
════════════════════════════════════════════════════════════════════════════ */
@media (max-width: 1024px) {
  .iq__body {
    grid-template-columns: 1fr;
  }

  .iq__aside {
    position: static;
    height: auto;
  }

  .iq__form-wrap {
    padding: 3.5rem 3rem;
  }

  .iq__type-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .iq__hero-body {
    padding: 0 2rem 3rem;
  }

  .iq__hero-title {
    font-size: clamp(1.8rem, 8vw, 3rem);
  }

  .iq__aside {
    padding: 3.5rem 2rem;
  }

  .iq__form-wrap {
    padding: 3rem 1.8rem 4rem;
  }

  .iq__row {
    grid-template-columns: 1fr;
  }

  .iq__type-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 480px) {
  .iq__form-wrap {
    padding: 2.5rem 1.2rem 3rem;
  }

  .iq__type-grid {
    grid-template-columns: 1fr 1fr;
    gap: 8px;
  }
}
</style>