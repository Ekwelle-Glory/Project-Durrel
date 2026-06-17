// ─── Enums ─────────────────────────────────────────────────────────────────────
export type InquiryType =
  | 'INFORMATION'
  | 'VISITE'
  | 'RESERVATION'
  | 'PARTENARIAT'

export type InquiryStatus = 'NEW' | 'IN_PROGRESS' | 'CLOSED'

// ─── DTO envoyé à l'API ────────────────────────────────────────────────────────
export interface CreateInquiryDto {
  fullName:    string
  email:       string
  phone:       string
  message:     string
  inquiryType: InquiryType
  complexId?:  number | null
  residenceId?: number | null
  notes?:      string | null
}

// ─── Réponse de l'API ──────────────────────────────────────────────────────────
export interface Inquiry extends CreateInquiryDto {
  id:        number
  status:    InquiryStatus
  createdAt: string
  updatedAt: string
}

// ─── Données select complexes / résidences ────────────────────────────────────
export interface ComplexOption {
  id:   number
  name: string
}

export interface ResidenceOption {
  id:        number
  title:     string
  complexId: number
}