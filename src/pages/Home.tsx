import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { getUsuarios, type User } from '../services/userService'
import { getGastosPropuestos, type GastoPropuesto } from '../services/gastoPropuestoService'
import ParticipantesSidebar from '../components/ParticipantesSidebar'
import Header from '../components/Header'
import CrearGastoModal from '../components/CrearGastoModal'

type Seccion = 'inicio' | 'gastos-propuestos'

export default function Home() {
  const { user, token, logout } = useAuth()
  const [participantes, setParticipantes] = useState<User[]>([])
  const [seccion, setSeccion] = useState<Seccion>('inicio')
  const [gastos, setGastos] = useState<GastoPropuesto[]>([])
  const [loadingGastos, setLoadingGastos] = useState(false)
  const [showModal, setShowModal] = useState(false)

  useEffect(() => {
    if (!token) return
    getUsuarios(token).then((users) => {
      setParticipantes(users.filter((u) => Number(u.habilitado) === 1))
    })
  }, [token])

  useEffect(() => {
    if (seccion !== 'gastos-propuestos' || !token) return
    setLoadingGastos(true)
    getGastosPropuestos(token)
      .then(setGastos)
      .finally(() => setLoadingGastos(false))
  }, [seccion, token])

  const totalGeneral = gastos.reduce((sum, g) => sum + g.total, 0)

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
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-2xl font-semibold m-0" style={{ color: 'var(--text-h)' }}>Gastos Propuestos</h2>
                  <button
                    onClick={() => setShowModal(true)}
                    className="px-4 py-2 rounded text-sm cursor-pointer font-inherit border-none text-white"
                    style={{ background: 'var(--accent)' }}
                  >
                    + Crear Gasto
                  </button>
                </div>

                {loadingGastos && <p style={{ color: 'var(--text)' }}>Cargando...</p>}

                {!loadingGastos && gastos.length === 0 && (
                  <p style={{ color: 'var(--text)' }}>No hay gastos propuestos</p>
                )}

                {!loadingGastos && gastos.length > 0 && (
                  <>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm text-left" style={{ borderCollapse: 'collapse' }}>
                        <thead>
                          <tr style={{ borderBottom: '1px solid var(--border)', color: 'var(--text)' }}>
                            <th className="p-2">Categoria</th>
                            <th className="p-2">Nombre</th>
                            <th className="p-2">Usuario</th>
                            <th className="p-2 text-right">Precio Unit.</th>
                            <th className="p-2 text-right">Cantidad</th>
                            <th className="p-2 text-right">Total</th>
                            <th className="p-2 text-center">Votos</th>
                          </tr>
                        </thead>
                        <tbody>
                          {gastos.map((g) => (
                            <tr key={g.id} style={{ borderBottom: '1px solid var(--border)', color: 'var(--text-h)' }}>
                              <td className="p-2">{g.categoria}</td>
                              <td className="p-2">{g.nombre}</td>
                              <td className="p-2">{participantes.find((p) => p.id === g.usuario_id)?.nombre ?? g.usuario_id}</td>
                              <td className="p-2 text-right">S/{g.precio_unitario.toFixed(2)}</td>
                              <td className="p-2 text-right">{g.cantidad}</td>
                              <td className="p-2 text-right">S/{g.total.toFixed(2)}</td>
                              <td className="p-2 text-center">
                                <span style={{ color: '#4ade80' }}>+{g.votos_positivos}</span>
                                {' '}
                                <span style={{ color: '#f87171' }}>-{g.votos_negativos}</span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <div className="text-right mt-4 text-lg font-semibold" style={{ color: 'var(--text-h)' }}>
                      Total general: S/{totalGeneral.toFixed(2)}
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>

        {showModal && (
          <CrearGastoModal
            show={showModal}
            onClose={() => setShowModal(false)}
            onCreated={async () => {
              if (!token) return
              const updated = await getGastosPropuestos(token)
              setGastos(updated)
            }}
            token={token}
            usuario_id={user?.id ?? 0}
          />
        )}
      </main>
    </div>
  )
}
