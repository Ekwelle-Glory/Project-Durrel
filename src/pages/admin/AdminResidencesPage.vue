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
}

const residences = ref<Residence[]>([])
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

const form = ref<ResidenceFormState>({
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
