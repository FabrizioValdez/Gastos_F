const API_URL = import.meta.env.VITE_API_URL 

export interface LoginResponse {
  token: string
  usuario: {
    id: number
    nombre: string
  }
}

export async function login(nombre: string, password: string): Promise<LoginResponse> {
  const res = await fetch(`${API_URL}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nombre, password }),
  })

  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: 'Error de autenticación' }))
    throw new Error(error.message || `Error ${res.status}`)
  }

  return res.json()
}

export async function registerUser(nombre: string, password: string): Promise<void> {
  const res = await fetch(`${API_URL}/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nombre, password }),
  })

  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: 'Error al registrar' }))
    throw new Error(error.message || `Error ${res.status}`)
  }
}
