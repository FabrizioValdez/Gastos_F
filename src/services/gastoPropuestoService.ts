const API_URL = import.meta.env.VITE_API_URL

export interface GastoPropuesto {
  id: number
  categoria: string
  nombre: string
  precio_unitario: number
  cantidad: number
  total: number
  votos_positivos: number
  votos_negativos: number
  usuario_id: number
}

export interface CreateGastoPropuestoData {
  categoria: string
  nombre: string
  precio_unitario: number
  cantidad: number
  total: number
  usuario_id: number
}

export async function getGastosPropuestos(token: string): Promise<GastoPropuesto[]> {
  const res = await fetch(`${API_URL}/gastos-propuestos`, {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
  })

  if (!res.ok) {
    throw new Error(`Error ${res.status} al obtener gastos propuestos`)
  }

  return res.json()
}

export async function createGastoPropuesto(token: string, data: CreateGastoPropuestoData): Promise<GastoPropuesto> {
  const res = await fetch(`${API_URL}/gastos-propuestos`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  })

  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: 'Error al crear gasto propuesto' }))
    throw new Error(error.message || `Error ${res.status}`)
  }

  return res.json()
}
