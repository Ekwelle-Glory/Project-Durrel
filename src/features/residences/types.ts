export interface ResidenceComplexCity {
  id: number
  name: string
}

export interface ResidenceComplex {
  id: number
  name: string
  city?: ResidenceComplexCity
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
  complexId: number
  title: string
  slug: string
  type: string
  description: string | null
  price: string | null
  currency?: string
  coverImage: string | null
  isFeatured: boolean
  isActive: boolean
  sortOrder: number
  status?: string
  createdAt?: string
  updatedAt?: string
  complex?: ResidenceComplex
  images: ResidenceImage[]
}