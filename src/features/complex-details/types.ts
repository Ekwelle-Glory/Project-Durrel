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


export interface ResidenceImage {
  id: number
  residenceId: number
  imagePath: string
  isMain: boolean
  isActive: boolean
  sortOrder: number
}

export interface Residence {
  id: number
  title: string
  slug: string
  type: string
  description?: string | null
  price?: string | number | null
  coverImage?: string | null
  isActive: boolean
  sortOrder: number
  images?: ResidenceImage[]
}