import { apiFetch } from '../../../api'
import type {
  City,
  CreateCityPayload,
  UpdateCityPayload,
} from './city.types'

export async function getAdminCities(countryId?: number): Promise<City[]> {
  const query = countryId ? `?countryId=${countryId}` : ''
  return apiFetch<City[]>(`/city${query}`)
}

export async function getAdminCity(id: number): Promise<City> {
  return apiFetch<City>(`/city/${id}`)
}

export async function createCity(payload: CreateCityPayload): Promise<City> {
  return apiFetch<City>('/city', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export async function updateCity(
  id: number,
  payload: UpdateCityPayload,
): Promise<City> {
  return apiFetch<City>(`/city/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  })
}

export async function deleteCity(id: number): Promise<City> {
  return apiFetch<City>(`/city/${id}`, {
    method: 'DELETE',
  })
}