import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { getUsuarios, type User } from '../services/userService'
import { getGastosPropuestos, votarGastoPropuesto, type GastoPropuesto } from '../services/gastoPropuestoService'
import { getCategorias, type Categoria } from '../services/categoriaService'
import ParticipantesSidebar from '../components/ParticipantesSidebar'
import Header from '../components/Header'
import CrearGastoModal from '../components/CrearGastoModal'
import EditarGastoModal from '../components/EditarGastoModal'
import VerVotosModal from '../components/VerVotosModal'

type Seccion = 'inicio' | 'gastos-propuestos'

export default function Home() {
  const { user, token, logout } = useAuth()
  const [participantes, setParticipantes] = useState<User[]>([])
  const [seccion, setSeccion] = useState<Seccion>('inicio')
  const [gastos, setGastos] = useState<GastoPropuesto[]>([])
  const [categorias, setCategorias] = useState<Categoria[]>([])
  const [loadingGastos, setLoadingGastos] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [editandoGasto, setEditandoGasto] = useState<GastoPropuesto | null>(null)
  const [verVotosGasto, setVerVotosGasto] = useState<GastoPropuesto | null>(null)

  useEffect(() => {
    if (!token) return
    getUsuarios(token).then((users) => {
      setParticipantes(users.filter((u) => Number(u.habilitado) === 1))
    })
  }, [token])

  useEffect(() => {
    if (seccion !== 'gastos-propuestos' || !token) return
    setLoadingGastos(true)
    Promise.all([
      getGastosPropuestos(token),
      getCategorias(token),
    ]).then(([gastosData, categoriasData]) => {
      setGastos(gastosData)
      setCategorias(categoriasData)
    }).finally(() => setLoadingGastos(false))
  }, [seccion, token])

  const [votandoId, setVotandoId] = useState<number | null>(null)

  const totalGeneral = gastos.reduce((sum, g) => sum + g.total, 0)

  function handleGastoUpdated() {
    if (!token) return
    getUsuarios(token).then((users) => {
      setParticipantes(users.filter((u) => Number(u.habilitado) === 1))
    })
  }

  function handleCategoriaCreada(categoria: Categoria) {
    setCategorias((prev) => [...prev, categoria])
  }

  async function handleVotar(id: number, voto: 0 | 1) {
    if (!token || votandoId !== null) return
    setVotandoId(id)
    try {
      const updated = await votarGastoPropuesto(token, id, voto)
      setGastos((prev) => prev.map((g) => (g.id === id ? updated : g)))
    } catch (err) {
      console.error('Error al votar:', err)
    } finally {
      setVotandoId(null)
    }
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
                            <th className="p-2 text-center">Acción</th>
                          </tr>
                        </thead>
                        <tbody>
                          {gastos.map((g) => (
                            <tr key={g.id} style={{ borderBottom: '1px solid var(--border)', color: 'var(--text-h)' }}>
                              <td className="p-2">{g.categoria?.nombre}</td>
                              <td className="p-2">{g.nombre}</td>
                              <td className="p-2">{participantes.find((p) => p.id === g.usuario_id)?.nombre ?? g.usuario_id}</td>
                              <td className="p-2 text-right">S/{g.precio_unitario.toFixed(2)}</td>
                              <td className="p-2 text-right">{g.cantidad}</td>
                              <td className="p-2 text-right">S/{g.total.toFixed(2)}</td>
                              <td className="p-2 text-center">
                                <div className="flex items-center justify-center gap-2">
                                  <button
                                    disabled={votandoId === g.id}
                                    onClick={() => handleVotar(g.id, 1)}
                                    className="flex items-center gap-1 px-2 py-1 rounded text-xs cursor-pointer font-inherit border-none transition-opacity disabled:opacity-50"
                                    style={{
                                      background: 'var(--accent-bg)',
                                      color: '#4ade80',
                                    }}
                                  >
                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 4l-8 8h16z"/></svg>
                                    {g.votos_positivos_count}
                                  </button>
                                  <button
                                    disabled={votandoId === g.id}
                                    onClick={() => handleVotar(g.id, 0)}
                                    className="flex items-center gap-1 px-2 py-1 rounded text-xs cursor-pointer font-inherit border-none transition-opacity disabled:opacity-50"
                                    style={{
                                      background: 'transparent',
                                      border: '1px solid var(--border)',
                                      color: '#f87171',
                                    }}
                                  >
                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 20l8-8H4z"/></svg>
                                    {g.votos_negativos_count}
                                  </button>
                                </div>
                              </td>
                              <td className="p-2 text-center">
                                <div className="flex items-center justify-center gap-2">
                                  <button
                                    onClick={() => setVerVotosGasto(g)}
                                    className="flex items-center px-2 py-1 rounded text-xs cursor-pointer font-inherit border-none"
                                    style={{ background: 'transparent', border: '1px solid var(--border)', color: 'var(--text)' }}
                                    title="Ver votos"
                                  >
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                                  </button>
                                  {g.usuario_id === user?.id && (
                                    <button
                                      onClick={() => setEditandoGasto(g)}
                                      className="px-2 py-1 rounded text-xs cursor-pointer font-inherit border-none"
                                      style={{ background: 'transparent', border: '1px solid var(--border)', color: 'var(--accent)' }}
                                    >
                                      Editar
                                    </button>
                                  )}
                                </div>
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
              const [gastosData, categoriasData] = await Promise.all([
                getGastosPropuestos(token),
                getCategorias(token),
              ])
              setGastos(gastosData)
              setCategorias(categoriasData)
            }}
            token={token}
            categorias={categorias}
            onCategoriaCreada={handleCategoriaCreada}
          />
        )}

        <EditarGastoModal
          show={editandoGasto !== null}
          gasto={editandoGasto}
          onClose={() => setEditandoGasto(null)}
          onUpdated={async () => {
            if (!token) return
            const [gastosData, categoriasData] = await Promise.all([
              getGastosPropuestos(token),
              getCategorias(token),
            ])
            setGastos(gastosData)
            setCategorias(categoriasData)
          }}
          token={token}
          categorias={categorias}
          onCategoriaCreada={handleCategoriaCreada}
        />

        <VerVotosModal
          show={verVotosGasto !== null}
          gasto={verVotosGasto}
          onClose={() => setVerVotosGasto(null)}
        />
      </main>
    </div>
  )
}
