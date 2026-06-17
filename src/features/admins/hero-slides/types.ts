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

export interface CreateHeroSlidePayload {
  title: string
  subtitle?: string | null
  imagePath: string
  ctaLabel?: string | null
  ctaLink?: string | null
  isActive?: boolean
  sortOrder?: number
}

export interface UpdateHeroSlidePayload {
  title?: string
  subtitle?: string | null
  imagePath?: string
  ctaLabel?: string | null
  ctaLink?: string | null
  isActive?: boolean
  sortOrder?: number
}