import type { GastoPropuesto } from '../services/gastoPropuestoService'
import type { User } from '../../usuarios/services/userService'

export interface UserBalance {
  montoInicial: number
  gastosAsignados: number
  saldo: number
}

export type Balances = Record<number, UserBalance>

export function calcularBalances(usuarios: User[], gastos: GastoPropuesto[]): Balances {
  const balances: Balances = {}

  for (const u of usuarios) {
    let asignado = 0

    for (const g of gastos) {
      const participantes = g.votos?.filter(v => v.voto === 1) ?? []
      if (participantes.length > 0) {
        const esParticipante = participantes.some(p => p.usuario.id === u.id)
        if (esParticipante) {
          asignado += g.total / participantes.length
        }
      }
    }

    balances[u.id] = {
      montoInicial: u.gasto,
      gastosAsignados: asignado,
      saldo: u.gasto - asignado,
    }
  }

  return balances
}
