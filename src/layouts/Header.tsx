import { memo, useState } from 'react'
import { updateGasto, type User } from '../features/usuarios/services/userService'
import type { Balances } from '../features/gastos/utils/balance'

const MAX_GASTO = 1500

interface Props {
  user: { id: number; nombre: string } | null
  token: string | null
  participantes: User[]
  balances: Balances
  onLogout: () => void
  onGastoUpdated: () => void
}

function Header({ user, token, participantes, balances, onLogout, onGastoUpdated }: Props) {
  const [editandoGasto, setEditandoGasto] = useState(false)
  const [gastoEdit, setGastoEdit] = useState('')
  const [errorMonto, setErrorMonto] = useState('')

  return (
    <header
      className="flex items-center gap-2 sm:gap-4 px-3 sm:px-4 py-3"
      style={{ borderBottom: '1px solid var(--border)' }}
    >
      <span className="text-xs sm:text-sm truncate" style={{ color: 'var(--text)' }}>Bienvenido, {user?.nombre}</span>

      <div
        className="ml-auto flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-1.5 rounded text-xs sm:text-sm"
        style={{ border: '1px solid var(--border)', background: 'var(--code-bg)' }}
      >
        {editandoGasto ? (
          <>
            <span style={{ color: 'var(--text)' }}>Gasto:</span>
            <input
              type="number"
              step="0.01"
              min="0"
              max={MAX_GASTO}
              value={gastoEdit}
              onChange={(e) => {
                const val = e.target.value
                if (Number(val) > MAX_GASTO) {
                  setGastoEdit(String(MAX_GASTO))
                  setErrorMonto(`Máximo S/${MAX_GASTO}`)
                } else {
                  setGastoEdit(val)
                  setErrorMonto('')
                }
              }}
              className="w-24 px-2 py-0.5 rounded text-sm"
              style={{ border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text-h)' }}
              autoFocus
            />
            {errorMonto && (
              <span className="text-xs" style={{ color: '#f87171' }}>{errorMonto}</span>
            )}
            <button
              onClick={async () => {
                if (!token || !user) return
                const monto = Number(gastoEdit)
                if (monto > MAX_GASTO) {
                  setErrorMonto(`Máximo S/${MAX_GASTO}`)
                  return
                }
                await updateGasto(token, user.id, monto)
                onGastoUpdated()
                setEditandoGasto(false)
                setErrorMonto('')
              }}
              className="px-2 py-0.5 rounded text-xs cursor-pointer font-inherit border-none text-white"
              style={{ background: 'var(--accent)' }}
            >
              OK
            </button>
            <button
              onClick={() => {
                setEditandoGasto(false)
                setErrorMonto('')
              }}
              className="px-2 py-0.5 rounded text-xs cursor-pointer font-inherit"
              style={{ border: '1px solid var(--border)', background: 'transparent', color: 'var(--text-h)' }}
            >
              X
            </button>
          </>
        ) : (
          <>
            <span style={{ color: 'var(--text)' }}>Monto inicial:</span>
            <span className="font-semibold" style={{ color: 'var(--accent)' }}>
              S/{participantes.find((p) => p.id === user?.id)?.gasto.toFixed(2) ?? '0.00'}
            </span>
            {user && balances[user.id] && (
              <>
                <span className="hidden sm:inline" style={{ color: 'var(--text)', opacity: 0.6 }}>|</span>
                <span className="hidden sm:inline" style={{ color: 'var(--text)' }}>Saldo:</span>
                <span
                  className="font-semibold hidden sm:inline"
                  style={{ color: balances[user.id].saldo >= 0 ? 'var(--accent)' : '#f87171' }}
                >
                  S/{balances[user.id].saldo.toFixed(2)}
                </span>
              </>
            )}
            <button
              onClick={() => {
                const p = participantes.find((p) => p.id === user?.id)
                setGastoEdit(p ? String(p.gasto) : '0')
                setEditandoGasto(true)
              }}
              className="px-2 py-0.5 rounded text-xs cursor-pointer font-inherit border-none"
              style={{ background: 'transparent', color: 'var(--accent)' }}
            >
              Editar
            </button>
          </>
        )}
      </div>

      <button
        onClick={onLogout}
        className="px-2 sm:px-3 py-1.5 rounded text-xs sm:text-sm cursor-pointer font-inherit whitespace-nowrap"
        style={{ border: '1px solid var(--border)', background: 'transparent', color: 'var(--text-h)' }}
      >
        Salir
      </button>
    </header>
  )
}

export default memo(Header)
