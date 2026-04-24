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
            <label><input v-model="form.isActive" type="checkbox" /> Actif</label>
            <label><input v-model="form.isFeatured" type="checkbox" /> Vedette</label>
          </div>

          <button class="icon-action" type="submit" :disabled="isSubmitting">
            {{ isUploadingImage ? 'Upload...' : isSubmitting ? 'Enregistrement...' : isEditing ? 'Mettre à jour' : 'Créer' }}
          </button>
        </form>

        <section class="panel">
          <h2>Liste des complexes</h2>

          <p v-if="isLoading">Chargement...</p>
          <p v-else-if="!complexes.length">Aucun complexe.</p>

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
