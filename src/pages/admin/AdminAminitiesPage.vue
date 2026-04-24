<template>
    <main class="amenities-page">
        <header class="page-header">
            <div>
                <p class="page-kicker">Administration</p>
                <h1>Commodités</h1>
                <p>Gestion des commodités utilisées dans les complexes et résidences.</p>
            </div>

            <button class="icon-action icon-action--primary" type="button" title="Nouvelle commodité"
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
                        <h2>{{ isEditing ? 'Modifier la commodité' : 'Ajouter une commodité' }}</h2>
                        <p>{{ isEditing ? 'Mise à jour de la commodité sélectionnée.' : "Création d'une commodité réutilisable." }}
                        </p>
                    </div>

                    <button v-if="isEditing" class="icon-action" type="button" title="Annuler" @click="resetForm">
                        <BaseIcon :path="mdiClose" />
                    </button>
                </div>

                <div class="form-group">
                    <label for="name">Nom</label>
                    <input id="name" v-model="form.name" type="text" placeholder="Piscine, Parking, Sécurité..."
                        required />
                </div>

                <div class="form-group">
                    <label for="slug">Slug</label>
                    <input id="slug" v-model="form.slug" type="text" placeholder="piscine, parking..." required />
                </div>

                <div class="form-group">
                    <label for="icon">Icône</label>
                    <input id="icon" v-model="form.icon" type="text" placeholder="pool, car, shield..." />
                </div>

                <div class="form-group">
                    <label for="description">Description</label>
                    <textarea id="description" v-model="form.description" rows="4" />
                </div>

                <div class="form-row">
                    <div class="form-group">
                        <label for="sortOrder">Ordre</label>
                        <input id="sortOrder" v-model.number="form.sortOrder" type="number" min="0" />
                    </div>

                    <div class="switches">
                        <label class="switch-row">
                            <input v-model="form.isActive" type="checkbox" />
                            <span>Active</span>
                        </label>

                        <label class="switch-row">
                            <input v-model="form.isFeatured" type="checkbox" />
                            <span>Mise en avant</span>
                        </label>
                    </div>
                </div>

                <div class="form-footer">
                    <button class="submit-btn" type="submit" :disabled="isSubmitting">
                        <BaseIcon :path="isEditing ? mdiContentSave : mdiPlus" />
                        <span>{{ isSubmitting ? 'Enregistrement...' : isEditing ? 'Mettre à jour' : 'Créer' }}</span>
                    </button>
                </div>
            </form>

            <section class="panel">
                <div class="panel-header">
                    <div>
                        <h2>Résumé</h2>
                        <p>Vue rapide des commodités enregistrées.</p>
                    </div>

                    <button class="icon-action" type="button" title="Rafraîchir" @click="loadAmenities">
                        <BaseIcon :path="mdiRefresh" />
                    </button>
                </div>

                <div class="stats-grid">
                    <div class="stat-card">
                        <strong>{{ amenities.length }}</strong>
                        <span>Total</span>
                    </div>

                    <div class="stat-card">
                        <strong>{{ activeAmenitiesCount }}</strong>
                        <span>Actives</span>
                    </div>

                    <div class="stat-card">
                        <strong>{{ featuredAmenitiesCount }}</strong>
                        <span>Mises en avant</span>
                    </div>
                </div>
            </section>
        </section>

        <section class="panel table-panel">
            <div class="panel-header">
                <div>
                    <h2>Liste des commodités</h2>
                    <p>{{ amenities.length }} commodité(s) enregistrée(s).</p>
                </div>
            </div>

            <div v-if="isLoading" class="empty-state">
                Chargement des commodités...
            </div>

            <div v-else-if="!amenities.length" class="empty-state">
                Aucune commodité pour le moment.
            </div>

            <div v-else class="table-wrapper">
                <table>
                    <thead>
                        <tr>
                            <th>Ordre</th>
                            <th>Nom</th>
                            <th>Slug</th>
                            <th>Statut</th>
                            <th>Mise en avant</th>
                            <th></th>
                        </tr>
                    </thead>

                    <tbody>
                        <tr v-for="amenity in orderedAmenities" :key="amenity.id">
                            <td>{{ amenity.sortOrder }}</td>

                            <td>
                                <div class="title-cell">
                                    <strong>{{ amenity.name }}</strong>
                                    <span>{{ amenity.description || '—' }}</span>
                                </div>
                            </td>

                            <td>{{ amenity.slug }}</td>

                            <td>
                                <span class="status" :class="amenity.isActive ? 'status--active' : 'status--inactive'">
                                    {{ amenity.isActive ? 'Active' : 'Inactive' }}
                                </span>
                            </td>

                            <td>
                                <span class="status"
                                    :class="amenity.isFeatured ? 'status--featured' : 'status--inactive'">
                                    {{ amenity.isFeatured ? 'Oui' : 'Non' }}
                                </span>
                            </td>

                            <td>
                                <div class="row-actions">
                                    <button class="icon-action" type="button" title="Modifier"
                                        @click="startEdit(amenity)">
                                        <BaseIcon :path="mdiPencil" />
                                    </button>

                                    <button class="icon-action icon-action--danger" type="button" title="Supprimer"
                                        @click="handleDelete(amenity.id)">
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
} from '@mdi/js'
import BaseIcon from '../../components/BaseIcon.vue'
import type { Amenity, CreateAmenityPayload, UpdateAmenityPayload } from '../../features/admins/aminities/amenity.types'
import { createAmenity, deleteAmenity, getAdminAmenities, updateAmenity } from '../../features/admins/aminities/amenity.api'

interface AmenityFormState {
    name: string
    slug: string
    icon: string
    description: string
    isFeatured: boolean
    isActive: boolean
    sortOrder: number
}

const amenities = ref<Amenity[]>([])
const isLoading = ref(false)
const isSubmitting = ref(false)
const isEditing = ref(false)
const editingId = ref<number | null>(null)
const errorMessage = ref<string | null>(null)
const successMessage = ref<string | null>(null)

const form = ref<AmenityFormState>({
    name: '',
    slug: '',
    icon: '',
    description: '',
    isFeatured: false,
    isActive: true,
    sortOrder: 0,
})

const orderedAmenities = computed(() =>
    [...amenities.value].sort((a, b) => a.sortOrder - b.sortOrder),
)

const activeAmenitiesCount = computed(() =>
    amenities.value.filter((amenity) => amenity.isActive).length,
)

const featuredAmenitiesCount = computed(() =>
    amenities.value.filter((amenity) => amenity.isFeatured).length,
)

function clearMessages() {
    errorMessage.value = null
    successMessage.value = null
}

function resetForm() {
    form.value = {
        name: '',
        slug: '',
        icon: '',
        description: '',
        isFeatured: false,
        isActive: true,
        sortOrder: 0,
    }

    isEditing.value = false
    editingId.value = null
    clearMessages()
}

function startEdit(amenity: Amenity) {
    clearMessages()

    isEditing.value = true
    editingId.value = amenity.id

    form.value = {
        name: amenity.name,
        slug: amenity.slug,
        icon: amenity.icon ?? '',
        description: amenity.description ?? '',
        isFeatured: amenity.isFeatured,
        isActive: amenity.isActive,
        sortOrder: amenity.sortOrder,
    }

    window.scrollTo({ top: 0, behavior: 'smooth' })
}

async function loadAmenities() {
    try {
        isLoading.value = true
        clearMessages()
        amenities.value = await getAdminAmenities()
    } catch (error) {
        console.error(error)
        errorMessage.value = 'Impossible de charger les commodités.'
    } finally {
        isLoading.value = false
    }
}

async function handleSubmit() {
    try {
        isSubmitting.value = true
        clearMessages()

        if (!form.value.name.trim()) {
            errorMessage.value = 'Le nom est obligatoire.'
            return
        }

        if (!form.value.slug.trim()) {
            errorMessage.value = 'Le slug est obligatoire.'
            return
        }

        if (isEditing.value && editingId.value !== null) {
            const payload: UpdateAmenityPayload = {
                name: form.value.name.trim(),
                slug: form.value.slug.trim(),
                icon: form.value.icon.trim() || null,
                description: form.value.description.trim() || null,
                isFeatured: form.value.isFeatured,
                isActive: form.value.isActive,
                sortOrder: Number(form.value.sortOrder) || 0,
            }

            const updated = await updateAmenity(editingId.value, payload)

            amenities.value = amenities.value.map((amenity) =>
                amenity.id === updated.id ? updated : amenity,
            )

            successMessage.value = 'Commodité mise à jour avec succès.'
        } else {
            const payload: CreateAmenityPayload = {
                name: form.value.name.trim(),
                slug: form.value.slug.trim(),
                icon: form.value.icon.trim() || null,
                description: form.value.description.trim() || null,
                isFeatured: form.value.isFeatured,
                isActive: form.value.isActive,
                sortOrder: Number(form.value.sortOrder) || 0,
            }

            const created = await createAmenity(payload)
            amenities.value.push(created)

            successMessage.value = 'Commodité créée avec succès.'
        }

        resetForm()
        await loadAmenities()
    } catch (error) {
        console.error(error)
        errorMessage.value = 'Une erreur est survenue lors de l’enregistrement.'
    } finally {
        isSubmitting.value = false
    }
}

async function handleDelete(id: number) {
    const confirmed = window.confirm('Voulez-vous vraiment supprimer cette commodité ?')
    if (!confirmed) return

    try {
        clearMessages()

        await deleteAmenity(id)

        amenities.value = amenities.value.filter((amenity) => amenity.id !== id)
        successMessage.value = 'Commodité supprimée avec succès.'

        if (editingId.value === id) {
            resetForm()
        }
    } catch (error) {
        console.error(error)
        errorMessage.value = 'Impossible de supprimer cette commodité.'
    }
}

onMounted(() => {
    loadAmenities()
})
</script>

<style scoped>
.amenities-page {
    min-height: 100vh;
    background: #ffffff;
    padding: 32px;
    color: #111827;
}

.page-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 24px;
    margin-bottom: 24px;
}

.page-kicker {
    margin: 0 0 6px;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: #c8a96e;
}

.page-header h1 {
    margin: 0;
    font-size: 28px;
    font-weight: 700;
}

.page-header p {
    margin: 8px 0 0;
    color: #6b7280;
    font-size: 14px;
}

.content-grid {
    display: grid;
    grid-template-columns: minmax(0, 1.1fr) minmax(320px, 0.9fr);
    gap: 20px;
    margin-bottom: 20px;
}

.panel {
    border: 1px solid #eef0f3;
    border-radius: 22px;
    background: #ffffff;
    padding: 22px;
    box-shadow: 0 12px 30px rgba(15, 23, 42, 0.04);
}

.panel-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 16px;
    margin-bottom: 20px;
}

.panel-header h2 {
    margin: 0;
    font-size: 18px;
    font-weight: 700;
}

.panel-header p {
    margin: 5px 0 0;
    color: #6b7280;
    font-size: 13px;
}

.form-group {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-bottom: 16px;
}

.form-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 14px;
}

label {
    font-size: 13px;
    font-weight: 600;
    color: #374151;
}

input,
textarea {
    width: 100%;
    border: 1px solid #e5e7eb;
    border-radius: 14px;
    padding: 12px 14px;
    background: #ffffff;
    color: #111827;
    font-size: 14px;
    outline: none;
    box-sizing: border-box;
    transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

input:focus,
textarea:focus {
    border-color: #c8a96e;
    box-shadow: 0 0 0 3px rgba(200, 169, 110, 0.14);
}

textarea {
    resize: vertical;
}

.switches {
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    gap: 8px;
    padding-bottom: 4px;
}

.switch-row {
    display: flex;
    align-items: center;
    gap: 10px;
}

.switch-row input {
    width: 17px;
    height: 17px;
    accent-color: #c8a96e;
}

.form-footer {
    display: flex;
    justify-content: flex-end;
    margin-top: 8px;
}

.submit-btn,
.icon-action {
    border: none;
    cursor: pointer;
    transition: all 0.2s ease;
}

.submit-btn {
    display: inline-flex;
    align-items: center;
    gap: 9px;
    border-radius: 999px;
    background: #111827;
    color: #ffffff;
    padding: 12px 18px;
    font-size: 14px;
    font-weight: 600;
}

.submit-btn:hover {
    background: #000000;
}

.submit-btn:disabled {
    cursor: not-allowed;
    opacity: 0.55;
}

.submit-btn svg,
.icon-action svg {
    width: 19px;
    height: 19px;
}

.icon-action {
    width: 42px;
    height: 42px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border-radius: 999px;
    background: #f9fafb;
    color: #4b5563;
}

.icon-action:hover {
    background: rgba(200, 169, 110, 0.14);
    color: #a47f3c;
}

.icon-action--primary {
    background: #c8a96e;
    color: #ffffff;
}

.icon-action--primary:hover {
    background: #b9975d;
    color: #ffffff;
}

.icon-action--danger:hover {
    background: #fef2f2;
    color: #dc2626;
}

.stats-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 14px;
}

.stat-card {
    border: 1px solid #eef0f3;
    border-radius: 18px;
    padding: 18px;
    background: #fcfcfd;
}

.stat-card strong {
    display: block;
    color: #111827;
    font-size: 28px;
    line-height: 1;
}

.stat-card span {
    display: block;
    margin-top: 8px;
    color: #6b7280;
    font-size: 13px;
}

.alert {
    margin-bottom: 16px;
    border-radius: 14px;
    padding: 13px 15px;
    font-size: 14px;
}

.alert--error {
    background: #fef2f2;
    color: #b91c1c;
}

.alert--success {
    background: #f0fdf4;
    color: #15803d;
}

.table-panel {
    margin-top: 4px;
}

.table-wrapper {
    overflow-x: auto;
}

table {
    width: 100%;
    border-collapse: collapse;
}

th {
    padding: 13px 12px;
    background: #f9fafb;
    color: #6b7280;
    font-size: 12px;
    font-weight: 700;
    text-align: left;
}

td {
    padding: 14px 12px;
    border-top: 1px solid #eef0f3;
    color: #374151;
    font-size: 14px;
    vertical-align: middle;
}

.title-cell {
    display: flex;
    flex-direction: column;
    gap: 4px;
}

.title-cell strong {
    color: #111827;
}

.title-cell span {
    max-width: 460px;
    color: #6b7280;
    font-size: 13px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.status {
    display: inline-flex;
    border-radius: 999px;
    padding: 7px 11px;
    font-size: 12px;
    font-weight: 700;
}

.status--active {
    background: #f0fdf4;
    color: #15803d;
}

.status--inactive {
    background: #f3f4f6;
    color: #6b7280;
}

.status--featured {
    background: rgba(200, 169, 110, 0.14);
    color: #a47f3c;
}

.row-actions {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
}

.empty-state {
    padding: 36px 0;
    text-align: center;
    color: #9ca3af;
    font-size: 14px;
}

@media (max-width: 1100px) {
    .content-grid {
        grid-template-columns: 1fr;
    }

    .stats-grid {
        grid-template-columns: repeat(3, 1fr);
    }
}

@media (max-width: 720px) {
    .amenities-page {
        padding: 20px;
    }

    .page-header {
        flex-direction: column;
    }

    .form-row,
    .stats-grid {
        grid-template-columns: 1fr;
    }
}
</style>