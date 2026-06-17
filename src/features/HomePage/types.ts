// HeroSlide
export interface HeroSlide {
  id: number
  title: string
  subtitle: string | null
  imagePath: string
  ctaLabel: string | null
  ctaLink: string | null
  isActive: boolean
  sortOrder: number
  createdAt: string
  updatedAt: string
}

export interface ComplexCity {
  id: number
  name: string
  slug: string
  countryId: number
  createdAt: string
  updatedAt: string
}

export interface ComplexImage {
  id: number
  complexId: number
  imagePath: string
  isMain: boolean
  isActive: boolean
  sortOrder: number
  createdAt: string
  updatedAt: string
}

export interface ComplexAmenityItem {
  amenityId: number
  complexId: number
  createdAt: string
  amenity: {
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
    createdAt: string
    updatedAt: string
  }
}

export interface Complex {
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
  createdAt: string
  updatedAt: string
  city: ComplexCity
  images: ComplexImage[]
  amenities: ComplexAmenityItem[]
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
  createdAt: string
  updatedAt: string
}

export interface ResidenceFeature {
  id: number
  residenceId: number
  featureId: number
  value: string
  createdAt: string
  updatedAt: string
  feature: {
    id: number
    name: string
    slug: string
    type: string
    unit: string | null
    isActive: boolean
    sortOrder: number
    createdAt: string
    updatedAt: string
  }
}

export interface ResidenceImage {
  id: number
  residenceId: number
  imagePath: string
  isMain: boolean
  isActive: boolean
  sortOrder: number
  createdAt: string
  updatedAt: string
}

export interface ResidenceAmenityItem {
  residenceId: number
  amenityId: number
  createdAt: string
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
  currency: string
  coverImage: string | null
  isFeatured: boolean
  isActive: boolean
  sortOrder: number
  status: string
  createdAt: string
  updatedAt: string
  images: ResidenceImage[]
  featureValues: ResidenceFeature[]
  amenities: ResidenceAmenityItem[]
}