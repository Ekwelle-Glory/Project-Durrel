import { apiFetch } from '../../../api'
import type {
  Country,
  CreateCountryPayload,
  UpdateCountryPayload,
} from './country.types'

export async function getAdminCountries(): Promise<Country[]> {
  return apiFetch<Country[]>('/pays')
}

export async function getAdminCountry(id: number): Promise<Country> {
  return apiFetch<Country>(`/pays/${id}`)
}

export async function createCountry(
  payload: CreateCountryPayload,
): Promise<Country> {
  return apiFetch<Country>('/pays', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export async function updateCountry(
  id: number,
  payload: UpdateCountryPayload,
): Promise<Country> {
  return apiFetch<Country>(`/pays/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  })
}

export async function deleteCountry(id: number): Promise<Country> {
  return apiFetch<Country>(`/pays/${id}`, {
    method: 'DELETE',
  })
}