import { apiGet, apiPost } from '../../../lib/api'

export interface Categoria {
  id: number
  nombre: string
}

export async function getCategorias(token: string): Promise<Categoria[]> {
  return apiGet<Categoria[]>('/categorias', token)
}

export async function createCategoria(token: string, nombre: string): Promise<Categoria> {
  return apiPost<Categoria>('/categorias', { nombre }, token)
}
