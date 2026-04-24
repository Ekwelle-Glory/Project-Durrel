import { apiFetch } from '../../../api'
import type {
  Amenity,
  CreateAmenityPayload,
  UpdateAmenityPayload,
} from './amenity.types'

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