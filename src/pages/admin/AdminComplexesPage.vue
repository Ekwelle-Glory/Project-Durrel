<template>
  <main class="complexes-page">
    <header class="page-header">
      <div>
        <p class="page-kicker">Administration</p>
        <h1>Complexes</h1>
        <p>Gestion des complexes immobiliers, villes, commodités et images.</p>
      </div>

      <button class="icon-action icon-action--primary" type="button" title="Nouveau complexe" @click="resetForm">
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
            <h2>{{ isEditing ? 'Modifier le complexe' : 'Ajouter un complexe' }}</h2>
            <p>{{ isEditing ? 'Mise à jour du complexe sélectionné.' : 'Création d’un complexe immobilier.' }}</p>
          </div>

          <button v-if="isEditing" class="icon-action" type="button" title="Annuler" @click="resetForm">
            <BaseIcon :path="mdiClose" />
          </button>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label for="name">Nom</label>
            <input id="name" v-model="form.name" type="text" required />
          </div>

          <div class="form-group">
            <label for="slug">Slug</label>
            <input id="slug" v-model="form.slug" type="text" required />
          </div>
        </div>

        <div class="form-group">
          <label for="cityId">Ville</label>
          <select id="cityId" v-model.number="form.cityId" required>
            <option :value="0">Sélectionner une ville</option>
            <option v-for="city in cities" :key="city.id" :value="city.id">
              {{ city.name }}
            </option>
          </select>
        </div>

        <div class="form-group">
          <label for="address">Adresse</label>
          <input id="address" v-model="form.address" type="text" />
        </div>

        <div class="form-group">
          <label for="description">Description</label>
          <textarea id="description" v-model="form.description" rows="4" />
        </div>

        <div class="form-group">
          <label>Commodités</label>

          <div class="amenities-box">
            <label v-for="amenity in amenities" :key="amenity.id" class="check-item">
              <input v-model="form.amenityIds" type="checkbox" :value="amenity.id" />
              <span>{{ amenity.name }}</span>
            </label>
          </div>
        </div>

        <div class="form-group">
          <label for="imageFile">Image principale</label>
          <input id="imageFile" type="file" accept="image/*" @change="handleImageSelected" />

          <input v-model="form.imagePath" type="text" placeholder="URL générée après upload" readonly />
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
              {{ isUploadingImage ? 'Upload...' : isSubmitting ? 'Enregistrement...' : isEditing ? 'Mettre à jour' : 'Créer' }}
            </span>
          </button>
        </div>
      </form>

      <section class="panel preview-panel">
        <div class="panel-header">
          <div>
            <h2>Aperçu</h2>
            <p>Résumé du complexe avant sauvegarde.</p>
          </div>
        </div>

        <div class="preview-card">
          <div class="preview-image">
            <img v-if="form.imagePath" :src="form.imagePath" alt="Aperçu complexe" />
            <div v-else class="preview-empty">
              <BaseIcon :path="mdiImageOutline" />
              <span>Aucune image sélectionnée</span>
            </div>
          </div>

          <div class="preview-content">
            <span>{{ selectedCityName || 'Ville non sélectionnée' }}</span>
            <h3>{{ form.name || 'Nom du complexe' }}</h3>
            <p>{{ form.description || 'La description apparaîtra ici.' }}</p>
            <strong>{{ form.amenityIds.length }} commodité(s)</strong>
          </div>
        </div>
      </section>
    </section>

    <section class="panel table-panel">
      <div class="panel-header">
        <div>
          <h2>Liste des complexes</h2>
          <p>{{ complexes.length }} complexe(s) enregistré(s).</p>
        </div>

        <button class="icon-action" type="button" title="Rafraîchir" @click="loadInitialData">
          <BaseIcon :path="mdiRefresh" />
        </button>
      </div>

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

                  <button class="icon-action icon-action--danger" type="button" title="Supprimer" @click="handleDelete(complex.id)">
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
} from '../../features/admins/complexes/types'

import { getAdminCities } from '../../features/admins/cities/api'
import type { City } from '../../features/admins/cities/types'

import { getAdminAmenities } from '../../features/admins/amenities/api'
import type { Amenity } from '../../features/admins/amenities/types'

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
const editingId = ref<number | null>(null)

const selectedImageFile = ref<File | null>(null)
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
  imagePath: '',
})

const orderedComplexes = computed(() =>
  [...complexes.value].sort((a, b) => a.sortOrder - b.sortOrder),
)

const selectedCityName = computed(() => {
  return cities.value.find((city) => city.id === form.value.cityId)?.name ?? ''
})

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
    imagePath: '',
  }

  selectedImageFile.value = null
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

function handleImageSelected(event: Event) {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0] || null

  selectedImageFile.value = file

  if (file) {
    form.value.imagePath = URL.createObjectURL(file)
  }
}

function startEdit(complex: Complex) {
  clearMessages()

  isEditing.value = true
  editingId.value = complex.id

  const mainImage =
    complex.images?.find((image) => image.isMain)?.imagePath ||
    complex.images?.[0]?.imagePath ||
    ''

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
    imagePath: mainImage,
  }

  selectedImageFile.value = null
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

  let finalImagePath = form.value.imagePath.trim()

  if (selectedImageFile.value) {
    isUploadingImage.value = true
    const uploadResult = await uploadComplexImage(selectedImageFile.value)
    finalImagePath = uploadResult.publicUrl
    form.value.imagePath = uploadResult.publicUrl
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
      ? [
          {
            imagePath: finalImagePath,
            isMain: true,
            isActive: true,
            sortOrder: 0,
          },
        ]
      : [],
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