import { apiGet, apiPut } from '../../../lib/api'

export interface User {
  id: number
  nombre: string
  habilitado: number
  gasto: number
}

export async function getUsuarios(token: string): Promise<User[]> {
  return apiGet<User[]>('/usuarios', token)
}

export async function updateGasto(token: string, usuarioId: number, gasto: number): Promise<User> {
  return apiPut<User>(`/usuarios/${usuarioId}`, { gasto }, token)
}
