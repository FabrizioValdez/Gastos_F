import { useEffect, useMemo, useState } from 'react'
import { votarGastoPropuesto, toggleVotacion, type GastoPropuesto } from '../services/gastoPropuestoService'
import { getCategorias, type Categoria } from '../../categorias/services/categoriaService'
import { filtrarGastos, ordenarGastos, type FiltroVoto, type SortOption } from '../utils/filtroGastos'
import FiltroGastos from './FiltroGastos'
import CrearGastoModal from './CrearGastoModal'
import EditarGastoModal from './EditarGastoModal'
import VerVotosModal from './VerVotosModal'
import type { User } from '../../usuarios/services/userService'

interface Props {
  token: string | null
  user: { id: number; nombre: string } | null
  participantes: User[]
  gastos: GastoPropuesto[]
  onGastoUpdated: () => void
  onGastoActualizado: (gasto: GastoPropuesto) => void
}

export default function GastosPropuestosPanel({ token, user, participantes, gastos, onGastoUpdated, onGastoActualizado }: Props) {
  const [categorias, setCategorias] = useState<Categoria[]>([])
  const [filtro, setFiltro] = useState<FiltroVoto>('todos')
  const [sort, setSort] = useState<SortOption>('total-desc')
  const [loading, setLoading] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [editandoGasto, setEditandoGasto] = useState<GastoPropuesto | null>(null)
  const [verVotosGasto, setVerVotosGasto] = useState<GastoPropuesto | null>(null)
  const [votandoId, setVotandoId] = useState<number | null>(null)

  useEffect(() => {
    if (!token) return
    setLoading(true)
    getCategorias(token).then((categoriasData) => {
      setCategorias(categoriasData)
    }).finally(() => setLoading(false))
  }, [token])

  const gastosFiltrados = useMemo(
    () => ordenarGastos(filtrarGastos(gastos, filtro, user?.id ?? null), sort),
    [gastos, filtro, sort, user?.id],
  )

  const totalGeneral = gastos.reduce((sum, g) => sum + g.total, 0)

  function handleCategoriaCreada(categoria: Categoria) {
    setCategorias((prev) => [...prev, categoria])
  }

  async function handleVotar(id: number, voto: 0 | 1) {
    if (!token || votandoId !== null) return
    setVotandoId(id)
    try {
      const updated = await votarGastoPropuesto(token, id, voto)
      onGastoActualizado(updated)
    } catch (err) {
      console.error('Error al votar:', err)
    } finally {
      setVotandoId(null)
    }
  }

  async function handleToggleVotacion(id: number) {
    if (!token) return
    try {
      const updated = await toggleVotacion(token, id)
      setVerVotosGasto(updated)
      onGastoActualizado(updated)
    } catch (err) {
      console.error('Error al cambiar votación:', err)
    }
  }

  async function refreshGastosYCategorias() {
    if (!token) return
    onGastoUpdated()
    const categoriasData = await getCategorias(token)
    setCategorias(categoriasData)
  }

  return (
    <>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-4">
        <h2 className="text-xl sm:text-2xl font-semibold m-0" style={{ color: 'var(--text-h)' }}>Gastos Propuestos</h2>
        <div className="flex items-center gap-2">
          <FiltroGastos
            gastos={gastos}
            userId={user?.id ?? null}
            filtro={filtro}
            sort={sort}
            onFilterChange={setFiltro}
            onSortChange={setSort}
          />
          <button
            onClick={() => setShowModal(true)}
            className="px-4 py-2 rounded text-sm cursor-pointer font-inherit border-none text-white"
            style={{ background: 'var(--accent)' }}
          >
            + Crear Gasto
          </button>
        </div>
      </div>

      {loading && <p style={{ color: 'var(--text)' }}>Cargando...</p>}

      {!loading && gastos.length === 0 && (
        <p style={{ color: 'var(--text)' }}>No hay gastos propuestos</p>
      )}

      {!loading && gastos.length > 0 && gastosFiltrados.length === 0 && (
        <p style={{ color: 'var(--text)' }}>Ningún gasto coincide con el filtro</p>
      )}

      {!loading && gastosFiltrados.length > 0 && (
        <>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left" style={{ borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border)', color: 'var(--text)' }}>
                  <th className="p-1 sm:p-2">Categoria</th>
                  <th className="p-1 sm:p-2">Nombre</th>
                  <th className="p-1 sm:p-2">Usuario</th>
                  <th className="p-1 sm:p-2 text-right">Precio Unit.</th>
                  <th className="p-1 sm:p-2 text-right">Cantidad</th>
                  <th className="p-1 sm:p-2 text-right">Total</th>
                  <th className="p-1 sm:p-2 text-center">Votos</th>
                  <th className="p-1 sm:p-2 text-center">Acción</th>
                </tr>
              </thead>
              <tbody>
                {gastosFiltrados.map((g) => (
                  <tr key={g.id} style={{ borderBottom: '1px solid var(--border)', color: 'var(--text-h)' }}>
                    <td className="p-1 sm:p-2 text-xs sm:text-sm">{g.categoria?.nombre}</td>
                    <td className="p-1 sm:p-2 text-xs sm:text-sm">{g.nombre}</td>
                    <td className="p-1 sm:p-2 text-xs sm:text-sm">{participantes.find((p) => p.id === g.usuario_id)?.nombre ?? g.usuario_id}</td>
                    <td className="p-1 sm:p-2 text-xs sm:text-sm text-right">S/{g.precio_unitario.toFixed(2)}</td>
                    <td className="p-1 sm:p-2 text-xs sm:text-sm text-right">{g.cantidad}</td>
                    <td className="p-1 sm:p-2 text-xs sm:text-sm text-right">S/{g.total.toFixed(2)}</td>
                    <td className="p-2 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          disabled={votandoId === g.id || !g.votacion_abierta}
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
                          disabled={votandoId === g.id || !g.votacion_abierta}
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

      {showModal && (
        <CrearGastoModal
          show={showModal}
          onClose={() => setShowModal(false)}
          onCreated={refreshGastosYCategorias}
          token={token}
          categorias={categorias}
          onCategoriaCreada={handleCategoriaCreada}
        />
      )}

      <EditarGastoModal
        show={editandoGasto !== null}
        gasto={editandoGasto}
        onClose={() => setEditandoGasto(null)}
        onUpdated={refreshGastosYCategorias}
        onGastoActualizado={onGastoActualizado}
        token={token}
        categorias={categorias}
        onCategoriaCreada={handleCategoriaCreada}
      />

      <VerVotosModal
        show={verVotosGasto !== null}
        gasto={verVotosGasto}
        user={user}
        token={token}
        onClose={() => setVerVotosGasto(null)}
        onToggleVotacion={handleToggleVotacion}
      />
    </>
  )
}
