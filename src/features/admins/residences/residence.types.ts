import type { Complex } from '../complexes/complex.types'
import type { Amenity } from '../aminities/amenity.types'

export type ResidenceStatus = 'DRAFT' | 'PUBLISHED' | 'ARCHIVED'
export type ResidenceType = 'STUDIO' | 'APARTMENT' | 'PENTHOUSE' | 'VILLA' | 'HOUSE' | 'DUPLEX'

export interface ResidenceImage {
  id: number
  residenceId: number
  imagePath: string
  isMain: boolean
  isActive: boolean
  sortOrder: number
}

export interface ResidenceAmenity {
  residenceId: number
  amenityId: number
  amenity: Amenity
}

export interface Residence {
  id: number
  title: string
  slug: string
  type: ResidenceType
  description: string | null
  complexId: number
  complex?: Complex | null
  price: string | null
  currency: string
  status: ResidenceStatus
  isFeatured: boolean
  isActive: boolean
  sortOrder: number
  amenities?: ResidenceAmenity[]
  images?: ResidenceImage[]
}

export interface ResidenceImagePayload {
  imagePath: string
  isMain?: boolean
  isActive?: boolean
  sortOrder?: number
}

export interface CreateResidencePayload {
  title: string
  slug: string
  type: ResidenceType
  description?: string | null
  complexId: number
  price?: string | null
  currency?: string
  status?: ResidenceStatus
  isFeatured?: boolean
  isActive?: boolean
  sortOrder?: number
  amenityIds?: number[]
  images?: ResidenceImagePayload[]
}

export type UpdateResidencePayload = Partial<CreateResidencePayload>