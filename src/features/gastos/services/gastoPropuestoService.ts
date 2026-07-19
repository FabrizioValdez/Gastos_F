import type {
  GastoPropuesto,
  CreateGastoPropuestoData,
  UpdateGastoPropuestoData,
} from '../types'

import { apiGet, apiPost, apiPut } from '../../../lib/api'

export type { GastoPropuesto, CreateGastoPropuestoData, UpdateGastoPropuestoData }

export async function getGastosPropuestos(token: string): Promise<GastoPropuesto[]> {
  return apiGet<GastoPropuesto[]>('/gastos-propuestos', token)
}

export async function createGastoPropuesto(token: string, data: CreateGastoPropuestoData): Promise<GastoPropuesto> {
  return apiPost<GastoPropuesto>('/gastos-propuestos', data, token)
}

export async function votarGastoPropuesto(token: string, id: number, voto: 0 | 1): Promise<GastoPropuesto> {
  return apiPost<GastoPropuesto>(`/gastos-propuestos/${id}/votar`, { voto }, token)
}

export async function toggleVotacion(token: string, id: number): Promise<GastoPropuesto> {
  return apiPost<GastoPropuesto>(`/gastos-propuestos/${id}/toggle-votacion`, undefined, token)
}

export async function updateGastoPropuesto(token: string, id: number, data: UpdateGastoPropuestoData): Promise<GastoPropuesto> {
  return apiPut<GastoPropuesto>(`/gastos-propuestos/${id}`, data, token)
}
