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
