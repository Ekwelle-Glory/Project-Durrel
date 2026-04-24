<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'


import { updateCity, createCity, deleteCity } from '../../features/admins/cities/city.api'
import { getAdminCountries, updateCountry, createCountry, deleteCountry } from '../../features/admins/countries/country.api'
import type { City } from '../../features/admins/complexes/complex.api'
import type { Country } from '../../features/admins/countries/country.types'

const countries = ref<Country[]>([])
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
})

const selectedCountry = computed(() => {
  return countries.value.find((country) => country.id === selectedCountryId.value) ?? null
})

const selectedCities = computed(() => {
  return selectedCountry.value?.cities ?? []
})

async function loadCountries() {
  loading.value = true

  try {
    countries.value = await getAdminCountries()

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
}

function editCountry(country: Country) {
  countryForm.id = country.id
  countryForm.name = country.name
  countryForm.code = country.code ?? ''
}

function editCity(city: City) {
  cityForm.id = city.id
  cityForm.name = city.name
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
  <section class="min-h-screen bg-white px-6 py-6">
    <div class="mb-8 flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-semibold text-gray-900">
          Localisation
        </h1>
        <p class="mt-1 text-sm text-gray-500">
          Gestion des pays et des villes utilisées dans les complexes et résidences.
        </p>
      </div>

      <button
        type="button"
        class="rounded-full border border-gray-200 p-3 text-gray-500 transition hover:border-[#C8A96E] hover:text-[#C8A96E]"
        @click="loadCountries"
      >
        <i class="pi pi-refresh"></i>
      </button>
    </div>

    <div class="grid gap-6 lg:grid-cols-[0.9fr_1.3fr]">
      <!-- Countries -->
      <div class="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
        <div class="mb-5 flex items-center justify-between">
          <div>
            <h2 class="text-lg font-semibold text-gray-900">
              Pays
            </h2>
            <p class="text-sm text-gray-500">
              Base géographique principale.
            </p>
          </div>

          <button
            type="button"
            class="rounded-full bg-[#C8A96E]/10 p-3 text-[#C8A96E] transition hover:bg-[#C8A96E]/20"
            @click="resetCountryForm"
          >
            <i class="pi pi-plus"></i>
          </button>
        </div>

        <form class="mb-6 space-y-3" @submit.prevent="submitCountry">
          <input
            v-model="countryForm.name"
            type="text"
            placeholder="Nom du pays"
            class="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#C8A96E]"
          />

          <input
            v-model="countryForm.code"
            type="text"
            placeholder="Code, ex: CM, CA"
            class="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#C8A96E]"
          />

          <div class="flex justify-end gap-2">
            <button
              v-if="countryForm.id"
              type="button"
              class="rounded-full border border-gray-200 p-3 text-gray-500 transition hover:text-gray-900"
              @click="resetCountryForm"
            >
              <i class="pi pi-times"></i>
            </button>

            <button
              type="submit"
              class="rounded-full bg-[#C8A96E] p-3 text-white transition hover:opacity-90 disabled:opacity-50"
              :disabled="savingCountry"
            >
              <i class="pi pi-check"></i>
            </button>
          </div>
        </form>

        <div v-if="loading" class="py-8 text-center text-sm text-gray-400">
          Chargement...
        </div>

        <div v-else class="space-y-2">
          <button
            v-for="country in countries"
            :key="country.id"
            type="button"
            class="flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left transition"
            :class="
              selectedCountryId === country.id
                ? 'border-[#C8A96E] bg-[#C8A96E]/5'
                : 'border-gray-100 hover:border-gray-200'
            "
            @click="selectedCountryId = country.id"
          >
            <div>
              <p class="font-medium text-gray-900">
                {{ country.name }}
              </p>
              <p class="text-xs text-gray-400">
                {{ country.code || 'Aucun code' }} · {{ country.cities?.length || 0 }} ville(s)
              </p>
            </div>

            <div class="flex items-center gap-2">
              <button
                type="button"
                class="rounded-full p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
                @click.stop="editCountry(country)"
              >
                <i class="pi pi-pencil"></i>
              </button>

              <button
                type="button"
                class="rounded-full p-2 text-gray-400 transition hover:bg-red-50 hover:text-red-500"
                @click.stop="removeCountry(country)"
              >
                <i class="pi pi-trash"></i>
              </button>
            </div>
          </button>
        </div>
      </div>

      <!-- Cities -->
      <div class="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
        <div class="mb-5 flex items-center justify-between">
          <div>
            <h2 class="text-lg font-semibold text-gray-900">
              Villes
            </h2>
            <p class="text-sm text-gray-500">
              {{ selectedCountry ? selectedCountry.name : 'Sélectionne un pays' }}
            </p>
          </div>

          <button
            type="button"
            class="rounded-full bg-[#C8A96E]/10 p-3 text-[#C8A96E] transition hover:bg-[#C8A96E]/20"
            @click="resetCityForm"
            :disabled="!selectedCountryId"
          >
            <i class="pi pi-plus"></i>
          </button>
        </div>

        <form
          v-if="selectedCountryId"
          class="mb-6 flex gap-3"
          @submit.prevent="submitCity"
        >
          <input
            v-model="cityForm.name"
            type="text"
            placeholder="Nom de la ville"
            class="flex-1 rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#C8A96E]"
          />

          <button
            v-if="cityForm.id"
            type="button"
            class="rounded-full border border-gray-200 p-3 text-gray-500 transition hover:text-gray-900"
            @click="resetCityForm"
          >
            <i class="pi pi-times"></i>
          </button>

          <button
            type="submit"
            class="rounded-full bg-[#C8A96E] p-3 text-white transition hover:opacity-90 disabled:opacity-50"
            :disabled="savingCity"
          >
            <i class="pi pi-check"></i>
          </button>
        </form>

        <div
          v-if="!selectedCountryId"
          class="rounded-xl border border-dashed border-gray-200 py-16 text-center text-sm text-gray-400"
        >
          Sélectionne un pays pour gérer ses villes.
        </div>

        <div
          v-else-if="selectedCities.length === 0"
          class="rounded-xl border border-dashed border-gray-200 py-16 text-center text-sm text-gray-400"
        >
          Aucune ville enregistrée pour ce pays.
        </div>

        <div v-else class="overflow-hidden rounded-xl border border-gray-100">
          <table class="w-full text-left text-sm">
            <thead class="bg-gray-50 text-xs uppercase text-gray-400">
              <tr>
                <th class="px-4 py-3 font-medium">Ville</th>
                <th class="px-4 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>

            <tbody class="divide-y divide-gray-100">
              <tr
                v-for="city in selectedCities"
                :key="city.id"
                class="transition hover:bg-gray-50"
              >
                <td class="px-4 py-4 font-medium text-gray-800">
                  {{ city.name }}
                </td>

                <td class="px-4 py-4">
                  <div class="flex justify-end gap-2">
                    <button
                      type="button"
                      class="rounded-full p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
                      @click="editCity(city)"
                    >
                      <i class="pi pi-pencil"></i>
                    </button>

                    <button
                      type="button"
                      class="rounded-full p-2 text-gray-400 transition hover:bg-red-50 hover:text-red-500"
                      @click="removeCity(city)"
                    >
                      <i class="pi pi-trash"></i>
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </section>
</template>