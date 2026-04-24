export interface Amenity {
  id: number
  name: string
  slug: string
  icon?: string | null
  description?: string | null
  isFeatured: boolean
  isActive: boolean
  sortOrder: number
  createdAt: string
  updatedAt: string
}

export interface CreateAmenityPayload {
  name: string
  slug: string
  icon?: string | null
  description?: string | null
  isFeatured?: boolean
  isActive?: boolean
  sortOrder?: number
}

export interface UpdateAmenityPayload {
  name?: string
  slug?: string
  icon?: string | null
  description?: string | null
  isFeatured?: boolean
  isActive?: boolean
  sortOrder?: number
}
