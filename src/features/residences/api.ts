import { apiFetch } from '../../api'
import type { Residence } from './types'

export async function getResidences(): Promise<Residence[]> {
  return apiFetch<Residence[]>('/residences')
}