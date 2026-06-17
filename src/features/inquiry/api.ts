import { apiFetch } from '../../api'
import type { ComplexOption, CreateInquiryDto, Inquiry, ResidenceOption } from './types'

export async function createInquiry(dto: CreateInquiryDto): Promise<Inquiry> {
  return apiFetch<Inquiry>('/api/inquiries', {
    method: 'POST',
    body: JSON.stringify(dto),
  })
}

/** Récupérer les complexes pour le select — GET /api/complexes */
export async function getComplexOptions(): Promise<ComplexOption[]> {
  return apiFetch<ComplexOption[]>('/complexes?fields=id,name')
}

/** Récupérer les résidences d'un complexe — GET /api/residences?complexId=X */
export async function getResidenceOptions(complexId: number): Promise<ResidenceOption[]> {
  return apiFetch<ResidenceOption[]>(`/residences?complexId=${complexId}&fields=id,title,complexId`)
}