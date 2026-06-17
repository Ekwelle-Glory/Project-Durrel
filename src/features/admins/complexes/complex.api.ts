<<<<<<< HEAD
import { apiFetch } from '../../../api'
import type {
  Complex,
  CreateComplexPayload,
  UpdateComplexPayload,
} from './complex.types'

const API_BASE_URL = import.meta.env.VITE_API_URL

export async function getAdminComplexes(): Promise<Complex[]> {
  return apiFetch<Complex[]>('/complexes')
}

export async function getAdminComplex(id: number): Promise<Complex> {
  return apiFetch<Complex>(`/complexes/${id}`)
=======
import { apiFetch } from "../../../api"
import type { Complex, CreateComplexPayload, UpdateComplexPayload } from "./complex.types"

const API_BASE_URL = import.meta.env.VITE_API_URL


export async function uploadComplexImage(file: File): Promise<{
  path: string
  publicUrl: string
}> {
  const formData = new FormData()
  formData.append('file', file)

  const response = await fetch(`${API_BASE_URL}/uploads/complex-image`, {
    method: 'POST',
    body: formData,
  })

  if (!response.ok) {
    const errorText = await response.text()
    throw new Error(`Erreur upload image: ${errorText}`)
  }

  return response.json()
}

export async function getAdminComplexes() {
  return apiFetch<Complex[]>('/complexes')
>>>>>>> 27bdd21 (Devrim_Caesar_Project)
}

export async function createComplex(
  payload: CreateComplexPayload,
): Promise<Complex> {
  return apiFetch<Complex>('/complexes', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export async function updateComplex(
  id: number,
  payload: UpdateComplexPayload,
): Promise<Complex> {
  return apiFetch<Complex>(`/complexes/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  })
}

export async function deleteComplex(id: number): Promise<Complex> {
  return apiFetch<Complex>(`/complexes/${id}`, {
    method: 'DELETE',
  })
<<<<<<< HEAD
}

export async function uploadComplexImage(file: File): Promise<{
  path: string
  publicUrl: string
}> {
  const formData = new FormData()
  formData.append('file', file)

  const response = await fetch(`${API_BASE_URL}/uploads/complex`, {
    method: 'POST',
    body: formData,
  })

  if (!response.ok) {
    const errorText = await response.text()
    throw new Error(`Erreur upload image complexe: ${errorText}`)
  }

  return response.json()
}
=======
}
>>>>>>> 27bdd21 (Devrim_Caesar_Project)
