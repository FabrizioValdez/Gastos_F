import { memo } from 'react'
import type { User } from '../features/usuarios/services/userService'
import type { Balances } from '../features/gastos/utils/balance'

interface Props {
  participantes: User[]
  balances: Balances
  open?: boolean
  onClose?: () => void
}

function ParticipantesSidebar({ participantes, balances, open, onClose }: Props) {
  const content = (
    <>
      <div className="flex items-center justify-between sm:justify-normal mb-2">
        <h2 className="text-lg font-semibold m-0" style={{ color: 'var(--text-h)' }}>
          Participantes
        </h2>
        {onClose && (
          <button
            onClick={onClose}
            className="sm:hidden p-1 rounded cursor-pointer font-inherit border-none"
            style={{ color: 'var(--text)', background: 'transparent' }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>
      {participantes.map((p) => {
        const b = balances[p.id]
        return (
          <div
            key={p.id}
            className="px-3 py-2 rounded text-[0.95rem] flex flex-col gap-1"
            style={{ background: 'var(--bg)', border: '1px solid var(--border)', color: 'var(--text-h)' }}
          >
            <div className="flex justify-between items-center">
              <span className="font-medium">{p.nombre}</span>
              {b && (
                <span className="text-xs font-semibold" style={{ color: b.saldo >= 0 ? '#4ade80' : '#f87171' }}>
                  Saldo: S/{b.saldo.toFixed(2)}
                </span>
              )}
            </div>
            {b && (
              <div className="flex justify-between text-xs" style={{ color: 'var(--text)' }}>
                <span>Aporte: S/{b.montoInicial.toFixed(2)}</span>
                <span>Gastos: S/{b.gastosAsignados.toFixed(2)}</span>
              </div>
            )}
          </div>
        )
      })}
      {participantes.length === 0 && (
        <p className="text-sm m-0" style={{ color: 'var(--text)' }}>Sin participantes</p>
      )}
      {participantes.length > 0 && (
        <div
          className="px-3 py-2 rounded text-[0.95rem] flex justify-between items-center mt-auto"
          style={{ background: 'var(--accent-bg)', border: '1px solid var(--accent)', color: 'var(--accent)' }}
        >
          <span className="font-semibold">Total aportado</span>
          <span className="font-bold">S/{participantes.reduce((sum, p) => sum + p.gasto, 0).toFixed(2)}</span>
        </div>
      )}
    </>
  )

  return (
    <>
      <aside
        className="hidden sm:flex w-[260px] p-4 flex-col gap-2 shrink-0"
        style={{ borderRight: '1px solid var(--border)', background: 'var(--code-bg)' }}
      >
        {content}
      </aside>

      <div
        className={`fixed inset-0 z-50 sm:hidden transition-all duration-300 ease-out ${
          open ? 'visible pointer-events-auto' : 'invisible pointer-events-none'
        }`}
      >
        <div
          className={`fixed inset-0 transition-opacity duration-300 ${
            open ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ background: 'rgba(0,0,0,0.6)' }}
          onClick={onClose}
        />
        <aside
          className={`fixed top-0 left-0 h-full w-[260px] p-4 flex flex-col gap-2 z-50 transition-transform duration-300 ease-out ${
            open ? 'translate-x-0' : '-translate-x-full'
          }`}
          style={{ background: 'var(--code-bg)', borderRight: '1px solid var(--border)' }}
        >
          {content}
        </aside>
      </div>
    </>
  )
}

export default memo(ParticipantesSidebar)
