import { apiFetch } from '../../api'
import type { Amenity, Complex, HeroSlide, Residence } from './types'

export async function getHeroSlides(): Promise<HeroSlide[]> {
  return apiFetch<HeroSlide[]>('/hero-slides')
}

export async function getFeaturedComplexes(): Promise<Complex[]> {
  const data = await apiFetch<Complex[]>('/complexes')

  return data
    .filter((complex) => complex.isActive)
    .sort((a, b) => a.sortOrder - b.sortOrder)
}

export async function getFeaturedAmenities(): Promise<Amenity[]> {
  const data = await apiFetch<Amenity[]>('/amenities')

  return data
    .filter((amenity) => amenity.isActive)
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .slice(0, 6)
}

export async function getFeaturedResidences(): Promise<Residence[]> {
  const data = await apiFetch<Residence[]>('/residences')

  return data
    .filter((residence) => residence.isActive)
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .slice(0, 6)
}