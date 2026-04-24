<template>
  <div class="admin-layout">
    <AdminSidebar
      active-key="hero-slides"
      @navigate="handleNavigate"
    />

    <main class="admin-main">
      <header class="admin-main__header">
        <div>
          <span class="admin-main__eyebrow">Administration</span>
          <h2 class="admin-main__title">Gestion des Hero Slides</h2>
          <p class="admin-main__subtitle">
            Crée, modifie et supprime les slides affichés sur la page d'accueil.
          </p>
        </div>

        <button class="primary-btn" type="button" @click="openCreateForm">
          <BaseIcon :path="mdiPlus" class="btn-icon" />
          Nouveau slide
        </button>
      </header>

      <section class="admin-help-card">
        <p class="admin-help-card__title">Aide image</p>
        <p class="admin-help-card__text">
          Colle un lien direct d'image dans le champ <strong>Image</strong>.
          Pour Google Drive, colle le lien partagé classique : la page essaiera
          automatiquement de le transformer au bon format.
        </p>
        <code class="admin-help-card__code">
          https://drive.google.com/file/d/FILE_ID/view?usp=sharing
        </code>
      </section>

      <div v-if="errorMessage" class="alert alert--error">{{ errorMessage }}</div>
      <div v-if="successMessage" class="alert alert--success">{{ successMessage }}</div>

      <div class="admin-main__grid">
        <!-- ── Formulaire ───────────────────────────────────────────────── -->
        <section class="admin-card">
          <div class="admin-card__header">
            <h3 class="admin-card__title">
              {{ isEditing ? 'Modifier un slide' : 'Créer un slide' }}
            </h3>
            <button v-if="isEditing" class="ghost-btn" type="button" @click="resetForm">
              Annuler
            </button>
          </div>

          <form class="hero-form" @submit.prevent="handleSubmit">
            <div class="form-group">
              <label class="form-label" for="title">Titre</label>
              <input id="title" v-model="form.title" class="form-input" type="text" required />
            </div>

            <div class="form-group">
              <label class="form-label" for="subtitle">Sous-titre</label>
              <textarea id="subtitle" v-model="form.subtitle" class="form-textarea" rows="4" />
            </div>

            <div class="form-group">
              <label class="form-label" for="imageFile">Image</label>
              <input
                id="imageFile"
                class="form-input"
                type="file"
                accept="image/*"
                @change="handleImageSelected"
              />
              <input
                v-model="form.imagePath"
                class="form-input"
                type="text"
                placeholder="URL générée automatiquement après upload"
                readonly
              />
              <p class="form-help">Choisis une image depuis ton appareil.</p>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label class="form-label" for="ctaLabel">Texte bouton</label>
                <input
                  id="ctaLabel"
                  v-model="form.ctaLabel"
                  class="form-input"
                  type="text"
                  placeholder="Découvrir nos complexes"
                />
              </div>
              <div class="form-group">
                <label class="form-label" for="ctaLink">Lien bouton</label>
                <input
                  id="ctaLink"
                  v-model="form.ctaLink"
                  class="form-input"
                  type="text"
                  placeholder="/complexes"
                />
              </div>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label class="form-label" for="sortOrder">Ordre</label>
                <input
                  id="sortOrder"
                  v-model.number="form.sortOrder"
                  class="form-input"
                  type="number"
                  min="0"
                />
              </div>
              <div class="form-group form-group--checkbox">
                <label class="checkbox">
                  <input v-model="form.isActive" type="checkbox" />
                  <span>Slide actif</span>
                </label>
              </div>
            </div>

            <div class="form-actions">
              <button class="primary-btn" type="submit" :disabled="isSubmitting">
                <BaseIcon :path="isEditing ? mdiContentSave : mdiPlus" class="btn-icon" />
                {{
                  isUploadingImage ? 'Upload image...'
                  : isSubmitting   ? 'En cours...'
                  : isEditing      ? 'Mettre à jour'
                  :                  'Créer'
                }}
              </button>
            </div>
          </form>
        </section>

        <!-- ── Aperçu ──────────────────────────────────────────────────── -->
        <section class="admin-card">
          <div class="admin-card__header">
            <h3 class="admin-card__title">Aperçu</h3>
          </div>

          <div class="hero-preview">
            <div class="hero-preview__image-wrap">
              <img
                v-if="showPreviewImage"
                :src="normalizedPreviewImage"
                alt="Preview"
                class="hero-preview__image"
                @error="previewImageError = true"
                @load="previewImageError = false"
              />
              <div v-else class="hero-preview__placeholder">
                <BaseIcon :path="mdiImageOutline" class="hero-preview__placeholder-icon" />
                <span>{{ previewPlaceholderText }}</span>
              </div>
            </div>

            <div class="hero-preview__content">
              <p class="hero-preview__eyebrow">{{ displaySortOrder }}</p>
              <h3 class="hero-preview__title">{{ form.title || 'Titre du slide' }}</h3>
              <p class="hero-preview__subtitle">{{ form.subtitle || 'Le sous-titre apparaîtra ici.' }}</p>
              <button class="hero-preview__cta" type="button">
                {{ form.ctaLabel || 'Bouton CTA' }}
              </button>
            </div>
          </div>
        </section>
      </div>

      <!-- ── Table des slides ────────────────────────────────────────────── -->
      <section class="admin-card admin-card--full">
        <div class="admin-card__header">
          <h3 class="admin-card__title">Slides existants</h3>
        </div>

        <div v-if="isLoading" class="table-state">Chargement des slides...</div>
        <div v-else-if="!slides.length" class="table-state">Aucun slide pour le moment.</div>

        <div v-else class="slides-table-wrap">
          <table class="slides-table">
            <thead>
              <tr>
                <th>Ordre</th>
                <th>Image</th>
                <th>Titre</th>
                <th>CTA</th>
                <th>Statut</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="slide in orderedSlides" :key="slide.id">
                <td>{{ slide.sortOrder }}</td>
                <td>
                  <img :src="slide.imagePath" :alt="slide.title" class="slides-table__thumb" />
                </td>
                <td>
                  <div class="slides-table__title-cell">
                    <strong>{{ slide.title }}</strong>
                    <span>{{ slide.subtitle || '—' }}</span>
                  </div>
                </td>
                <td>{{ slide.ctaLabel || '—' }}</td>
                <td>
                  <span
                    class="status-badge"
                    :class="slide.isActive ? 'status-badge--active' : 'status-badge--inactive'"
                  >
                    {{ slide.isActive ? 'Actif' : 'Inactif' }}
                  </span>
                </td>
                <td>
                  <div class="table-actions">
                    <button class="icon-btn" type="button" title="Modifier" @click="startEdit(slide)">
                      <BaseIcon :path="mdiPencil" class="icon-btn__icon" />
                    </button>
                    <button
                      class="icon-btn icon-btn--danger"
                      type="button"
                      title="Supprimer"
                      @click="handleDelete(slide.id)"
                    >
                      <BaseIcon :path="mdiDelete" class="icon-btn__icon" />
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { mdiPlus, mdiPencil, mdiDelete, mdiImageOutline, mdiContentSave } from '@mdi/js'

import {
  createHeroSlide,
  deleteHeroSlide,
  getAdminHeroSlides,
  updateHeroSlide,
  uploadHeroSlideImage,
} from '../../features/admins/hero-slides/api'
import type {
  CreateHeroSlidePayload,
  HeroSlide,
  UpdateHeroSlidePayload,
} from '../../features/admins/hero-slides/types'

// ---------------------------------------------------------------------------
// Navigation — brancher sur router.push({ name: key }) ou un état global
// ---------------------------------------------------------------------------
function handleNavigate(key: AdminNavKey) {
  console.log('navigate to:', key)
  // router.push({ name: key })
}

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------
interface HeroSlideFormState {
  title: string
  subtitle: string
  imagePath: string
  ctaLabel: string
  ctaLink: string
  isActive: boolean
  sortOrder: number
}

// ---------------------------------------------------------------------------
// State
// ---------------------------------------------------------------------------
const slides            = ref<HeroSlide[]>([])
const isLoading         = ref(false)
const isSubmitting      = ref(false)
const isEditing         = ref(false)
const editingId         = ref<number | null>(null)
const errorMessage      = ref<string | null>(null)
const successMessage    = ref<string | null>(null)
const previewImageError = ref(false)
const selectedImageFile = ref<File | null>(null)
const isUploadingImage  = ref(false)

const form = ref<HeroSlideFormState>({
  title: '', subtitle: '', imagePath: '',
  ctaLabel: '', ctaLink: '', isActive: true, sortOrder: 0,
})

// ---------------------------------------------------------------------------
// Computed
// ---------------------------------------------------------------------------
const orderedSlides = computed(() =>
  [...slides.value].sort((a, b) => a.sortOrder - b.sortOrder),
)

const normalizedPreviewImage = computed(() =>
  normalizeDriveImageUrl(form.value.imagePath.trim()),
)

const showPreviewImage = computed(() =>
  Boolean(form.value.imagePath.trim()) && !previewImageError.value,
)

const previewPlaceholderText = computed(() => {
  if (!form.value.imagePath.trim()) return "Ajoute un lien image pour afficher l'aperçu"
  if (previewImageError.value)       return 'Lien image invalide ou inaccessible'
  return 'Aperçu image'
})

const displaySortOrder = computed(() => {
  const v = Number(form.value.sortOrder) || 0
  return v < 10 ? `0${v}` : String(v)
})

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
function clearMessages() {
  errorMessage.value   = null
  successMessage.value = null
}

function resetForm() {
  form.value = { title: '', subtitle: '', imagePath: '', ctaLabel: '', ctaLink: '', isActive: true, sortOrder: 0 }
  selectedImageFile.value = null
  isEditing.value         = false
  editingId.value         = null
  previewImageError.value = false
}

function openCreateForm() {
  clearMessages()
  resetForm()
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function normalizeDriveImageUrl(url: string): string {
  const trimmed = url.trim()
  if (!trimmed) return ''
  const m = trimmed.match(/\/file\/d\/([^/]+)/)
  return m?.[1] ? `https://drive.google.com/uc?export=view&id=${m[1]}` : trimmed
}

function handleImageSelected(event: Event) {
  const file = (event.target as HTMLInputElement).files?.[0] || null
  selectedImageFile.value = file
  previewImageError.value = false
  if (file) form.value.imagePath = URL.createObjectURL(file)
}

// ---------------------------------------------------------------------------
// API
// ---------------------------------------------------------------------------
async function loadSlides() {
  try {
    isLoading.value = true
    clearMessages()
    slides.value = await getAdminHeroSlides()
  } catch (e) {
    console.error(e)
    errorMessage.value = 'Impossible de charger les hero slides.'
  } finally {
    isLoading.value = false
  }
}

function startEdit(slide: HeroSlide) {
  clearMessages()
  isEditing.value         = true
  editingId.value         = slide.id
  previewImageError.value = false
  form.value = {
    title:     slide.title,
    subtitle:  slide.subtitle  ?? '',
    imagePath: slide.imagePath,
    ctaLabel:  slide.ctaLabel  ?? '',
    ctaLink:   slide.ctaLink   ?? '',
    isActive:  slide.isActive,
    sortOrder: slide.sortOrder,
  }
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

async function handleSubmit() {
  try {
    isSubmitting.value = true
    clearMessages()

    if (!form.value.title.trim()) {
      errorMessage.value = 'Le titre est obligatoire.'
      return
    }

    let finalImagePath = form.value.imagePath.trim()

    if (selectedImageFile.value) {
      isUploadingImage.value = true
      const res              = await uploadHeroSlideImage(selectedImageFile.value)
      finalImagePath         = form.value.imagePath = res.publicUrl
    }

    const normalizedImagePath = normalizeDriveImageUrl(finalImagePath)
    if (!normalizedImagePath) {
      errorMessage.value = "L'image est obligatoire."
      return
    }

    const base = {
      title:     form.value.title.trim(),
      subtitle:  form.value.subtitle.trim()  || null,
      imagePath: normalizedImagePath,
      ctaLabel:  form.value.ctaLabel.trim()  || null,
      ctaLink:   form.value.ctaLink.trim()   || null,
      isActive:  form.value.isActive,
      sortOrder: Number(form.value.sortOrder) || 0,
    }

    if (isEditing.value && editingId.value !== null) {
      const updated = await updateHeroSlide(editingId.value, base as UpdateHeroSlidePayload)
      slides.value  = slides.value.map((s) => (s.id === updated.id ? updated : s))
      successMessage.value = 'Slide mis à jour avec succès.'
    } else {
      const created = await createHeroSlide(base as CreateHeroSlidePayload)
      slides.value.push(created)
      successMessage.value = 'Slide créé avec succès.'
    }

    resetForm()
    await loadSlides()
  } catch (e) {
    console.error(e)
    errorMessage.value = "Une erreur est survenue lors de l'enregistrement."
  } finally {
    isSubmitting.value     = false
    isUploadingImage.value = false
  }
}

async function handleDelete(id: number) {
  if (!window.confirm('Voulez-vous vraiment supprimer ce slide ?')) return
  try {
    clearMessages()
    await deleteHeroSlide(id)
    slides.value = slides.value.filter((s) => s.id !== id)
    successMessage.value = 'Slide supprimé avec succès.'
    if (editingId.value === id) resetForm()
  } catch (e) {
    console.error(e)
    errorMessage.value = 'Impossible de supprimer ce slide.'
  }
}

// ---------------------------------------------------------------------------
// Lifecycle
// ---------------------------------------------------------------------------
onMounted(loadSlides)
</script>

<style scoped>
/* ═══════════════════════════════════════════════════════════════════════════
   Layout principal
═══════════════════════════════════════════════════════════════════════════ */
.admin-layout {
  display: flex;
  min-height: 100vh;
  background: #f5f6f8;
}

.admin-main {
  flex: 1;
  min-width: 0;
  padding: 36px 32px;
  overflow-y: auto;
}

/* ═══════════════════════════════════════════════════════════════════════════
   Header de page
═══════════════════════════════════════════════════════════════════════════ */
.admin-main__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 24px;
}

.admin-main__eyebrow {
  display: block;
  margin-bottom: 5px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: #c8a96e;
}

.admin-main__title {
  margin: 0 0 6px;
  font-size: 26px;
  font-weight: 700;
  color: #111827;
}

.admin-main__subtitle {
  margin: 0;
  font-size: 14px;
  color: #6b7280;
}

/* ═══════════════════════════════════════════════════════════════════════════
   Carte d'aide
═══════════════════════════════════════════════════════════════════════════ */
.admin-help-card {
  margin-bottom: 24px;
  padding: 16px 18px;
  border-radius: 14px;
  background: #fffbf2;
  border: 1px solid #f0dfa8;
}

.admin-help-card__title {
  margin: 0 0 4px;
  font-size: 13px;
  font-weight: 700;
  color: #92691e;
}

.admin-help-card__text {
  margin: 0 0 8px;
  font-size: 13px;
  color: #78580e;
  line-height: 1.6;
}

.admin-help-card__code {
  display: block;
  padding: 8px 12px;
  border-radius: 8px;
  background: #fef3c7;
  color: #92400e;
  font-size: 12px;
  word-break: break-all;
}

/* ═══════════════════════════════════════════════════════════════════════════
   Alertes
═══════════════════════════════════════════════════════════════════════════ */
.alert {
  margin-bottom: 20px;
  padding: 13px 16px;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 500;
}

.alert--error {
  background: #fef2f2;
  color: #b91c1c;
  border: 1px solid #fecaca;
}

.alert--success {
  background: #f0fdf4;
  color: #15803d;
  border: 1px solid #bbf7d0;
}

/* ═══════════════════════════════════════════════════════════════════════════
   Grille formulaire + aperçu
═══════════════════════════════════════════════════════════════════════════ */
.admin-main__grid {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(320px, 0.85fr);
  gap: 20px;
  margin-bottom: 20px;
}

/* ═══════════════════════════════════════════════════════════════════════════
   Cartes admin
═══════════════════════════════════════════════════════════════════════════ */
.admin-card {
  background: #ffffff;
  border: 1px solid #eaecf0;
  border-radius: 18px;
  padding: 24px;
  box-shadow: 0 1px 4px rgba(15, 23, 42, 0.05);
}

.admin-card--full {
  grid-column: 1 / -1;
  margin-bottom: 0;
}

.admin-card__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 20px;
}

.admin-card__title {
  margin: 0;
  font-size: 16px;
  font-weight: 700;
  color: #111827;
}

/* ═══════════════════════════════════════════════════════════════════════════
   Boutons
═══════════════════════════════════════════════════════════════════════════ */
.primary-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border: none;
  border-radius: 999px;
  background: #111827;
  color: #ffffff;
  padding: 11px 20px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.18s ease, opacity 0.18s ease;
  white-space: nowrap;
}

.primary-btn:hover {
  background: #1f2937;
}

.primary-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn-icon {
  width: 18px;
  height: 18px;
  flex-shrink: 0;
}

.ghost-btn {
  border: 1px solid #e5e7eb;
  border-radius: 999px;
  background: transparent;
  color: #6b7280;
  padding: 7px 14px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: border-color 0.18s, color 0.18s;
}

.ghost-btn:hover {
  border-color: #9ca3af;
  color: #374151;
}

/* ═══════════════════════════════════════════════════════════════════════════
   Formulaire
═══════════════════════════════════════════════════════════════════════════ */
.hero-form {
  display: flex;
  flex-direction: column;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 7px;
  margin-bottom: 16px;
}

.form-group--checkbox {
  justify-content: flex-end;
  padding-bottom: 2px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

.form-label {
  font-size: 13px;
  font-weight: 600;
  color: #374151;
}

.form-input,
.form-textarea {
  width: 100%;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 10px 13px;
  background: #ffffff;
  color: #111827;
  font-size: 14px;
  outline: none;
  box-sizing: border-box;
  transition: border-color 0.18s ease, box-shadow 0.18s ease;
  font-family: inherit;
}

.form-input:focus,
.form-textarea:focus {
  border-color: #c8a96e;
  box-shadow: 0 0 0 3px rgba(200, 169, 110, 0.15);
}

.form-input[readonly] {
  background: #f9fafb;
  color: #9ca3af;
  cursor: default;
}

.form-input[type='file'] {
  padding: 8px 13px;
  cursor: pointer;
}

.form-textarea {
  resize: vertical;
}

.form-help {
  margin: 0;
  font-size: 12px;
  color: #9ca3af;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  margin-top: 4px;
}

.checkbox {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  cursor: pointer;
  font-size: 14px;
  color: #374151;
  font-weight: 500;
}

.checkbox input[type='checkbox'] {
  width: 16px;
  height: 16px;
  accent-color: #c8a96e;
  cursor: pointer;
  flex-shrink: 0;
}

/* ═══════════════════════════════════════════════════════════════════════════
   Aperçu
═══════════════════════════════════════════════════════════════════════════ */
.hero-preview {
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid #eaecf0;
  background: #f9fafb;
}

.hero-preview__image-wrap {
  height: 200px;
  background: #f3f4f6;
  overflow: hidden;
}

.hero-preview__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.hero-preview__placeholder {
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  color: #9ca3af;
  font-size: 12px;
  text-align: center;
  padding: 0 16px;
}

.hero-preview__placeholder-icon {
  width: 32px;
  height: 32px;
  opacity: 0.4;
}

.hero-preview__content {
  padding: 16px 18px 18px;
}

.hero-preview__eyebrow {
  margin: 0 0 8px;
  font-size: 20px;
  font-weight: 800;
  color: #c8a96e;
  letter-spacing: -0.02em;
}

.hero-preview__title {
  margin: 0 0 6px;
  font-size: 17px;
  font-weight: 700;
  color: #111827;
  line-height: 1.3;
}

.hero-preview__subtitle {
  margin: 0 0 14px;
  font-size: 13px;
  color: #6b7280;
  line-height: 1.55;
}

.hero-preview__cta {
  border: none;
  border-radius: 999px;
  background: #111827;
  color: #ffffff;
  padding: 9px 16px;
  font-size: 13px;
  font-weight: 600;
  cursor: default;
}

/* ═══════════════════════════════════════════════════════════════════════════
   Table des slides
═══════════════════════════════════════════════════════════════════════════ */
.table-state {
  padding: 40px 0;
  text-align: center;
  color: #9ca3af;
  font-size: 14px;
}

.slides-table-wrap {
  overflow-x: auto;
}

.slides-table {
  width: 100%;
  border-collapse: collapse;
}

.slides-table thead th {
  padding: 11px 14px;
  background: #f9fafb;
  color: #6b7280;
  font-size: 12px;
  font-weight: 700;
  text-align: left;
  white-space: nowrap;
}

.slides-table thead th:first-child { border-radius: 8px 0 0 8px; }
.slides-table thead th:last-child  { border-radius: 0 8px 8px 0; }

.slides-table tbody td {
  padding: 14px;
  border-top: 1px solid #f3f4f6;
  color: #374151;
  font-size: 14px;
  vertical-align: middle;
}

.slides-table__thumb {
  width: 80px;
  height: 50px;
  border-radius: 10px;
  object-fit: cover;
  display: block;
  background: #f3f4f6;
}

.slides-table__title-cell {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.slides-table__title-cell strong {
  color: #111827;
  font-weight: 600;
}

.slides-table__title-cell span {
  font-size: 12px;
  color: #9ca3af;
}

/* ═══════════════════════════════════════════════════════════════════════════
   Badges de statut
═══════════════════════════════════════════════════════════════════════════ */
.status-badge {
  display: inline-flex;
  align-items: center;
  border-radius: 999px;
  padding: 4px 10px;
  font-size: 12px;
  font-weight: 700;
  white-space: nowrap;
}

.status-badge--active {
  background: #f0fdf4;
  color: #15803d;
}

.status-badge--inactive {
  background: #f3f4f6;
  color: #6b7280;
}

/* ═══════════════════════════════════════════════════════════════════════════
   Actions de ligne
═══════════════════════════════════════════════════════════════════════════ */
.table-actions {
  display: flex;
  align-items: center;
  gap: 6px;
}

.icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border: 1px solid #e5e7eb;
  border-radius: 9px;
  background: #ffffff;
  color: #6b7280;
  cursor: pointer;
  transition: background 0.15s, color 0.15s, border-color 0.15s;
}

.icon-btn:hover {
  background: #f9fafb;
  border-color: #d1d5db;
  color: #374151;
}

.icon-btn--danger:hover {
  background: #fef2f2;
  border-color: #fecaca;
  color: #dc2626;
}

.icon-btn__icon {
  width: 16px;
  height: 16px;
}

/* ═══════════════════════════════════════════════════════════════════════════
   Responsive
═══════════════════════════════════════════════════════════════════════════ */
@media (max-width: 1100px) {
  .admin-main__grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .admin-main {
    padding: 24px 16px;
  }

  .admin-main__header {
    flex-direction: column;
    align-items: flex-start;
  }

  .form-row {
    grid-template-columns: 1fr;
  }
}
</style>