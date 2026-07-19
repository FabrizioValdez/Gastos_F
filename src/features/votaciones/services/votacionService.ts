import { apiPost } from '../../../lib/api'
import type { GastoPropuesto } from '../../gastos/types'

export async function votarGastoPropuesto(token: string, id: number, voto: 0 | 1): Promise<GastoPropuesto> {
  return apiPost<GastoPropuesto>(`/gastos-propuestos/${id}/votar`, { voto }, token)
}

export async function toggleVotacion(token: string, id: number): Promise<GastoPropuesto> {
  return apiPost<GastoPropuesto>(`/gastos-propuestos/${id}/toggle-votacion`, undefined, token)
}
