<template>
<<<<<<< HEAD
  <div class="admin-layout">
    <AdminSidebar active-key="hero-slides" />

=======
>>>>>>> 27bdd21 (Devrim_Caesar_Project)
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

</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { mdiPlus, mdiPencil, mdiDelete, mdiImageOutline, mdiContentSave } from '@mdi/js'
import BaseIcon from '../../components/BaseIcon.vue'
<<<<<<< HEAD
import AdminSidebar from '../../features/admins/components/AdminSidebar.vue'
=======
>>>>>>> 27bdd21 (Devrim_Caesar_Project)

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

<<<<<<< HEAD
// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------
=======

>>>>>>> 27bdd21 (Devrim_Caesar_Project)
interface HeroSlideFormState {
  title: string
  subtitle: string
  imagePath: string
  ctaLabel: string
  ctaLink: string
  isActive: boolean
  sortOrder: number
}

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
  const target = event.target as HTMLInputElement
  const file = target.files?.[0] || null

  selectedImageFile.value = file
  previewImageError.value = false

  if (file) {
    const localPreviewUrl = URL.createObjectURL(file)
    form.value.imagePath = localPreviewUrl
  }
}

async function loadSlides() {
  try {
    isLoading.value = true
    clearMessages()
    slides.value = await getAdminHeroSlides()
  } catch (error) {
    console.error(error)
    errorMessage.value = 'Impossible de charger les hero slides.'
  } finally {
    isLoading.value = false
  }
}

function startEdit(slide: HeroSlide) {
  clearMessages()
  isEditing.value = true
  editingId.value = slide.id
  previewImageError.value = false

  form.value = {
    title: slide.title,
    subtitle: slide.subtitle ?? '',
    imagePath: slide.imagePath,
    ctaLabel: slide.ctaLabel ?? '',
    ctaLink: slide.ctaLink ?? '',
    isActive: slide.isActive,
    sortOrder: slide.sortOrder,
  }

  window.scrollTo({ top: 0, behavior: 'smooth' })
}

async function handleSubmit() {
  try {
    isSubmitting.value = true
    clearMessages()

    let finalImagePath = form.value.imagePath.trim()

    if (!form.value.title.trim()) {
      errorMessage.value = 'Le titre est obligatoire.'
      return
    }

    if (selectedImageFile.value) {
      isUploadingImage.value = true

      const uploadResult = await uploadHeroSlideImage(selectedImageFile.value)
      finalImagePath = uploadResult.publicUrl
      form.value.imagePath = uploadResult.publicUrl
    }

    const normalizedImagePath = normalizeDriveImageUrl(finalImagePath)

    if (!normalizedImagePath) {
      errorMessage.value = 'L’image est obligatoire.'
      return
    }

    if (isEditing.value && editingId.value !== null) {
      const payload: UpdateHeroSlidePayload = {
        title: form.value.title.trim(),
        subtitle: form.value.subtitle.trim() || null,
        imagePath: normalizedImagePath,
        ctaLabel: form.value.ctaLabel.trim() || null,
        ctaLink: form.value.ctaLink.trim() || null,
        isActive: form.value.isActive,
        sortOrder: Number(form.value.sortOrder) || 0,
      }

      const updated = await updateHeroSlide(editingId.value, payload)
      slides.value = slides.value.map((slide) =>
        slide.id === updated.id ? updated : slide,
      )
      successMessage.value = 'Slide mis à jour avec succès.'
    } else {
      const payload: CreateHeroSlidePayload = {
        title: form.value.title.trim(),
        subtitle: form.value.subtitle.trim() || null,
        imagePath: normalizedImagePath,
        ctaLabel: form.value.ctaLabel.trim() || null,
        ctaLink: form.value.ctaLink.trim() || null,
        isActive: form.value.isActive,
        sortOrder: Number(form.value.sortOrder) || 0,
      }

      const created = await createHeroSlide(payload)
      slides.value.push(created)
      successMessage.value = 'Slide créé avec succès.'
    }

    resetForm()
    await loadSlides()
  } catch (error) {
    console.error(error)
    errorMessage.value = 'Une erreur est survenue lors de l’enregistrement.'
  } finally {
    isSubmitting.value = false
    isUploadingImage.value = false
  }
}

async function handleDelete(id: number) {
  const confirmed = window.confirm('Voulez-vous vraiment supprimer ce slide ?')
  if (!confirmed) return

  try {
    clearMessages()
    await deleteHeroSlide(id)
    slides.value = slides.value.filter((slide) => slide.id !== id)
    successMessage.value = 'Slide supprimé avec succès.'

    if (editingId.value === id) {
      resetForm()
    }
  } catch (error) {
    console.error(error)
    errorMessage.value = 'Impossible de supprimer ce slide.'
  }
}

onMounted(() => {
  loadSlides()
})
</script>

<style scoped>

.admin-main {
  padding: 20px 24px;
}

.admin-main__header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 20px;
  margin-bottom: 16px;
}

.admin-main__eyebrow {
  display: inline-block;
  margin-bottom: 8px;
  font-family: 'Outfit', sans-serif;
  font-size: 11px;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: #b88e4a;
}

.admin-main__title {
  margin: 0 0 10px;
  font-family: 'Playfair Display', serif;
  font-size: 30px;
  line-height: 1.05;
  color: #111111;
}

.admin-main__subtitle {
  margin: 0;
  max-width: 700px;
  font-family: 'Outfit', sans-serif;
  font-size: 15px;
  line-height: 1.75;
  color: rgba(17, 17, 17, 0.68);
}

.admin-help-card {
  margin-bottom: 20px;
  padding: 18px 20px;
  border-radius: 18px;
  background: #ffffff;
  border: 1px solid rgba(17, 17, 17, 0.06);
}

.admin-help-card__title {
  margin: 0 0 8px;
  font-family: 'Outfit', sans-serif;
  font-weight: 600;
  color: #111111;
}

.admin-help-card__text {
  margin: 0 0 10px;
  font-family: 'Outfit', sans-serif;
  font-size: 14px;
  line-height: 1.7;
  color: rgba(17, 17, 17, 0.68);
}

.admin-help-card__code {
  display: inline-block;
  padding: 10px 12px;
  border-radius: 12px;
  background: #f7f3ed;
  font-size: 13px;
  word-break: break-all;
}

.alert {
  margin-bottom: 16px;
  padding: 14px 16px;
  border-radius: 14px;
  font-family: 'Outfit', sans-serif;
  font-size: 14px;
}

.alert--error {
  background: #fdecec;
  color: #9d2b2b;
}

.alert--success {
  background: #ecf8ef;
  color: #206b36;
}

.admin-main__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-bottom: 20px;
}

.admin-card {
  background: #ffffff;
  border-radius: 18px;
  padding: 16px;
  box-shadow: 0 10px 30px rgba(17, 17, 17, 0.04);
}

.admin-card--full {
  padding: 12px;
}

.admin-card__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 18px;
}

.admin-card__title {
  margin: 0;
  font-family: 'Playfair Display', serif;
  font-size: 24px;
  color: #111111;
}

.hero-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-group--checkbox {
  justify-content: flex-end;
}

.form-label {
  font-family: 'Outfit', sans-serif;
  font-size: 14px;
  font-weight: 500;
  color: #111111;
}

.form-input,
.form-textarea {
  width: 100%;
  border: 1px solid rgba(17, 17, 17, 0.1);
  border-radius: 14px;
  padding: 10px 12px;
  font-family: 'Outfit', sans-serif;
  font-size: 14px;
  box-sizing: border-box;
  background: #fff;
}

.form-textarea {
  resize: vertical;
  min-height: 100px;
}

.form-help {
  margin: 0;
  font-family: 'Outfit', sans-serif;
  font-size: 12px;
  color: rgba(17, 17, 17, 0.55);
}

.checkbox {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 48px;
  font-family: 'Outfit', sans-serif;
  font-size: 14px;
  color: #111111;
}

.form-actions {
  display: flex;
  justify-content: flex-start;
  margin-top: 6px;
}

.primary-btn,
.ghost-btn,
.icon-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border: none;
  cursor: pointer;
  text-align: center;
  transition: transform 0.2s ease, opacity 0.2s ease, background 0.2s ease;
}

.primary-btn:hover,
.ghost-btn:hover,
.icon-btn:hover {
  transform: translateY(-1px);
}

.primary-btn {
  padding: 12px 18px;
  border-radius: 14px;
  background: #111111;
  color: #ffffff;
  font-family: 'Outfit', sans-serif;
  font-size: 14px;
  text-align: center;
}

.primary-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.ghost-btn {
  padding: 10px 14px;
  border-radius: 12px;
  background: #f3eee7;
  color: #111111;
  font-family: 'Outfit', sans-serif;
  font-size: 14px;
}

.icon-btn {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  justify-content: center;
  background: #f5f1ea;
  color: #111111;
}

.icon-btn--danger {
  background: #fdecec;
  color: #9d2b2b;
}

.btn-icon,
.icon-btn__icon,
.hero-preview__placeholder-icon {
  width: 20px;
  height: 20px;
}

.hero-preview {
  border-radius: 24px;
  overflow: hidden;
  background: #0f0f12;
  min-height: 420px;
  display: flex;
  flex-direction: column;
}

.hero-preview__image-wrap {
  height: 220px;
  background: #1c1c22;
}

.hero-preview__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.hero-preview__placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: center;
  justify-content: center;
  color: rgba(255, 255, 255, 0.72);
  font-family: 'Outfit', sans-serif;
  font-size: 14px;
}

.hero-preview__content {
  padding: 24px;
}

.hero-preview__eyebrow {
  margin: 0 0 12px;
  font-family: 'Outfit', sans-serif;
  font-size: 12px;
  letter-spacing: 0.26em;
  text-transform: uppercase;
  color: #c9a96e;
}

.hero-preview__title {
  margin: 0 0 14px;
  font-family: 'Playfair Display', serif;
  font-size: 40px;
  line-height: 1;
  color: #ffffff;
}

.hero-preview__subtitle {
  margin: 0 0 20px;
  font-family: 'Outfit', sans-serif;
  font-size: 15px;
  line-height: 1.8;
  color: rgba(255, 255, 255, 0.72);
}

.hero-preview__cta {
  padding: 12px 16px;
  border: 1px solid rgba(201, 169, 110, 0.45);
  background: transparent;
  color: #f4efe7;
  border-radius: 999px;
  font-family: 'Outfit', sans-serif;
  font-size: 14px;
}

.slides-table-wrap {
  overflow-x: auto;
}

.slides-table {
  width: 100%;
  border-collapse: collapse;
}

.slides-table th,
.slides-table td {
  padding: 14px 12px;
  text-align: left;
  border-bottom: 1px solid rgba(17, 17, 17, 0.06);
  font-family: 'Outfit', sans-serif;
  font-size: 14px;
  vertical-align: middle;
}

.slides-table th {
  color: rgba(17, 17, 17, 0.56);
  font-weight: 600;
}

.slides-table__thumb {
  width: 84px;
  height: 54px;
  object-fit: cover;
  border-radius: 10px;
  display: block;
}

.slides-table__title-cell {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.slides-table__title-cell span {
  color: rgba(17, 17, 17, 0.6);
  font-size: 13px;
}

.table-actions {
  display: flex;
  gap: 8px;
}

.status-badge {
  display: inline-flex;
  align-items: center;
  padding: 8px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
}

.status-badge--active {
  background: #ecf8ef;
  color: #206b36;
}

.status-badge--inactive {
  background: #f3f3f3;
  color: #666666;
}

.table-state {
  padding: 22px 0;
  font-family: 'Outfit', sans-serif;
  color: rgba(17, 17, 17, 0.6);
}

@media (max-width: 1100px) {
  .admin-layout {
    grid-template-columns: 1fr;
  }

  .admin-sidebar {
    gap: 18px;
  }

  .admin-main__grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .admin-main {
    padding: 20px;
  }

  .admin-main__header {
    flex-direction: column;
    align-items: flex-start;
  }

  .form-row {
    grid-template-columns: 1fr;
  }

  .hero-preview__title {
    font-size: 30px;
  }
}
</style>
