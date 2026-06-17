import { apiFetch } from '../../api'
import type { ComplexDetail } from './types'

export async function getComplexDetailById(id: number): Promise<ComplexDetail> {
  return apiFetch<ComplexDetail>(`/complexes/${id}`)
}