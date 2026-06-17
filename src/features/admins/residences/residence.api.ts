  import { apiFetch } from '../../../api'
  import type {
    Residence,
    CreateResidencePayload,
    UpdateResidencePayload,
  } from './residence.types'

  export async function getAdminResidences(): Promise<Residence[]> {
    return apiFetch<Residence[]>('/residences')
  }

  export async function getAdminResidence(id: number): Promise<Residence> {
    return apiFetch<Residence>(`/residences/${id}`)
  }

  export async function createResidence(
    payload: CreateResidencePayload,
  ): Promise<Residence> {
    return apiFetch<Residence>('/residences', {
      method: 'POST',
      body: JSON.stringify(payload),
    })
  }

  export async function updateResidence(
    id: number,
    payload: UpdateResidencePayload,
  ): Promise<Residence> {
    return apiFetch<Residence>(`/residences/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    })
  }

  export async function deleteResidence(id: number): Promise<Residence> {
    return apiFetch<Residence>(`/residences/${id}`, {
      method: 'DELETE',
    })
  }

  const API_BASE_URL = import.meta.env.VITE_API_URL

  export async function uploadResidenceImage(file: File): Promise<{
    path: string
    publicUrl: string
  }> {
    const formData = new FormData()
    formData.append('file', file)

    const response = await fetch(`${API_BASE_URL}/uploads/residence-image`, {
      method: 'POST',
      body: formData,
    })

    if (!response.ok) {
      const errorText = await response.text()
      throw new Error(`Erreur upload image: ${errorText}`)
    }

    return response.json()
  }