export interface City {
  id: number
  name: string
  countryId: number
  country?: Country
  complexes?: ComplexLite[]
  createdAt: string
  updatedAt: string
}

export interface Country {
  id: number
  name: string
  code?: string | null
}

export interface ComplexLite {
  id: number
  name: string
  slug: string
}

export interface CreateCityPayload {
  name: string
  countryId: number
}

export interface UpdateCityPayload {
  name?: string
  countryId?: number
}