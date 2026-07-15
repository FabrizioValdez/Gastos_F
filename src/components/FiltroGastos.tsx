import { useEffect, useRef, useState } from 'react'
import {
  FILTROS,
  SORT_OPTIONS,
  computeConteos,
  type Conteos,
  type FiltroVoto,
  type SortOption,
} from '../utils/filtroGastos'
import type { GastoPropuesto } from '../services/gastoPropuestoService'

interface Props {
  gastos: GastoPropuesto[]
  userId: number | null
  filtro: FiltroVoto
  sort: SortOption
  onFilterChange: (filtro: FiltroVoto) => void
  onSortChange: (sort: SortOption) => void
}

export default function FiltroGastos({ gastos, userId, filtro, sort, onFilterChange, onSortChange }: Props) {
  const [abierto, setAbierto] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setAbierto(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const filtroActivo = FILTROS.find((f) => f.valor === filtro) ?? FILTROS[0]
  const sortActivo = SORT_OPTIONS.find((s) => s.valor === sort)
  const conteos: Conteos = userId ? computeConteos(gastos, userId) : { todos: 0, aFavor: 0, enContra: 0, pendientes: 0 }

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setAbierto((prev) => !prev)}
        className="flex items-center gap-1.5 px-3 py-2 rounded text-sm cursor-pointer font-inherit border-none"
        style={{ background: 'var(--code-bg)', border: '1px solid var(--border)', color: 'var(--text-h)' }}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
        </svg>
        {filtroActivo.etiqueta}
        {sort !== 'total-desc' && (
          <span className="text-xs ml-1" style={{ color: 'var(--text)' }}>
            · {sortActivo?.etiqueta}
          </span>
        )}
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="currentColor"
          className={`transition-transform ${abierto ? 'rotate-180' : ''}`}
        >
          <path d="M12 16l-8-8h16z" />
        </svg>
      </button>

      {abierto && (
        <div
          className="absolute right-0 top-full mt-1 min-w-[180px] rounded-lg py-1 z-40"
          style={{
            background: 'var(--bg)',
            border: '1px solid var(--border)',
            boxShadow: '0 8px 24px rgba(0,0,0,0.25)',
          }}
        >
          <div className="px-3 py-1.5 text-xs font-semibold" style={{ color: 'var(--text)' }}>
            Voto
          </div>
          {FILTROS.map((f) => (
            <button
              key={f.valor}
              onClick={() => {
                onFilterChange(f.valor)
                setAbierto(false)
              }}
              className="w-full flex items-center justify-between px-3 py-2 text-sm cursor-pointer font-inherit border-none"
              style={{
                background: filtro === f.valor ? 'var(--accent-bg)' : 'transparent',
                color: filtro === f.valor ? 'var(--accent)' : 'var(--text-h)',
              }}
            >
              <span>{f.etiqueta}</span>
              <span className="text-xs" style={{ color: 'var(--text)' }}>
                {conteos[f.valor as keyof Conteos]}
              </span>
            </button>
          ))}

          <div className="h-px my-1 mx-3" style={{ background: 'var(--border)' }} />

          <div className="px-3 py-1.5 text-xs font-semibold" style={{ color: 'var(--text)' }}>
            Ordenar
          </div>
          {SORT_OPTIONS.map((s) => (
            <button
              key={s.valor}
              onClick={() => {
                onSortChange(s.valor)
                setAbierto(false)
              }}
              className="w-full flex items-center gap-2 px-3 py-2 text-sm cursor-pointer font-inherit border-none"
              style={{
                background: sort === s.valor ? 'var(--accent-bg)' : 'transparent',
                color: sort === s.valor ? 'var(--accent)' : 'var(--text-h)',
              }}
            >
              {sort === s.valor && (
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                </svg>
              )}
              <span className={sort === s.valor ? '' : 'ml-5'}>{s.etiqueta}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
