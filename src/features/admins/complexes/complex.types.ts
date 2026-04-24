export interface Complex {
  id: number
  name: string
  slug: string
  description?: string | null
  address?: string | null
  cityId: number
  city?: City
  isFeatured: boolean
  isActive: boolean
  sortOrder: number
  images?: ComplexImage[]
  amenities?: ComplexAmenity[]
  residences?: ResidenceLite[]
  createdAt: string
  updatedAt: string
}

export interface City {
  id: number
  name: string
  countryId: number
}

export interface Amenity {
  id: number
  name: string
  slug: string
  icon?: string | null
  description?: string | null
  isFeatured: boolean
  isActive: boolean
  sortOrder: number
}

export interface ComplexAmenity {
  id: number
  complexId: number
  amenityId: number
  amenity: Amenity
}

export interface ComplexImage {
  id?: number
  complexId?: number
  imagePath: string
  isMain: boolean
  isActive: boolean
  sortOrder: number
  createdAt?: string
  updatedAt?: string
}

export interface ResidenceLite {
  id: number
  name: string
  slug: string
}

export interface CreateComplexPayload {
  name: string
  slug: string
  description?: string | null
  address?: string | null
  cityId: number
  isFeatured?: boolean
  isActive?: boolean
  sortOrder?: number
  amenityIds?: number[]
  images?: CreateComplexImagePayload[]
}

export interface UpdateComplexPayload {
  name?: string
  slug?: string
  description?: string | null
  address?: string | null
  cityId?: number
  isFeatured?: boolean
  isActive?: boolean
  sortOrder?: number
  amenityIds?: number[]
  images?: CreateComplexImagePayload[]
}

export interface CreateComplexImagePayload {
  imagePath: string
  isMain?: boolean
  isActive?: boolean
  sortOrder?: number
}