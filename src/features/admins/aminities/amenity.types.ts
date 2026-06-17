export type AmenityCategory =
  | 'WELLNESS'
  | 'LEISURE'
  | 'POOL'
  | 'SPORT'
  | 'FAMILY'
  | 'DINING'
  | 'BUSINESS'
  | 'SECURITY'

export interface Amenity {
  id: number
  name: string
  slug: string
  category: AmenityCategory
  icon?: string | null
  description?: string | null
  imagePath?: string | null
  isFeatured: boolean
  isActive: boolean
  sortOrder: number
  createdAt: string
  updatedAt: string
}

export interface CreateAmenityPayload {
  name: string
  slug: string
  category: AmenityCategory
  icon?: string | null
  description?: string | null
  imagePath?: string | null
  isFeatured?: boolean
  isActive?: boolean
  sortOrder?: number
}

export interface UpdateAmenityPayload {
  name?: string
  slug?: string
  category?: AmenityCategory
  icon?: string | null
  description?: string | null
  imagePath?: string | null
  isFeatured?: boolean
  isActive?: boolean
  sortOrder?: number
}