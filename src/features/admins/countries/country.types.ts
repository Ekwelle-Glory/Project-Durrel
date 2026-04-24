export interface Country {
  id: number
  name: string
  code?: string | null
  cities?: City[]
  createdAt: string
  updatedAt: string
}

export interface City {
  id: number
  name: string
  countryId: number
  createdAt: string
  updatedAt: string
}

export interface CreateCountryPayload {
  name: string
  code?: string | null
}

export interface UpdateCountryPayload {
  name?: string
  code?: string | null
}