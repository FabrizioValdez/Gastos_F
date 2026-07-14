const API_URL = import.meta.env.VITE_API_URL

export interface User {
  id: number
  nombre: string
  habilitado: number
  gasto: number
}

export async function getUsuarios(token: string): Promise<User[]> {
  const res = await fetch(`${API_URL}/usuarios`, {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
  })

  if (!res.ok) {
    throw new Error(`Error ${res.status} al obtener usuarios`)
  }

  return res.json()
}

export async function updateGasto(token: string, usuarioId: number, gasto: number): Promise<User> {
  const res = await fetch(`${API_URL}/usuarios/${usuarioId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify({ gasto }),
  })

  if (!res.ok) {
    throw new Error(`Error ${res.status} al actualizar gasto`)
  }

  return res.json()
}
