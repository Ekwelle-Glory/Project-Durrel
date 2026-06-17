import { apiFetch } from '../../../api'
import type {
  Amenity,
  CreateAmenityPayload,
  UpdateAmenityPayload,
} from './amenity.types'

const API_BASE_URL = import.meta.env.VITE_API_URL

export async function getAdminAmenities(): Promise<Amenity[]> {
  return apiFetch<Amenity[]>('/amenities')
}

export async function getAdminAmenity(id: number): Promise<Amenity> {
  return apiFetch<Amenity>(`/amenities/${id}`)
}

export async function createAmenity(
  payload: CreateAmenityPayload,
): Promise<Amenity> {
  return apiFetch<Amenity>('/amenities', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export async function updateAmenity(
  id: number,
  payload: UpdateAmenityPayload,
): Promise<Amenity> {
  return apiFetch<Amenity>(`/amenities/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  })
}

export async function deleteAmenity(id: number): Promise<Amenity> {
  return apiFetch<Amenity>(`/amenities/${id}`, {
    method: 'DELETE',
  })
}

export async function uploadAmenityImage(file: File): Promise<{
  path: string
  publicUrl: string
}> {
  const formData = new FormData()
  formData.append('file', file)

  const response = await fetch(`${API_BASE_URL}/uploads/amenity`, {
    method: 'POST',
    body: formData,
  })

  if (!response.ok) {
    const errorText = await response.text()
    throw new Error(`Erreur upload image: ${errorText}`)
  }

  return response.json()
}