const API_URL = import.meta.env.VITE_API_URL

export interface VotoInfo {
  voto: 0 | 1
  usuario: { id: number; nombre: string }
}

export interface GastoPropuesto {
  id: number
  categoria_id: number
  categoria?: { id: number; nombre: string }
  nombre: string
  precio_unitario: number
  cantidad: number
  total: number
  votos_positivos_count: number
  votos_negativos_count: number
  votos?: VotoInfo[]
  usuario_id: number
  votacion_abierta: boolean
}

export interface CreateGastoPropuestoData {
  categoria_id: number
  nombre: string
  precio_unitario: number
  cantidad: number
}

export interface UpdateGastoPropuestoData {
  categoria_id?: number
  nombre?: string
  precio_unitario?: number
  cantidad?: number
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

export async function votarGastoPropuesto(token: string, id: number, voto: 0 | 1): Promise<GastoPropuesto> {
  const res = await fetch(`${API_URL}/gastos-propuestos/${id}/votar`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify({ voto }),
  })

  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: 'Error al votar' }))
    throw new Error(error.message || `Error ${res.status}`)
  }

  return res.json()
}

export async function toggleVotacion(token: string, id: number): Promise<GastoPropuesto> {
  const res = await fetch(`${API_URL}/gastos-propuestos/${id}/toggle-votacion`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
  })

  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: 'Error al cambiar estado de votación' }))
    throw new Error(error.message || `Error ${res.status}`)
  }

  return res.json()
}

export async function updateGastoPropuesto(token: string, id: number, data: UpdateGastoPropuestoData): Promise<GastoPropuesto> {
  const res = await fetch(`${API_URL}/gastos-propuestos/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  })

  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: 'Error al actualizar' }))
    throw new Error(error.message || `Error ${res.status}`)
  }

  return res.json()
}
