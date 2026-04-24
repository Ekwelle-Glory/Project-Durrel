export interface ComplexCity {
  id: number
  name: string
  slug?: string
  countryId?: number
  createdAt?: string
  updatedAt?: string
}

export interface ComplexImage {
  id: number
  complexId: number
  imagePath: string
  isMain: boolean
  isActive: boolean
  sortOrder: number
  createdAt?: string
  updatedAt?: string
}

export interface Amenity {
  id: number
  name: string
  slug: string
  category: string
  description: string | null
  imagePath: string | null
  icon: string | null
  isFeatured: boolean
  isActive: boolean
  sortOrder: number
  createdAt?: string
  updatedAt?: string
}

export interface ComplexAmenityItem {
  amenityId: number
  complexId: number
  createdAt?: string
  amenity: Amenity
}

export interface Residence {
  id: number
  complexId: number
  title: string
  slug: string
  type: string
  description: string | null
  price: string | null
  coverImage: string | null
  isFeatured: boolean
  isActive: boolean
  sortOrder: number
  createdAt?: string
  updatedAt?: string
}

export interface ComplexDetail {
  id: number
  name: string
  slug: string
  description: string | null
  address: string | null
  coverImage: string | null
  isFeatured: boolean
  isActive: boolean
  sortOrder: number
  cityId: number
  createdAt?: string
  updatedAt?: string
  city: ComplexCity
  images: ComplexImage[]
  residences: Residence[]
  amenities: ComplexAmenityItem[]
}