import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { getUsuarios } from '../services/userService'
import ParticipantesSidebar from '../components/ParticipantesSidebar'
import Header from '../components/Header'
import GastosPropuestosPanel from '../components/GastosPropuestosPanel'
import type { User } from '../services/userService'

type Seccion = 'inicio' | 'gastos-propuestos'

export default function Home() {
  const { user, token, logout } = useAuth()
  const [participantes, setParticipantes] = useState<User[]>([])
  const [seccion, setSeccion] = useState<Seccion>('inicio')

  useEffect(() => {
    if (!token) return
    getUsuarios(token).then((users) => {
      setParticipantes(users.filter((u) => Number(u.habilitado) === 1))
    })
  }, [token])

  function handleGastoUpdated() {
    if (!token) return
    getUsuarios(token).then((users) => {
      setParticipantes(users.filter((u) => Number(u.habilitado) === 1))
    })
  }

  return (
    <div className="flex min-h-screen">
      <ParticipantesSidebar participantes={participantes} />

      <main className="flex-1 flex flex-col">
        <Header user={user} token={token} participantes={participantes} onLogout={logout} onGastoUpdated={handleGastoUpdated} />

        <div className="flex flex-1">
          <nav className="w-48 p-4 flex flex-col gap-1 shrink-0" style={{ borderRight: '1px solid var(--border)' }}>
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
          </nav>

          <div className="flex-1 p-6">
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
                onGastoUpdated={handleGastoUpdated}
              />
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
