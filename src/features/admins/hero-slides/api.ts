import { apiFetch } from '../../../api'
import type {
  HeroSlide,
  CreateHeroSlidePayload,
  UpdateHeroSlidePayload,
} from './types'

const API_BASE_URL = import.meta.env.VITE_API_URL

export async function getAdminHeroSlides(): Promise<HeroSlide[]> {
  return apiFetch<HeroSlide[]>('/hero-slides')
}

export async function createHeroSlide(
  payload: CreateHeroSlidePayload,
): Promise<HeroSlide> {
  return apiFetch<HeroSlide>('/hero-slides', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export async function updateHeroSlide(
  id: number,
  payload: UpdateHeroSlidePayload,
): Promise<HeroSlide> {
  return apiFetch<HeroSlide>(`/hero-slides/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  })
}

export async function deleteHeroSlide(id: number): Promise<HeroSlide> {
  return apiFetch<HeroSlide>(`/hero-slides/${id}`, {
    method: 'DELETE',
  })
}


export async function uploadHeroSlideImage(file: File): Promise<{
  path: string
  publicUrl: string
}> {
  const formData = new FormData()
  formData.append('file', file)

  const response = await fetch(`${API_BASE_URL}/uploads/hero-slide`, {
    method: 'POST',
    body: formData,
  })

  if (!response.ok) {
    const errorText = await response.text()
    throw new Error(`Erreur upload image: ${errorText}`)
  }

  return response.json()
}