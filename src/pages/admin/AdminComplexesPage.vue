<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import {
  mdiPlus,
  mdiPencil,
  mdiDelete,
  mdiContentSave,
  mdiClose,
  mdiRefresh,
  mdiImageOutline,
} from '@mdi/js'
import BaseIcon from '../../components/BaseIcon.vue'
import type {
  Complex,
  CreateComplexPayload,
  UpdateComplexPayload,
} from '../../features/admins/complexes/complex.types'

import { getAdminCities } from '../../features/admins/cities/city.api'
import type { City } from '../../features/admins/cities/city.types'

import { getAdminAmenities } from '../../features/admins/aminities/amenity.api'
import type { Amenity } from '../../features/admins/aminities/amenity.types'
import {
  createComplex,
  deleteComplex,
  getAdminComplexes,
  updateComplex,
  uploadComplexImage,
} from '../../features/admins/complexes/complex.api'

interface ComplexFormImage {
  imagePath: string
  previewUrl: string
  isMain: boolean
  isActive: boolean
  sortOrder: number
  file?: File
}

interface ComplexFormState {
  name: string
  slug: string
  description: string
  address: string
  cityId: number
  isFeatured: boolean
  isActive: boolean
  sortOrder: number
  amenityIds: number[]
  images: ComplexFormImage[]
}

const complexes = ref<Complex[]>([])
const cities = ref<City[]>([])
const amenities = ref<Amenity[]>([])

const isLoading = ref(false)
const isSubmitting = ref(false)
const isEditing = ref(false)
const isUploadingImage = ref(false)
const editingId = ref<number | null>(null)

const errorMessage = ref<string | null>(null)
const successMessage = ref<string | null>(null)

const form = ref<ComplexFormState>({
  name: '',
  slug: '',
  description: '',
  address: '',
  cityId: 0,
  isFeatured: false,
  isActive: true,
  sortOrder: 0,
  amenityIds: [],
  images: [],
})

const orderedComplexes = computed(() =>
  [...complexes.value].sort((a, b) => a.sortOrder - b.sortOrder),
)

const selectedCityName = computed(() => {
  return cities.value.find((city) => city.id === form.value.cityId)?.name ?? ''
})

const mainPreviewImage = computed(() => {
  return form.value.images.find((image) => image.isMain)?.previewUrl || form.value.images[0]?.previewUrl || ''
})

function isAmenitySelected(id: number) {
  return form.value.amenityIds.includes(id)
}

function toggleAmenity(id: number) {
  if (isAmenitySelected(id)) {
    form.value.amenityIds = form.value.amenityIds.filter((amenityId) => amenityId !== id)
  } else {
    form.value.amenityIds = [...form.value.amenityIds, id]
  }
}

function getAmenityImage(amenity: Amenity) {
  return amenity.imagePath || 'https://placehold.co/80x80?text=Icon'
}

function clearMessages() {
  errorMessage.value = null
  successMessage.value = null
}

function resetForm() {
  form.value = {
    name: '',
    slug: '',
    description: '',
    address: '',
    cityId: 0,
    isFeatured: false,
    isActive: true,
    sortOrder: 0,
    amenityIds: [],
    images: [],
  }

  isEditing.value = false
  editingId.value = null
  clearMessages()
}

async function loadInitialData() {
  try {
    isLoading.value = true
    clearMessages()

    const [complexesResult, citiesResult, amenitiesResult] = await Promise.all([
      getAdminComplexes(),
      getAdminCities(),
      getAdminAmenities(),
    ])

    complexes.value = complexesResult
    cities.value = citiesResult
    amenities.value = amenitiesResult
  } catch (error) {
    console.error(error)
    errorMessage.value = 'Impossible de charger les données.'
  } finally {
    isLoading.value = false
  }
}

function handleImagesSelected(event: Event) {
  const target = event.target as HTMLInputElement
  const files = Array.from(target.files ?? [])

  if (!files.length) return

  const newImages = files.map((file, index) => ({
    imagePath: '',
    previewUrl: URL.createObjectURL(file),
    file,
    isMain: form.value.images.length === 0 && index === 0,
    isActive: true,
    sortOrder: form.value.images.length + index,
  }))

  form.value.images = [...form.value.images, ...newImages]
  target.value = ''
}

function removeImage(index: number) {
  const removedImage = form.value.images[index]
  const removedWasMain = removedImage?.isMain

  form.value.images = form.value.images.filter((_, imageIndex) => imageIndex !== index)

  if (removedWasMain && form.value.images.length) {
    form.value.images[0].isMain = true
  }

  form.value.images = form.value.images.map((image, imageIndex) => ({
    ...image,
    sortOrder: imageIndex,
  }))
}

function setMainImage(index: number) {
  form.value.images = form.value.images.map((image, imageIndex) => ({
    ...image,
    isMain: imageIndex === index,
  }))
}

function startEdit(complex: Complex) {
  clearMessages()

  isEditing.value = true
  editingId.value = complex.id

  form.value = {
    name: complex.name,
    slug: complex.slug,
    description: complex.description ?? '',
    address: complex.address ?? '',
    cityId: complex.cityId,
    isFeatured: complex.isFeatured,
    isActive: complex.isActive,
    sortOrder: complex.sortOrder,
    amenityIds: complex.amenities?.map((item) => item.amenityId) ?? [],
    images:
      complex.images?.map((image, index) => ({
        imagePath: image.imagePath,
        previewUrl: image.imagePath,
        isMain: image.isMain,
        isActive: image.isActive,
        sortOrder: image.sortOrder ?? index,
      })) ?? [],
  }

  if (form.value.images.length && !form.value.images.some((image) => image.isMain)) {
    form.value.images[0].isMain = true
  }

  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function getComplexMainImage(complex: Complex) {
  return (
    complex.images?.find((image) => image.isMain)?.imagePath ||
    complex.images?.[0]?.imagePath ||
    'https://placehold.co/120x80?text=Image'
  )
}

async function buildPayload(): Promise<CreateComplexPayload | UpdateComplexPayload | null> {
  if (!form.value.name.trim()) {
    errorMessage.value = 'Le nom est obligatoire.'
    return null
  }

  if (!form.value.slug.trim()) {
    errorMessage.value = 'Le slug est obligatoire.'
    return null
  }

  if (!form.value.cityId) {
    errorMessage.value = 'La ville est obligatoire.'
    return null
  }

  isUploadingImage.value = true

  const uploadedImages = await Promise.all(
    form.value.images.map(async (image, index) => {
      let finalImagePath = image.imagePath

      if (image.file) {
        const uploadResult = await uploadComplexImage(image.file)
        finalImagePath = uploadResult.publicUrl
      }

      return {
        imagePath: finalImagePath,
        isMain: image.isMain,
        isActive: image.isActive,
        sortOrder: index,
      }
    }),
  )

  return {
    name: form.value.name.trim(),
    slug: form.value.slug.trim(),
    description: form.value.description.trim() || null,
    address: form.value.address.trim() || null,
    cityId: form.value.cityId,
    isFeatured: form.value.isFeatured,
    isActive: form.value.isActive,
    sortOrder: Number(form.value.sortOrder) || 0,
    amenityIds: form.value.amenityIds,
    images: uploadedImages,
  }
}

async function handleSubmit() {
  try {
    isSubmitting.value = true
    clearMessages()

    const payload = await buildPayload()
    if (!payload) return

    if (isEditing.value && editingId.value !== null) {
      await updateComplex(editingId.value, payload as UpdateComplexPayload)
      successMessage.value = 'Complexe mis à jour avec succès.'
    } else {
      await createComplex(payload as CreateComplexPayload)
      successMessage.value = 'Complexe créé avec succès.'
    }

    resetForm()
    await loadInitialData()
  } catch (error) {
    console.error(error)
    errorMessage.value = 'Une erreur est survenue lors de l’enregistrement.'
  } finally {
    isSubmitting.value = false
    isUploadingImage.value = false
  }
}

async function handleDelete(id: number) {
  const confirmed = window.confirm('Voulez-vous vraiment supprimer ce complexe ?')
  if (!confirmed) return

  try {
    clearMessages()

    await deleteComplex(id)
    complexes.value = complexes.value.filter((complex) => complex.id !== id)
    successMessage.value = 'Complexe supprimé avec succès.'

    if (editingId.value === id) {
      resetForm()
    }
  } catch (error) {
    console.error(error)
    errorMessage.value = 'Impossible de supprimer ce complexe.'
  }
}

onMounted(() => {
  loadInitialData()
})
</script>

<template>
  <div class="admin-layout">
    <AdminSidebar active-key="complexes" />

    <main class="admin-main">
      <header class="page-header">
        <div>
          <p class="page-kicker">Administration</p>
          <h1>Complexes</h1>
        </div>
        <button class="icon-action" type="button" @click="resetForm">Nouveau</button>
      </header>

      <p v-if="errorMessage" class="alert alert--error">{{ errorMessage }}</p>
      <p v-if="successMessage" class="alert alert--success">{{ successMessage }}</p>

      <section class="content-grid">
        <form class="panel" @submit.prevent="handleSubmit">
          <h2>{{ isEditing ? 'Modifier' : 'Créer' }} un complexe</h2>

          <input v-model="form.name" type="text" placeholder="Nom" required />
          <input v-model="form.slug" type="text" placeholder="Slug" required />

          <select v-model.number="form.cityId" required>
            <option :value="0">Sélectionner une ville</option>
            <option v-for="city in cities" :key="city.id" :value="city.id">{{ city.name }}</option>
          </select>

          <input v-model="form.address" type="text" placeholder="Adresse" />
          <textarea v-model="form.description" rows="3" placeholder="Description" />

<<<<<<< HEAD
          <div class="amenities-box">
            <label v-for="amenity in amenities" :key="amenity.id">
              <input v-model="form.amenityIds" type="checkbox" :value="amenity.id" />
              {{ amenity.name }}
            </label>
=======
          <div class="amenities-select">
            <button v-for="amenity in amenities" :key="amenity.id" type="button" class="amenity-option"
              :class="{ 'amenity-option--selected': isAmenitySelected(amenity.id) }" @click="toggleAmenity(amenity.id)">
              <img :src="getAmenityImage(amenity)" :alt="amenity.name" class="amenity-option__image" />

              <span class="amenity-option__name">
                {{ amenity.name }}
              </span>

              <span class="amenity-option__check">✓</span>
            </button>
>>>>>>> 27bdd21 (Devrim_Caesar_Project)
          </div>

<<<<<<< HEAD
          <input type="file" accept="image/*" @change="handleImageSelected" />
          <input v-model="form.imagePath" type="text" readonly placeholder="URL uploadée" />

          <div class="row">
            <input v-model.number="form.sortOrder" type="number" min="0" placeholder="Ordre" />
            <label><input v-model="form.isActive" type="checkbox" /> Actif</label>
            <label><input v-model="form.isFeatured" type="checkbox" /> Vedette</label>
          </div>

          <button class="icon-action" type="submit" :disabled="isSubmitting">
            {{ isUploadingImage ? 'Upload...' : isSubmitting ? 'Enregistrement...' : isEditing ? 'Mettre à jour' : 'Créer' }}
=======
        <div class="form-group">
          <label for="imageFiles">Images du complexe</label>

          <input id="imageFiles" type="file" accept="image/*" multiple @change="handleImagesSelected" />

          <div v-if="form.images.length" class="images-grid">
            <div v-for="(image, index) in form.images" :key="`${image.previewUrl}-${index}`" class="image-item"
              :class="{ 'image-item--main': image.isMain }">
              <img :src="image.previewUrl" alt="Image complexe" />

              <div class="image-item__badge" v-if="image.isMain">
                Principale
              </div>

              <div class="image-item__overlay">
                <button type="button" @click="setMainImage(index)">
                  {{ image.isMain ? 'Principale' : 'Définir' }}
                </button>

                <button type="button" class="danger-text" @click="removeImage(index)">
                  Retirer
                </button>
              </div>
            </div>
          </div>

          <p v-else class="helper-text">
            Ajoute une ou plusieurs images. La première image sera automatiquement principale.
          </p>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label for="sortOrder">Ordre</label>
            <input id="sortOrder" v-model.number="form.sortOrder" type="number" min="0" />
          </div>

          <div class="switches">
            <label class="switch-row">
              <input v-model="form.isActive" type="checkbox" />
              <span>Actif</span>
            </label>

            <label class="switch-row">
              <input v-model="form.isFeatured" type="checkbox" />
              <span>Mis en avant</span>
            </label>
          </div>
        </div>

        <div class="form-footer">
          <button class="submit-btn" type="submit" :disabled="isSubmitting">
            <BaseIcon :path="isEditing ? mdiContentSave : mdiPlus" />
            <span>
              {{
                isUploadingImage
                  ? 'Upload...'
                  : isSubmitting
                    ? 'Enregistrement...'
                    : isEditing
                      ? 'Mettre à jour'
                      : 'Créer'
              }}
            </span>
>>>>>>> 27bdd21 (Devrim_Caesar_Project)
          </button>
        </form>

<<<<<<< HEAD
        <section class="panel">
=======
      <section class="panel preview-panel">
        <div class="panel-header">
          <div>
            <h2>Aperçu</h2>
            <p>Résumé du complexe avant sauvegarde.</p>
          </div>
        </div>

        <div class="preview-card">
          <div class="preview-image">
            <img v-if="mainPreviewImage" :src="mainPreviewImage" alt="Aperçu complexe" />

            <div v-else class="preview-empty">
              <BaseIcon :path="mdiImageOutline" />
              <span>Aucune image sélectionnée</span>
            </div>
          </div>

          <div class="preview-content">
            <span>{{ selectedCityName || 'Ville non sélectionnée' }}</span>
            <h3>{{ form.name || 'Nom du complexe' }}</h3>
            <p>{{ form.description || 'La description apparaîtra ici.' }}</p>

            <div class="preview-stats">
              <strong>{{ form.amenityIds.length }} commodité(s)</strong>
              <strong>{{ form.images.length }} image(s)</strong>
            </div>
          </div>
        </div>
      </section>
    </section>

    <section class="panel table-panel">
      <div class="panel-header">
        <div>
>>>>>>> 27bdd21 (Devrim_Caesar_Project)
          <h2>Liste des complexes</h2>

          <p v-if="isLoading">Chargement...</p>
          <p v-else-if="!complexes.length">Aucun complexe.</p>

<<<<<<< HEAD
          <table v-else>
            <thead>
              <tr>
                <th>Ordre</th>
                <th>Nom</th>
                <th>Ville</th>
                <th>Actif</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="complex in orderedComplexes" :key="complex.id">
                <td>{{ complex.sortOrder }}</td>
                <td>{{ complex.name }}</td>
                <td>{{ complex.city?.name || '—' }}</td>
                <td>{{ complex.isActive ? 'Oui' : 'Non' }}</td>
                <td>
                  <button type="button" @click="startEdit(complex)">Modifier</button>
                  <button type="button" @click="handleDelete(complex.id)">Supprimer</button>
                </td>
              </tr>
            </tbody>
          </table>
        </section>
      </section>
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import AdminSidebar from '../../features/admins/components/AdminSidebar.vue'
import { getAdminCities } from '../../features/admins/cities/city.api'
import type { City } from '../../features/admins/cities/city.types'
import { getAdminAmenities } from '../../features/admins/aminities/amenity.api'
import type { Amenity } from '../../features/admins/aminities/amenity.types'
import {
  createComplex,
  deleteComplex,
  getAdminComplexes,
  updateComplex,
  uploadComplexImage,
} from '../../features/admins/complexes/complex.api'
import type {
  Complex,
  CreateComplexPayload,
  UpdateComplexPayload,
} from '../../features/admins/complexes/complex.types'

interface ComplexFormState {
  name: string
  slug: string
  description: string
  address: string
  cityId: number
  isFeatured: boolean
  isActive: boolean
  sortOrder: number
  amenityIds: number[]
  imagePath: string
}

const complexes = ref<Complex[]>([])
const cities = ref<City[]>([])
const amenities = ref<Amenity[]>([])
const isLoading = ref(false)
const isSubmitting = ref(false)
const isEditing = ref(false)
const isUploadingImage = ref(false)
const selectedImageFile = ref<File | null>(null)
const editingId = ref<number | null>(null)
const errorMessage = ref<string | null>(null)
const successMessage = ref<string | null>(null)

const form = ref<ComplexFormState>({
  name: '', slug: '', description: '', address: '', cityId: 0,
  isFeatured: false, isActive: true, sortOrder: 0, amenityIds: [], imagePath: '',
})

const orderedComplexes = computed(() =>
  [...complexes.value].sort((a, b) => a.sortOrder - b.sortOrder),
)

function clearMessages() {
  errorMessage.value = null
  successMessage.value = null
}

function resetForm() {
  form.value = {
    name: '', slug: '', description: '', address: '', cityId: 0,
    isFeatured: false, isActive: true, sortOrder: 0, amenityIds: [], imagePath: '',
  }
  selectedImageFile.value = null
  isEditing.value = false
  editingId.value = null
}

function handleImageSelected(event: Event) {
  const file = (event.target as HTMLInputElement).files?.[0] || null
  selectedImageFile.value = file
  if (file) form.value.imagePath = URL.createObjectURL(file)
}

async function loadInitialData() {
  isLoading.value = true
  clearMessages()
  try {
    const [complexesResult, citiesResult, amenitiesResult] = await Promise.all([
      getAdminComplexes(),
      getAdminCities(),
      getAdminAmenities(),
    ])
    complexes.value = complexesResult
    cities.value = citiesResult
    amenities.value = amenitiesResult
  } catch {
    errorMessage.value = 'Impossible de charger les données.'
  } finally {
    isLoading.value = false
  }
}

function startEdit(complex: Complex) {
  isEditing.value = true
  editingId.value = complex.id
  form.value = {
    name: complex.name,
    slug: complex.slug,
    description: complex.description ?? '',
    address: complex.address ?? '',
    cityId: complex.cityId,
    isFeatured: complex.isFeatured,
    isActive: complex.isActive,
    sortOrder: complex.sortOrder,
    amenityIds: complex.amenities?.map((item) => item.amenityId) ?? [],
    imagePath: complex.images?.find((image) => image.isMain)?.imagePath ?? complex.images?.[0]?.imagePath ?? '',
  }
  selectedImageFile.value = null
}

async function buildPayload(): Promise<CreateComplexPayload | UpdateComplexPayload | null> {
  if (!form.value.name.trim() || !form.value.slug.trim() || !form.value.cityId) return null

  let finalImagePath = form.value.imagePath.trim()
  if (selectedImageFile.value) {
    isUploadingImage.value = true
    const uploadResult = await uploadComplexImage(selectedImageFile.value)
    finalImagePath = uploadResult.publicUrl
    form.value.imagePath = finalImagePath
  }

  return {
    name: form.value.name.trim(),
    slug: form.value.slug.trim(),
    description: form.value.description.trim() || null,
    address: form.value.address.trim() || null,
    cityId: form.value.cityId,
    isFeatured: form.value.isFeatured,
    isActive: form.value.isActive,
    sortOrder: Number(form.value.sortOrder) || 0,
    amenityIds: form.value.amenityIds,
    images: finalImagePath
      ? [{ imagePath: finalImagePath, isMain: true, isActive: true, sortOrder: 0 }]
      : [],
  }
}

async function handleSubmit() {
  isSubmitting.value = true
  clearMessages()
  try {
    const payload = await buildPayload()
    if (!payload) {
      errorMessage.value = 'Nom, slug et ville sont obligatoires.'
      return
    }

    if (isEditing.value && editingId.value !== null) {
      await updateComplex(editingId.value, payload as UpdateComplexPayload)
      successMessage.value = 'Complexe mis à jour.'
    } else {
      await createComplex(payload as CreateComplexPayload)
      successMessage.value = 'Complexe créé.'
    }

    resetForm()
    await loadInitialData()
  } catch {
    errorMessage.value = 'Erreur pendant la sauvegarde.'
  } finally {
    isSubmitting.value = false
    isUploadingImage.value = false
  }
}

async function handleDelete(id: number) {
  if (!window.confirm('Supprimer ce complexe ?')) return

  try {
    await deleteComplex(id)
    complexes.value = complexes.value.filter((item) => item.id !== id)
    successMessage.value = 'Complexe supprimé.'
  } catch {
    errorMessage.value = 'Suppression impossible.'
  }
}

onMounted(loadInitialData)
</script>

<style scoped>
.admin-layout { display: flex; min-height: 100vh; background: #f8fafc; }
.admin-main { flex: 1; padding: 24px; }
.page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
.content-grid { display: grid; gap: 16px; grid-template-columns: 1fr 1fr; }
.panel { background: white; border-radius: 12px; padding: 16px; display: grid; gap: 10px; }
.row { display: flex; gap: 12px; align-items: center; }
.alert { padding: 8px 12px; border-radius: 8px; margin-bottom: 10px; }
.alert--error { background: #fee2e2; }
.alert--success { background: #dcfce7; }
.amenities-box { max-height: 120px; overflow: auto; display: grid; gap: 6px; }
.icon-action { padding: 8px 12px; border-radius: 8px; border: 1px solid #cbd5e1; background: white; cursor: pointer; }
table { width: 100%; border-collapse: collapse; }
th, td { padding: 8px; border-bottom: 1px solid #e2e8f0; text-align: left; }
@media (max-width: 1024px) {
  .admin-layout { flex-direction: column; }
  .content-grid { grid-template-columns: 1fr; }
}
</style>
=======
      <div v-if="isLoading" class="empty-state">
        Chargement des complexes...
      </div>

      <div v-else-if="!complexes.length" class="empty-state">
        Aucun complexe pour le moment.
      </div>

      <div v-else class="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Ordre</th>
              <th>Complexe</th>
              <th>Ville</th>
              <th>Images</th>
              <th>Commodités</th>
              <th>Statut</th>
              <th>Vedette</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            <tr v-for="complex in orderedComplexes" :key="complex.id">
              <td>{{ complex.sortOrder }}</td>

              <td>
                <div class="complex-cell">
                  <img :src="getComplexMainImage(complex)" alt="" />
                  <div>
                    <strong>{{ complex.name }}</strong>
                    <span>{{ complex.slug }}</span>
                  </div>
                </div>
              </td>

              <td>{{ complex.city?.name || '—' }}</td>

              <td>{{ complex.images?.length || 0 }}</td>

              <td>{{ complex.amenities?.length || 0 }}</td>

              <td>
                <span class="status" :class="complex.isActive ? 'status--active' : 'status--inactive'">
                  {{ complex.isActive ? 'Actif' : 'Inactif' }}
                </span>
              </td>

              <td>
                <span class="status" :class="complex.isFeatured ? 'status--featured' : 'status--inactive'">
                  {{ complex.isFeatured ? 'Oui' : 'Non' }}
                </span>
              </td>

              <td>
                <div class="row-actions">
                  <button class="icon-action" type="button" title="Modifier" @click="startEdit(complex)">
                    <BaseIcon :path="mdiPencil" />
                  </button>

                  <button class="icon-action icon-action--danger" type="button" title="Supprimer"
                    @click="handleDelete(complex.id)">
                    <BaseIcon :path="mdiDelete" />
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

<style scoped>
.complexes-page {
  padding: 32px;
  min-height: 100vh;
  background: #f6f4ef;
  font-family: 'Outfit', system-ui, sans-serif;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 24px;
  margin-bottom: 24px;
}

.page-kicker {
  margin: 0 0 8px;
  font-size: 11px;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: #b88e4a;
}

.page-header h1 {
  margin: 0 0 10px;
  font-family: 'Playfair Display', serif;
  font-size: 38px;
  line-height: 1.05;
  color: #111;
}

.page-header p {
  margin: 0;
  font-size: 15px;
  line-height: 1.7;
  color: rgba(17, 17, 17, 0.68);
}

.content-grid {
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: 20px;
  margin-bottom: 20px;
}

.panel {
  background: #fff;
  border-radius: 24px;
  padding: 22px;
  box-shadow: 0 10px 30px rgba(17, 17, 17, 0.04);
}

.panel-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  margin-bottom: 18px;
}

.panel-header h2 {
  margin: 0 0 6px;
  font-family: 'Playfair Display', serif;
  font-size: 24px;
  color: #111;
}

.panel-header p {
  margin: 0;
  font-size: 14px;
  color: rgba(17, 17, 17, 0.6);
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
  margin-bottom: 14px;
}

.form-group label {
  font-size: 14px;
  font-weight: 600;
  color: #111;
}

.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  box-sizing: border-box;
  border: 1px solid rgba(17, 17, 17, 0.1);
  border-radius: 14px;
  padding: 12px 14px;
  background: #fff;
  font-size: 14px;
  font-family: inherit;
  outline: none;
}

.form-group textarea {
  resize: vertical;
  min-height: 100px;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  border-color: #c9a96e;
}

.amenities-select {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  padding: 12px;
  border: 1px solid rgba(17, 17, 17, 0.08);
  border-radius: 16px;
  background: #faf8f4;
  max-height: 260px;
  overflow-y: auto;
}

.amenity-option {
  position: relative;
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 62px;
  padding: 10px;
  border: 1px solid rgba(17, 17, 17, 0.08);
  border-radius: 14px;
  background: #ffffff;
  color: #111111;
  cursor: pointer;
  text-align: left;
  transition: border-color 0.2s ease, background 0.2s ease, transform 0.2s ease;
}

.amenity-option:hover {
  transform: translateY(-1px);
  border-color: rgba(201, 169, 110, 0.55);
}

.amenity-option--selected {
  border-color: #c9a96e;
  background: #f7f0df;
}

.amenity-option__image {
  width: 38px;
  height: 38px;
  border-radius: 12px;
  object-fit: cover;
  background: #f1eee8;
  flex-shrink: 0;
}

.amenity-option__name {
  flex: 1;
  font-size: 14px;
  font-weight: 600;
}

.amenity-option__check {
  width: 22px;
  height: 22px;
  border-radius: 999px;
  display: none;
  align-items: center;
  justify-content: center;
  background: #111111;
  color: #ffffff;
  font-size: 13px;
  font-weight: 700;
}

.amenity-option--selected .amenity-option__check {
  display: inline-flex;
}

.images-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
  margin-top: 8px;
}

.image-item {
  position: relative;
  overflow: hidden;
  height: 120px;
  border-radius: 16px;
  border: 2px solid transparent;
  background: #f1eee8;
}

.image-item--main {
  border-color: #c9a96e;
}

.image-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.image-item__badge {
  position: absolute;
  top: 8px;
  left: 8px;
  padding: 5px 8px;
  border-radius: 999px;
  background: #c9a96e;
  color: #111;
  font-size: 11px;
  font-weight: 700;
}

.image-item__overlay {
  position: absolute;
  left: 8px;
  right: 8px;
  bottom: 8px;
  display: flex;
  gap: 6px;
}

.image-item__overlay button {
  flex: 1;
  border: none;
  border-radius: 999px;
  padding: 7px 8px;
  background: rgba(17, 17, 17, 0.82);
  color: #fff;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
}

.image-item__overlay .danger-text {
  background: rgba(157, 43, 43, 0.9);
}

.helper-text {
  margin: 0;
  font-size: 13px;
  color: rgba(17, 17, 17, 0.55);
}

.switches {
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 10px;
  min-height: 72px;
}

.switch-row {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: #111;
}

.form-footer {
  margin-top: 18px;
}

.submit-btn,
.icon-action {
  border: none;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.2s ease, background 0.2s ease, opacity 0.2s ease;
}

.submit-btn {
  gap: 8px;
  padding: 12px 18px;
  border-radius: 14px;
  background: #111;
  color: #fff;
  font-size: 14px;
  font-weight: 600;
}

.submit-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.icon-action {
  width: 44px;
  height: 44px;
  border-radius: 14px;
  background: #f5f1ea;
  color: #111;
}

.icon-action--primary {
  background: #111;
  color: #fff;
}

.icon-action--danger {
  background: #fdecec;
  color: #9d2b2b;
}

.icon-action:hover,
.submit-btn:hover {
  transform: translateY(-1px);
}

.alert {
  margin-bottom: 16px;
  padding: 14px 16px;
  border-radius: 14px;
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

.preview-card {
  overflow: hidden;
  border-radius: 24px;
  background: #0f0f12;
}

.preview-image {
  height: 260px;
  background: #1c1c22;
}

.preview-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.preview-empty {
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: center;
  justify-content: center;
  color: rgba(255, 255, 255, 0.72);
  font-size: 14px;
}

.preview-content {
  padding: 24px;
  color: #fff;
}

.preview-content span {
  color: #c9a96e;
  font-size: 12px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
}

.preview-content h3 {
  margin: 12px 0;
  font-family: 'Playfair Display', serif;
  font-size: 32px;
}

.preview-content p {
  color: rgba(255, 255, 255, 0.72);
  line-height: 1.7;
}

.preview-stats {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin-top: 14px;
}

.preview-stats strong {
  padding: 8px 10px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.1);
  font-size: 12px;
}

.table-panel {
  margin-top: 20px;
}

.table-wrapper {
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th,
td {
  padding: 14px 12px;
  text-align: left;
  border-bottom: 1px solid rgba(17, 17, 17, 0.06);
  font-size: 14px;
}

th {
  color: rgba(17, 17, 17, 0.56);
  font-weight: 600;
}

.complex-cell {
  display: flex;
  align-items: center;
  gap: 12px;
}

.complex-cell img {
  width: 72px;
  height: 48px;
  object-fit: cover;
  border-radius: 10px;
}

.complex-cell div {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.complex-cell span {
  color: rgba(17, 17, 17, 0.55);
  font-size: 13px;
}

.status {
  display: inline-flex;
  padding: 8px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
}

.status--active {
  background: #ecf8ef;
  color: #206b36;
}

.status--featured {
  background: #f7f0df;
  color: #9c6b1e;
}

.status--inactive {
  background: #f3f3f3;
  color: #666;
}

.row-actions {
  display: flex;
  gap: 8px;
}

.empty-state {
  padding: 22px 0;
  color: rgba(17, 17, 17, 0.6);
  font-size: 14px;
}

@media (max-width: 1100px) {
  .content-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .complexes-page {
    padding: 20px;
  }

  .page-header {
    flex-direction: column;
  }

  .form-row {
    grid-template-columns: 1fr;
  }

  .amenities-select {
    grid-template-columns: 1fr;
  }

  .images-grid {
    grid-template-columns: 1fr 1fr;
  }
}
</style>
>>>>>>> 27bdd21 (Devrim_Caesar_Project)
