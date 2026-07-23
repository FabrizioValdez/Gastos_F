import { useCallback, useEffect, useMemo, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { getUsuarios } from '../features/usuarios/services/userService'
import { getGastosPropuestos } from '../features/gastos/services/gastoPropuestoService'
import ParticipantesSidebar from '../layouts/ParticipantesSidebar'
import Header from '../layouts/Header'
import GastosPropuestosPanel from '../features/gastos/components/GastosPropuestosPanel'
import { calcularBalances } from '../features/gastos/utils/balance'
import type { User } from '../features/usuarios/services/userService'
import type { GastoPropuesto } from '../features/gastos/services/gastoPropuestoService'
import { getDelegarCompras } from '../features/compras/services/delegarComprasService'


type Seccion = 'inicio' | 'gastos-propuestos' | 'Delegar Compras'

export default function Home() {
  const { user, token, logout } = useAuth()
  const [participantes, setParticipantes] = useState<User[]>([])
  const [gastos, setGastos] = useState<GastoPropuesto[]>([])
  const [seccion, setSeccion] = useState<Seccion>('inicio')
  const [drawerOpen, setDrawerOpen] = useState(false)

  useEffect(() => {
    if (!token) return
    Promise.all([
      getUsuarios(token),
      getGastosPropuestos(token),
    ]).then(([users, gastosData]) => {
      setParticipantes(users.filter((u) => Number(u.habilitado) === 1))
      setGastos(gastosData)
    })
  }, [token])

  const balances = useMemo(
    () => calcularBalances(participantes, gastos),
    [participantes, gastos]
  )

  const handleGastoUpdated = useCallback(() => {
    if (!token) return
    Promise.all([
      getUsuarios(token),
      getGastosPropuestos(token),
    ]).then(([users, gastosData]) => {
      setParticipantes(users.filter((u) => Number(u.habilitado) === 1))
      setGastos(gastosData)
    })
  }, [token])

  const handleGastoActualizado = useCallback((gasto: GastoPropuesto) => {
    setGastos((prev) => prev.map((g) => (g.id === gasto.id ? gasto : g)))
  }, [])

  const handleDrawerClose = useCallback(() => setDrawerOpen(false), [])

  return (
    <div className="flex flex-col sm:flex-row min-h-screen">
      <ParticipantesSidebar
        participantes={participantes}
        balances={balances}
        open={drawerOpen}
        onClose={handleDrawerClose}
      />

      <main className="flex-1 flex flex-col min-w-0">
        <div className="flex items-center sm:hidden px-3 pt-3">
          <button
            onClick={() => setDrawerOpen(true)}
            className="p-2 rounded cursor-pointer font-inherit border-none"
            style={{ color: 'var(--text-h)', background: 'transparent' }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 12h18M3 6h18M3 18h18" />
            </svg>
          </button>
          <span className="ml-2 text-sm font-semibold" style={{ color: 'var(--text-h)' }}>Participantes</span>
        </div>
        <Header user={user} token={token} participantes={participantes} balances={balances} onLogout={logout} onGastoUpdated={handleGastoUpdated} />

        <div className="flex flex-col sm:flex-row flex-1">
          <nav
            className="flex sm:flex-col w-full sm:w-48 gap-1 p-2 sm:p-4 shrink-0 overflow-x-auto"
            style={{ borderBottom: '1px solid var(--border)', borderRight: '1px solid var(--border)' }}
          >
            <button
              onClick={() => setSeccion('inicio')}
              className={`w-full text-left px-3 py-2 rounded text-sm cursor-pointer font-inherit border-none ${
                seccion === 'inicio' ? 'font-semibold' : ''
              }`}
              style={{
                background: seccion === 'inicio' ? 'var(--accent-bg)' : 'transparent',
                color: seccion === 'inicio' ? 'var(--accent)' : 'var(--text)',
              }}
            >
              Inicio
            </button>
            <button
              onClick={() => setSeccion('gastos-propuestos')}
              className={`w-full text-left px-3 py-2 rounded text-sm cursor-pointer font-inherit border-none ${
                seccion === 'gastos-propuestos' ? 'font-semibold' : ''
              }`}
              style={{
                background: seccion === 'gastos-propuestos' ? 'var(--accent-bg)' : 'transparent',
                color: seccion === 'gastos-propuestos' ? 'var(--accent)' : 'var(--text)',
              }}
            >
              Gastos Propuestos
            </button>
            <button
              onClick={() => setSeccion('Delegar Compras')}
              className={`w-full text-left px-3 py-2 rounded text-sm cursor-pointer font-inherit border-none ${
                seccion === 'Delegar Compras' ? 'font-semibold' : ''
              }`}
              style={{
                background: seccion === 'Delegar Compras' ? 'var(--accent-bg)' : 'transparent',
                color: seccion === 'Delegar Compras' ? 'var(--accent)' : 'var(--text)',
              }}
            >
              Delegar Compras
            </button>
          </nav>

          <div className="flex-1 p-4 sm:p-6 min-w-0">
            {seccion === 'inicio' && (
              <div className="text-center pt-8">
                <h1 className="text-4xl font-medium m-0 mb-2" style={{ color: 'var(--text-h)' }}>Gastos</h1>
                <p style={{ color: 'var(--text)' }}>Selecciona una opción del menú</p>
              </div>
            )}

            {seccion === 'gastos-propuestos' && (
              <GastosPropuestosPanel
                token={token}
                user={user}
                participantes={participantes}
                gastos={gastos}
                onGastoUpdated={handleGastoUpdated}
                onGastoActualizado={handleGastoActualizado}
              />
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
