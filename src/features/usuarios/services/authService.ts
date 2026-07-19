import { apiPost } from '../../../lib/api'

export interface LoginResponse {
  token: string
  usuario: {
    id: number
    nombre: string
  }
}

export async function login(nombre: string, password: string): Promise<LoginResponse> {
  return apiPost<LoginResponse>('/login', { nombre, password })
}

export async function registerUser(nombre: string, password: string): Promise<void> {
  await apiPost<unknown>('/register', { nombre, password })
}
