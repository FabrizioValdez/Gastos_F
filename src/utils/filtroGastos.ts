import type { GastoPropuesto } from '../services/gastoPropuestoService'

/* ─── Filtros ─── */

export type FiltroVoto = 'todos' | 'a-favor' | 'en-contra' | 'pendientes'

export interface OpcionFiltro {
  valor: FiltroVoto
  etiqueta: string
  matcher: (miVoto: { voto: 0 | 1 } | undefined) => boolean
}

export const FILTROS: OpcionFiltro[] = [
  { valor: 'todos', etiqueta: 'Todos', matcher: () => true },
  { valor: 'a-favor', etiqueta: 'A favor', matcher: (v) => v?.voto === 1 },
  { valor: 'en-contra', etiqueta: 'En contra', matcher: (v) => v?.voto === 0 },
  { valor: 'pendientes', etiqueta: 'Pendientes', matcher: (v) => !v },
]

export interface Conteos {
  todos: number
  aFavor: number
  enContra: number
  pendientes: number
}

export function computeConteos(gastos: GastoPropuesto[], userId: number): Conteos {
  const c: Conteos = { todos: gastos.length, aFavor: 0, enContra: 0, pendientes: 0 }
  for (const g of gastos) {
    const miVoto = g.votos?.find((v) => v.usuario.id === userId)
    if (!miVoto) c.pendientes++
    else if (miVoto.voto === 1) c.aFavor++
    else c.enContra++
  }
  return c
}

export function filtrarGastos(
  gastos: GastoPropuesto[],
  filtro: FiltroVoto,
  userId: number | null,
): GastoPropuesto[] {
  if (filtro === 'todos' || !userId) return gastos
  const opcion = FILTROS.find((f) => f.valor === filtro)
  if (!opcion) return gastos
  return gastos.filter((g) => {
    const miVoto = g.votos?.find((v) => v.usuario.id === userId)
    return opcion.matcher(miVoto)
  })
}

/* ─── Ordenamiento ─── */

export type SortOption = 'total-desc' | 'total-asc' | 'nombre'

export interface OpcionSort {
  valor: SortOption
  etiqueta: string
  sortFn: (a: GastoPropuesto, b: GastoPropuesto) => number
}

export const SORT_OPTIONS: OpcionSort[] = [
  { valor: 'total-desc', etiqueta: 'Mayor total', sortFn: (a, b) => b.total - a.total },
  { valor: 'total-asc', etiqueta: 'Menor total', sortFn: (a, b) => a.total - b.total },
  { valor: 'nombre', etiqueta: 'Nombre A-Z', sortFn: (a, b) => a.nombre.localeCompare(b.nombre) },
]

export function ordenarGastos(gastos: GastoPropuesto[], sort: SortOption): GastoPropuesto[] {
  const opcion = SORT_OPTIONS.find((s) => s.valor === sort)
  if (!opcion) return gastos
  return [...gastos].sort(opcion.sortFn)
}
