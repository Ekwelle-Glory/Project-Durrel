<<<<<<< HEAD
<template>
  <div class="admin-layout">
    <AdminSidebar active-key="residences" />

    <main class="admin-main">
      <header class="page-header">
        <div>
          <p class="page-kicker">Administration</p>
          <h1>Résidences</h1>
        </div>
        <button class="icon-action" type="button" @click="resetForm">Nouveau</button>
      </header>

      <p v-if="errorMessage" class="alert alert--error">{{ errorMessage }}</p>
      <p v-if="successMessage" class="alert alert--success">{{ successMessage }}</p>

      <section class="content-grid">
        <form class="panel" @submit.prevent="handleSubmit">
          <h2>{{ isEditing ? 'Modifier' : 'Créer' }} une résidence</h2>

          <input v-model="form.name" type="text" placeholder="Nom" required />
          <input v-model="form.slug" type="text" placeholder="Slug" required />
          <textarea v-model="form.description" rows="3" placeholder="Description" />

          <div class="three-col">
            <input v-model.number="form.price" type="number" min="0" placeholder="Prix" />
            <input v-model.number="form.surface" type="number" min="0" placeholder="Surface" />
            <input v-model.number="form.bedrooms" type="number" min="0" placeholder="Chambres" />
          </div>

          <div class="three-col">
            <input v-model.number="form.bathrooms" type="number" min="0" placeholder="SDB" />
            <select v-model.number="form.cityId">
              <option :value="0">Ville</option>
              <option v-for="city in cities" :key="city.id" :value="city.id">{{ city.name }}</option>
            </select>
            <select v-model.number="form.complexId">
              <option :value="0">Complexe</option>
              <option v-for="complex in complexes" :key="complex.id" :value="complex.id">{{ complex.name }}</option>
            </select>
          </div>

          <div class="amenities-box">
            <label v-for="amenity in amenities" :key="amenity.id">
              <input v-model="form.amenityIds" type="checkbox" :value="amenity.id" />
              {{ amenity.name }}
            </label>
          </div>

          <input type="file" accept="image/*" @change="handleImageSelected" />
          <input v-model="form.imagePath" type="text" readonly placeholder="URL uploadée" />

          <div class="row">
            <input v-model.number="form.sortOrder" type="number" min="0" placeholder="Ordre" />
            <label><input v-model="form.isActive" type="checkbox" /> Active</label>
            <label><input v-model="form.isFeatured" type="checkbox" /> Vedette</label>
          </div>

          <button class="icon-action" type="submit" :disabled="isSubmitting">
            {{ isUploadingImage ? 'Upload...' : isSubmitting ? 'Enregistrement...' : isEditing ? 'Mettre à jour' : 'Créer' }}
          </button>
        </form>

        <section class="panel">
          <h2>Liste des résidences</h2>

          <p v-if="isLoading">Chargement...</p>
          <p v-else-if="!residences.length">Aucune résidence.</p>

          <table v-else>
            <thead>
              <tr>
                <th>Nom</th>
                <th>Complexe</th>
                <th>Ville</th>
                <th>Prix</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="residence in orderedResidences" :key="residence.id">
                <td>{{ residence.name }}</td>
                <td>{{ residence.complex?.name || '—' }}</td>
                <td>{{ residence.city?.name || '—' }}</td>
                <td>{{ residence.price || 0 }}</td>
                <td>
                  <button type="button" @click="startEdit(residence)">Modifier</button>
                  <button type="button" @click="handleDelete(residence.id)">Supprimer</button>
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
import { getAdminComplexes } from '../../features/admins/complexes/complex.api'
import type { Complex } from '../../features/admins/complexes/complex.types'
import {
  createResidence,
  deleteResidence,
  getAdminResidences,
  updateResidence,
  uploadResidenceImage,
} from '../../features/admins/residences/residence.api'
import type {
  CreateResidencePayload,
  Residence,
  UpdateResidencePayload,
} from '../../features/admins/residences/residence.types'

interface ResidenceFormState {
  name: string
  slug: string
  description: string
  price: number
  surface: number
  bedrooms: number
  bathrooms: number
  complexId: number
  cityId: number
  isFeatured: boolean
  isActive: boolean
  sortOrder: number
  amenityIds: number[]
  imagePath: string
=======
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

import { getAdminComplexes } from '../../features/admins/complexes/complex.api'
import type { Complex } from '../../features/admins/complexes/complex.types'

import { getAdminAmenities } from '../../features/admins/aminities/amenity.api'
import type { Amenity } from '../../features/admins/aminities/amenity.types'

import {
    createResidence,
    deleteResidence,
    getAdminResidences,
    updateResidence,
    uploadResidenceImage,
} from '../../features/admins/residences/residence.api'

import type {
    Residence,
    CreateResidencePayload,
    UpdateResidencePayload,
    ResidenceStatus,
    ResidenceType,
} from '../../features/admins/residences/residence.types'

interface ResidenceFormImage {
    imagePath: string
    previewUrl: string
    isMain: boolean
    isActive: boolean
    sortOrder: number
    file?: File
}

interface ResidenceFormState {
    title: string
    slug: string
    type: ResidenceType
    price: string
    description: string
    complexId: number
    currency: string
    status: ResidenceStatus
    isFeatured: boolean
    isActive: boolean
    sortOrder: number
    amenityIds: number[]
    images: ResidenceFormImage[]
>>>>>>> 27bdd21 (Devrim_Caesar_Project)
}

const residences = ref<Residence[]>([])
const complexes = ref<Complex[]>([])
<<<<<<< HEAD
const cities = ref<City[]>([])
const amenities = ref<Amenity[]>([])
=======
const amenities = ref<Amenity[]>([])

>>>>>>> 27bdd21 (Devrim_Caesar_Project)
const isLoading = ref(false)
const isSubmitting = ref(false)
const isEditing = ref(false)
const isUploadingImage = ref(false)
<<<<<<< HEAD
const selectedImageFile = ref<File | null>(null)
const editingId = ref<number | null>(null)
=======
const editingId = ref<number | null>(null)

>>>>>>> 27bdd21 (Devrim_Caesar_Project)
const errorMessage = ref<string | null>(null)
const successMessage = ref<string | null>(null)

const form = ref<ResidenceFormState>({
<<<<<<< HEAD
  name: '', slug: '', description: '', price: 0, surface: 0, bedrooms: 0, bathrooms: 0,
  complexId: 0, cityId: 0, isFeatured: false, isActive: true, sortOrder: 0, amenityIds: [], imagePath: '',
})

const orderedResidences = computed(() =>
  [...residences.value].sort((a, b) => a.sortOrder - b.sortOrder),
)

function resetForm() {
  form.value = {
    name: '', slug: '', description: '', price: 0, surface: 0, bedrooms: 0, bathrooms: 0,
    complexId: 0, cityId: 0, isFeatured: false, isActive: true, sortOrder: 0, amenityIds: [], imagePath: '',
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
  errorMessage.value = null
  try {
    const [residencesResult, complexesResult, citiesResult, amenitiesResult] = await Promise.all([
      getAdminResidences(),
      getAdminComplexes(),
      getAdminCities(),
      getAdminAmenities(),
    ])

    residences.value = residencesResult
    complexes.value = complexesResult
    cities.value = citiesResult
    amenities.value = amenitiesResult
  } catch {
    errorMessage.value = 'Impossible de charger les données.'
  } finally {
    isLoading.value = false
  }
}

function startEdit(residence: Residence) {
  isEditing.value = true
  editingId.value = residence.id
  form.value = {
    name: residence.name,
    slug: residence.slug,
    description: residence.description ?? '',
    price: residence.price ?? 0,
    surface: residence.surface ?? 0,
    bedrooms: residence.bedrooms ?? 0,
    bathrooms: residence.bathrooms ?? 0,
    complexId: residence.complexId ?? 0,
    cityId: residence.cityId ?? 0,
    isFeatured: residence.isFeatured,
    isActive: residence.isActive,
    sortOrder: residence.sortOrder,
    amenityIds: residence.amenities?.map((item) => item.amenityId) ?? [],
    imagePath: residence.images?.find((image) => image.isMain)?.imagePath ?? residence.images?.[0]?.imagePath ?? '',
  }
  selectedImageFile.value = null
}

async function buildPayload(): Promise<CreateResidencePayload | UpdateResidencePayload | null> {
  if (!form.value.name.trim() || !form.value.slug.trim()) return null

  let finalImagePath = form.value.imagePath.trim()
  if (selectedImageFile.value) {
    isUploadingImage.value = true
    const uploadResult = await uploadResidenceImage(selectedImageFile.value)
    finalImagePath = uploadResult.publicUrl
    form.value.imagePath = finalImagePath
  }

  return {
    name: form.value.name.trim(),
    slug: form.value.slug.trim(),
    description: form.value.description.trim() || null,
    price: Number(form.value.price) || null,
    surface: Number(form.value.surface) || null,
    bedrooms: Number(form.value.bedrooms) || null,
    bathrooms: Number(form.value.bathrooms) || null,
    complexId: form.value.complexId || null,
    cityId: form.value.cityId || null,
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
  errorMessage.value = null
  successMessage.value = null

  try {
    const payload = await buildPayload()
    if (!payload) {
      errorMessage.value = 'Nom et slug sont obligatoires.'
      return
    }

    if (isEditing.value && editingId.value !== null) {
      await updateResidence(editingId.value, payload as UpdateResidencePayload)
      successMessage.value = 'Résidence mise à jour.'
    } else {
      await createResidence(payload as CreateResidencePayload)
      successMessage.value = 'Résidence créée.'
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
  if (!window.confirm('Supprimer cette résidence ?')) return

  try {
    await deleteResidence(id)
    residences.value = residences.value.filter((item) => item.id !== id)
    successMessage.value = 'Résidence supprimée.'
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
.three-col { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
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
  .three-col { grid-template-columns: 1fr; }
}
</style>
=======
    title: '',
    slug: '',
    description: '',
    type: 'APARTMENT',
    price: '',
    complexId: 0,
    currency: 'GPB',
    status: 'DRAFT',
    isFeatured: false,
    isActive: true,
    sortOrder: 0,
    amenityIds: [],
    images: [],
})

const orderedResidences = computed(() =>
    [...residences.value].sort((a, b) => a.sortOrder - b.sortOrder),
)

const selectedComplexName = computed(() => {
    return complexes.value.find((complex) => complex.id === form.value.complexId)?.name ?? ''
})

function clearMessages() {
    errorMessage.value = null
    successMessage.value = null
}

function resetForm() {
    form.value = {
        title: '',
        slug: '',
        description: '',
        type: 'APARTMENT',
        complexId: 0,
        price: '',
        currency: 'GPB',
        status: 'DRAFT',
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

        const [residencesResult, complexesResult, amenitiesResult] = await Promise.all([
            getAdminResidences(),
            getAdminComplexes(),
            getAdminAmenities(),
        ])

        residences.value = residencesResult
        complexes.value = complexesResult
        amenities.value = amenitiesResult
    } catch (error) {
        console.error(error)
        errorMessage.value = 'Impossible de charger les données.'
    } finally {
        isLoading.value = false
    }
}

const mainPreviewImage = computed(() => {
    return (
        form.value.images.find((image) => image.isMain)?.previewUrl ||
        form.value.images[0]?.previewUrl ||
        ''
    )
})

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

function getResidenceMainImage(residence: Residence) {
    return (
        residence.images?.find((image) => image.isMain)?.imagePath ||
        residence.images?.[0]?.imagePath ||
        'https://placehold.co/120x80?text=Image'
    )
}

function startEdit(residence: Residence) {
    clearMessages()

    isEditing.value = true
    editingId.value = residence.id

    form.value = {
        title: residence.title,
        slug: residence.slug,
        description: residence.description ?? '',
        type: residence.type,
        complexId: residence.complexId,
        price: residence.price ?? '',
        currency: residence.currency ?? 'GPB',
        status: residence.status,
        isFeatured: residence.isFeatured,
        isActive: residence.isActive,
        sortOrder: residence.sortOrder,
        amenityIds: residence.amenities?.map((item) => item.amenityId) ?? [],
        images:
            residence.images?.map((image, index) => ({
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

async function buildPayload(): Promise<CreateResidencePayload | UpdateResidencePayload | null> {
    if (!form.value.title.trim()) {
        errorMessage.value = 'Le titre est obligatoire.'
        return null
    }

    if (!form.value.slug.trim()) {
        errorMessage.value = 'Le slug est obligatoire.'
        return null
    }

    if (!form.value.complexId) {
        errorMessage.value = 'Le complexe est obligatoire.'
        return null
    }

    isUploadingImage.value = true

    const uploadedImages = await Promise.all(
        form.value.images.map(async (image, index) => {
            let finalImagePath = image.imagePath

            if (image.file) {
                const uploadResult = await uploadResidenceImage(image.file)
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
        title: form.value.title.trim(),
        slug: form.value.slug.trim(),
        description: form.value.description.trim() || null,
        complexId: form.value.complexId,
        type: form.value.type,
        price: form.value.price.trim() || null,
        currency: form.value.currency.trim() || 'GPB',
        status: form.value.status,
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
            await updateResidence(editingId.value, payload as UpdateResidencePayload)
            successMessage.value = 'Résidence mise à jour avec succès.'
        } else {
            await createResidence(payload as CreateResidencePayload)
            successMessage.value = 'Résidence créée avec succès.'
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
    const confirmed = window.confirm('Voulez-vous vraiment supprimer cette résidence ?')
    if (!confirmed) return

    try {
        clearMessages()

        await deleteResidence(id)
        residences.value = residences.value.filter((residence) => residence.id !== id)
        successMessage.value = 'Résidence supprimée avec succès.'

        if (editingId.value === id) {
            resetForm()
        }
    } catch (error) {
        console.error(error)
        errorMessage.value = 'Impossible de supprimer cette résidence.'
    }
}

onMounted(() => {
    loadInitialData()
})
</script>

<template>
    <main class="residences-page">
        <header class="page-header">
            <div>
                <p class="page-kicker">Administration</p>
                <h1>Résidences</h1>
                <p>Gestion des résidences, rattachement aux complexes, commodités et images.</p>
            </div>

            <button class="icon-action icon-action--primary" type="button" title="Nouvelle résidence"
                @click="resetForm">
                <BaseIcon :path="mdiPlus" />
            </button>
        </header>

        <div v-if="errorMessage" class="alert alert--error">
            {{ errorMessage }}
        </div>

        <div v-if="successMessage" class="alert alert--success">
            {{ successMessage }}
        </div>

        <section class="content-grid">
            <form class="panel form-panel" @submit.prevent="handleSubmit">
                <div class="panel-header">
                    <div>
                        <h2>{{ isEditing ? 'Modifier la résidence' : 'Ajouter une résidence' }}</h2>
                        <p>{{ isEditing ? 'Mise à jour de la résidence sélectionnée.' : 'Création d’une nouvelle résidence.' }}</p>
                    </div>

                    <button v-if="isEditing" class="icon-action" type="button" title="Annuler" @click="resetForm">
                        <BaseIcon :path="mdiClose" />
                    </button>
                </div>

                <div class="form-row">
                    <div class="form-group">
                        <label for="title">Titre</label>
                        <input id="title" v-model="form.title" type="text" required />
                    </div>

                    <div class="form-group">
                        <label for="slug">Slug</label>
                        <input id="slug" v-model="form.slug" type="text" required />
                    </div>
                </div>

                <div class="form-group">
                    <label for="complexId">Complexe</label>
                    <select id="complexId" v-model.number="form.complexId" required>
                        <option :value="0">Sélectionner un complexe</option>
                        <option v-for="complex in complexes" :key="complex.id" :value="complex.id">
                            {{ complex.name }}
                        </option>
                    </select>
                </div>

                <div class="form-group">
                    <label for="type">Type de résidence</label>
                    <select id="type" v-model="form.type" required>
                        <option value="STUDIO">Studio</option>
                        <option value="APARTMENT">Appartement</option>
                        <option value="PENTHOUSE">Penthouse</option>
                        <option value="VILLA">Villa</option>
                        <option value="HOUSE">Maison</option>
                        <option value="DUPLEX">Duplex</option>
                    </select>
                </div>

                <div class="form-group">
                    <label for="description">Description</label>
                    <textarea id="description" v-model="form.description" rows="4" />
                </div>

                <div class="form-row">
                    <div class="form-group">
                        <label for="price">Prix</label>
                        <input id="price" v-model="form.price" type="text" placeholder="4200000.00" />
                    </div>

                    <div class="form-group">
                        <label for="currency">Devise</label>
                        <input id="currency" v-model="form.currency" type="text" />
                    </div>
                </div>

                <div class="form-group">
                    <label for="status">Statut</label>
                    <select id="status" v-model="form.status">
                        <option value="DRAFT">Brouillon</option>
                        <option value="PUBLISHED">Publié</option>
                        <option value="ARCHIVED">Archivé</option>
                    </select>
                </div>

                <div class="form-group">
                    <label>Commodités de la résidence</label>

                    <div class="amenities-select">
                        <button v-for="amenity in amenities" :key="amenity.id" type="button" class="amenity-option"
                            :class="{ 'amenity-option--selected': isAmenitySelected(amenity.id) }"
                            @click="toggleAmenity(amenity.id)">
                            <img :src="getAmenityImage(amenity)" :alt="amenity.name" class="amenity-option__image" />

                            <span class="amenity-option__name">
                                {{ amenity.name }}
                            </span>

                            <span class="amenity-option__check">✓</span>
                        </button>
                    </div>
                </div>

                <div class="form-group">
                    <label for="imageFiles">Images de la résidence</label>

                    <input id="imageFiles" type="file" accept="image/*" multiple @change="handleImagesSelected" />

                    <div v-if="form.images.length" class="images-grid">
                        <div v-for="(image, index) in form.images" :key="`${image.previewUrl}-${index}`"
                            class="image-item" :class="{ 'image-item--main': image.isMain }">
                            <img :src="image.previewUrl" alt="Image résidence" />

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
                    </button>
                </div>
            </form>

            <section class="panel preview-panel">
                <div class="panel-header">
                    <div>
                        <h2>Aperçu</h2>
                        <p>Résumé de la résidence avant sauvegarde.</p>
                    </div>
                </div>

                <div class="preview-card">
                    <div class="preview-image">
                        <img v-if="mainPreviewImage" :src="mainPreviewImage" alt="Aperçu résidence" />
                        <div v-else class="preview-empty">
                            <BaseIcon :path="mdiImageOutline" />
                            <span>Aucune image sélectionnée</span>
                        </div>
                    </div>

                    <div class="preview-content">
                        <span>{{ selectedComplexName || 'Complexe non sélectionné' }}</span>
                        <h3>{{ form.title || 'Nom de la résidence' }}</h3>
                        <p>{{ form.description || 'La description apparaîtra ici.' }}</p>
                        <div class="preview-stats">
                            <!-- <strong>{{ form.amenityIds.length }} commodité(s)</strong> -->
                            <strong>{{ form.images.length }} image(s)</strong>
                        </div>
                    </div>
                </div>
            </section>
        </section>

        <section class="panel table-panel">
            <div class="panel-header">
                <div>
                    <h2>Liste des résidences</h2>
                    <p>{{ residences.length }} résidence(s) enregistrée(s).</p>
                </div>

                <button class="icon-action" type="button" title="Rafraîchir" @click="loadInitialData">
                    <BaseIcon :path="mdiRefresh" />
                </button>
            </div>

            <div v-if="isLoading" class="empty-state">
                Chargement des résidences...
            </div>

            <div v-else-if="!residences.length" class="empty-state">
                Aucune résidence pour le moment.
            </div>

            <div v-else class="table-wrapper">
                <table>
                    <thead>
                        <tr>
                            <th>Ordre</th>
                            <th>Résidence</th>
                            <th>Complexe</th>
                            <th>Prix</th>
                            <th>Commodités</th>
                            <th>Statut</th>
                            <th>Vedette</th>
                            <th></th>
                        </tr>
                    </thead>

                    <tbody>
                        <tr v-for="residence in orderedResidences" :key="residence.id">
                            <td>{{ residence.sortOrder }}</td>

                            <td>
                                <div class="residence-cell">
                                    <img :src="getResidenceMainImage(residence)" alt="" />

                                    <div>
                                        <strong>{{ residence.title }}</strong>
                                        <span>{{ residence.slug }}</span>
                                    </div>
                                </div>
                            </td>

                            <td>{{ residence.complex?.name || '—' }}</td>

                            <td>
                                {{ residence.price !== null ? `${residence.price} ${residence.currency}` : '—' }}
                            </td>

                            <td>{{ residence.amenities?.length || 0 }}</td>

                            <td>
                                <span class="status" :class="`status--${residence.status.toLowerCase()}`">
                                    {{ residence.status }}
                                </span>
                            </td>

                            <td>
                                <span class="status"
                                    :class="residence.isFeatured ? 'status--featured' : 'status--inactive'">
                                    {{ residence.isFeatured ? 'Oui' : 'Non' }}
                                </span>
                            </td>

                            <td>
                                <div class="row-actions">
                                    <button class="icon-action" type="button" title="Modifier"
                                        @click="startEdit(residence)">
                                        <BaseIcon :path="mdiPencil" />
                                    </button>

                                    <button class="icon-action icon-action--danger" type="button" title="Supprimer"
                                        @click="handleDelete(residence.id)">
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
.residences-page {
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
    background: #fff;
    color: #111;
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
    background: #111;
    color: #fff;
    font-size: 13px;
    font-weight: 700;
}

.amenity-option--selected .amenity-option__check {
    display: inline-flex;
}

.switches {
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    gap: 10px;
    min-height: 72px;
}

.switch-row {
    display: inline-flex;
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

.residence-cell {
    display: flex;
    align-items: center;
    gap: 12px;
}

.residence-cell img {
    width: 72px;
    height: 48px;
    object-fit: cover;
    border-radius: 10px;
}

.residence-cell div {
    display: flex;
    flex-direction: column;
    gap: 4px;
}

.residence-cell span {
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

.status--draft {
    background: #f3f3f3;
    color: #666;
}

.status--published {
    background: #ecf8ef;
    color: #206b36;
}

.status--archived {
    background: #fdecec;
    color: #9d2b2b;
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
    .residences-page {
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

@media (max-width: 768px) {
    .images-grid {
        grid-template-columns: 1fr 1fr;
    }
}
</style>
>>>>>>> 27bdd21 (Devrim_Caesar_Project)
