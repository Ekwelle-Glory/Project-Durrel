<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import { updateCity, createCity, deleteCity } from '../../features/admins/cities/city.api'
import { getAdminCountries, updateCountry, createCountry, deleteCountry } from '../../features/admins/countries/country.api'
import type { City } from '../../features/admins/cities/city.types'
import type { Country } from '../../features/admins/countries/country.types'
import { mdiDelete, mdiPencil } from '@mdi/js'
import BaseIcon from '../../components/BaseIcon.vue'

type CountryWithCities = Country & {
  cities?: City[]
}

const countries = ref<CountryWithCities[]>([])
const selectedCountryId = ref<number | null>(null)
const loading = ref(false)
const savingCountry = ref(false)
const savingCity = ref(false)

const countryForm = reactive({
  id: null as number | null,
  name: '',
  code: '',
})

const cityForm = reactive({
  id: null as number | null,
  name: '',
  slug: '',
})

// Fonction pour générer le slug automatiquement
function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '')
}

function updateCityName(event: Event) {
  const target = event.target as HTMLInputElement
  cityForm.name = target.value
  cityForm.slug = generateSlug(target.value)
}

const selectedCountry = computed<CountryWithCities | null>(() => {
  return countries.value.find((country) => country.id === selectedCountryId.value) ?? null
})

const selectedCities = computed<City[]>(() => {
  return selectedCountry.value?.cities ?? []
})

async function loadCountries() {
  loading.value = true

  try {
    countries.value = (await getAdminCountries()) as CountryWithCities[]

    if (!selectedCountryId.value && countries.value.length > 0) {
      selectedCountryId.value = countries.value[0].id
    }
  } finally {
    loading.value = false
  }
}

function resetCountryForm() {
  countryForm.id = null
  countryForm.name = ''
  countryForm.code = ''
}

function resetCityForm() {
  cityForm.id = null
  cityForm.name = ''
  cityForm.slug = ''
}

function editCountry(country: Country) {
  countryForm.id = country.id
  countryForm.name = country.name
  countryForm.code = country.code ?? ''
}

function editCity(city: City) {
  cityForm.id = city.id
  cityForm.name = city.name
  cityForm.slug = city.slug || generateSlug(city.name)
}

async function submitCountry() {
  if (!countryForm.name.trim()) return

  savingCountry.value = true

  try {
    const payload = {
      name: countryForm.name.trim(),
      code: countryForm.code.trim() || null,
    }

    if (countryForm.id) {
      await updateCountry(countryForm.id, payload)
    } else {
      await createCountry(payload)
    }

    resetCountryForm()
    await loadCountries()
  } finally {
    savingCountry.value = false
  }
}

async function submitCity() {
  if (!selectedCountryId.value || !cityForm.name.trim()) return

  savingCity.value = true

  try {
    const payload = {
      name: cityForm.name.trim(),
      slug: cityForm.slug || generateSlug(cityForm.name),
      countryId: selectedCountryId.value,
    }

    if (cityForm.id) {
      await updateCity(cityForm.id, payload)
    } else {
      await createCity(payload)
    }

    resetCityForm()
    await loadCountries()
  } finally {
    savingCity.value = false
  }
}

async function removeCountry(country: Country) {
  const confirmed = window.confirm(`Supprimer le pays "${country.name}" ?`)
  if (!confirmed) return

  await deleteCountry(country.id)

  if (selectedCountryId.value === country.id) {
    selectedCountryId.value = null
  }

  await loadCountries()
}

async function removeCity(city: City) {
  const confirmed = window.confirm(`Supprimer la ville "${city.name}" ?`)
  if (!confirmed) return

  await deleteCity(city.id)
  await loadCountries()
}

onMounted(loadCountries)
</script>

<template>
  <section class="admin-main">

    <!-- HEADER -->
    <header class="admin-main__header">
      <div>
        <span class="admin-main__eyebrow">Administration</span>
        <h2 class="admin-main__title">Localisation</h2>
        <p class="admin-main__subtitle">
          Gestion des pays et des villes utilisées dans les complexes et résidences.
        </p>
      </div>

      <button class="primary-btn" @click="loadCountries">
        Rafraîchir
      </button>
    </header>

    <div class="admin-main__grid">

      <!-- COUNTRIES -->
      <section class="admin-card">
        <div class="admin-card__header">
          <h3 class="admin-card__title">Pays</h3>
          <button class="ghost-btn" @click="resetCountryForm">Nouveau</button>
        </div>

        <form class="admin-form" @submit.prevent="submitCountry">
          <input v-model="countryForm.name" placeholder="Nom du pays" class="input" />
          <input v-model="countryForm.code" placeholder="Code (CM, CA...)" class="input" />

          <div class="form-actions">
            <button class="primary-btn" type="submit">Enregistrer</button>
          </div>
        </form>

        <div v-if="loading" class="empty-state">Chargement...</div>

        <div v-else class="list">
          <div v-for="country in countries" :key="country.id" class="list-item"
            :class="{ active: selectedCountryId === country.id }" @click="selectedCountryId = country.id">
            <div>
              <strong>{{ country.name }}</strong>
              <span> - {{ country.code || '—' }}</span>
            </div>
            <div class="actions">
              <button class="icon-btn" type="button" @click.stop="editCountry(country)">
                <BaseIcon :path="mdiPencil" class="icon-btn__icon" />
              </button>

              <button class="icon-btn icon-btn--danger" @click.stop="removeCountry(country)" title="Supprimer">
                <BaseIcon :path="mdiDelete" class="icon-btn__icon" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <!-- CITIES -->
      <section class="admin-card">
        <div class="admin-card__header">
          <h3 class="admin-card__title">Villes</h3>
          <button class="ghost-btn" @click="resetCityForm">Nouvelle</button>
        </div>

        <form v-if="selectedCountryId" class="admin-form" @submit.prevent="submitCity">
          <input v-model="cityForm.name" @input="updateCityName" placeholder="Nom de la ville" class="input" />
          <input v-model="cityForm.slug" placeholder="Slug (auto-généré)" class="input" disabled />
          <button class="primary-btn">{{ cityForm.id ? 'Modifier' : 'Ajouter' }}</button>
        </form>

        <div v-if="!selectedCountryId" class="empty-state">
          Sélectionne un pays
        </div>

        <div v-else-if="selectedCities.length === 0" class="empty-state">
          Aucune ville
        </div>

        <div v-else class="list">
          <div v-for="city in selectedCities" :key="city.id" class="list-item">
            <span>{{ city.name }}</span>

            <div class="actions">
              <button class="icon-btn" @click="editCity(city)">
                <BaseIcon :path="mdiPencil" class="icon-btn__icon" />
              </button>

              <button class="icon-btn icon-btn--danger" @click="removeCity(city)">
                <BaseIcon :path="mdiDelete" class="icon-btn__icon" />
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>

  </section>
</template>
<<<<<<< HEAD
=======

<style scoped>
.admin-main {
  padding: 20px 24px;
}

/* HEADER */
.admin-main__header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 20px;
  margin-bottom: 24px;
}

.admin-main__title {
  font-size: 30px;
  font-weight: 600;
}

.admin-main__subtitle {
  color: #666;
  font-size: 14px;
}

/* GRID */
.admin-main__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

/* CARD */
.admin-card {
  background: #fff;
  border-radius: 16px;
  padding: 18px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.04);
}

.admin-card__header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 12px;
}

/* FORM */
.admin-form {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 16px;
}

.admin-form.row {
  flex-direction: row;
}

.input {
  border: 1px solid #ddd;
  padding: 10px;
  border-radius: 10px;
}

.flex {
  flex: 1;
}

/* LIST */
.list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.list-item {
  display: flex;
  justify-content: space-between;
  padding: 10px;
  border-radius: 10px;
  cursor: pointer;
  border: 1px solid #eee;
}

.list-item:hover {
  background: #f9f9f9;
}

.list-item.active {
  background: #f3eee7;
}

/* ACTIONS */
.actions {
  display: flex;
  gap: 8px;
}

/* BUTTONS */
.primary-btn {
  padding: 12px 18px;
  border-radius: 14px;
  background: #111;
  color: #fff;
  font-size: 14px;
}

.ghost-btn {
  background: #eee;
  padding: 5px;
  height: 45px;
  width: 70px;
  border-radius: 10px;
  cursor: pointer;
}

/* EMPTY */
.empty-state {
  text-align: center;
  padding: 20px;
  color: #888;
}

.actions {
  display: flex;
  gap: 6px;
}

.icon-btn {
  width: 34px;
  height: 34px;
  border-radius: 10px;
  border: none;
  background: #f5f1ea;
  color: #111111;
  /* important */
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0;
  /* important */
  transition: all 0.2s ease;
}

.icon-btn:hover {
  transform: translateY(-1px);
  background: #ece7df;
  color: #111111;
}

.icon-btn--danger {
  background: #fdecec;
  color: #9d2b2b;
  /* important */
}

.icon-btn--danger:hover {
  background: #f8dada;
  color: #9d2b2b;
}

.icon-btn__icon {
  display: block;
  width: 18px;
  height: 18px;
}
</style>
>>>>>>> 27bdd21 (Devrim_Caesar_Project)
