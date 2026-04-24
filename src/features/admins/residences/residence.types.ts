export interface Residence {
  id: number
  name: string
  slug: string
  description?: string | null
  price?: number | null
  surface?: number | null
  bedrooms?: number | null
  bathrooms?: number | null
  complexId?: number | null
  complex?: ComplexLite | null
  cityId?: number | null
  city?: City | null
  isFeatured: boolean
  isActive: boolean
  sortOrder: number
  images?: ResidenceImage[]
  amenities?: ResidenceAmenity[]
  createdAt: string
  updatedAt: string
}

export interface ComplexLite {
  id: number
  name: string
  slug: string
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
}

export interface ResidenceAmenity {
  id: number
  residenceId: number
  amenityId: number
  amenity: Amenity
}

export interface ResidenceImage {
  id?: number
  residenceId?: number
  imagePath: string
  isMain: boolean
  isActive: boolean
  sortOrder: number
  createdAt?: string
  updatedAt?: string
}

export interface CreateResidencePayload {
  name: string
  slug: string
  description?: string | null
  price?: number | null
  surface?: number | null
  bedrooms?: number | null
  bathrooms?: number | null
  complexId?: number | null
  cityId?: number | null
  isFeatured?: boolean
  isActive?: boolean
  sortOrder?: number
  amenityIds?: number[]
  images?: CreateResidenceImagePayload[]
}

export interface UpdateResidencePayload {
  name?: string
  slug?: string
  description?: string | null
  price?: number | null
  surface?: number | null
  bedrooms?: number | null
  bathrooms?: number | null
  complexId?: number | null
  cityId?: number | null
  isFeatured?: boolean
  isActive?: boolean
  sortOrder?: number
  amenityIds?: number[]
  images?: CreateResidenceImagePayload[]
}

export interface CreateResidenceImagePayload {
  imagePath: string
  isMain?: boolean
  isActive?: boolean
  sortOrder?: number
}