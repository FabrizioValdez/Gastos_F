const API_URL = import.meta.env.VITE_API_URL

export interface Categoria {
  id: number
  nombre: string
}

export async function getCategorias(token: string): Promise<Categoria[]> {
  const res = await fetch(`${API_URL}/categorias`, {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
  })

  if (!res.ok) {
    throw new Error(`Error ${res.status} al obtener categorias`)
  }

  return res.json()
}

export async function createCategoria(token: string, nombre: string): Promise<Categoria> {
  const res = await fetch(`${API_URL}/categorias`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify({ nombre }),
  })

  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: 'Error al crear categoría' }))
    throw new Error(error.message || `Error ${res.status}`)
  }

  return res.json()
}
