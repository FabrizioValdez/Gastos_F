import type { GastoPropuesto } from '../types'
import type { User } from '../../usuarios/services/userService'

interface Props {
  gastos: GastoPropuesto[]
  participantes: User[]
  userId: number | null
  votandoId: number | null
  onVotar: (id: number, voto: 0 | 1) => void
  onVerVotos: (gasto: GastoPropuesto) => void
  onEditar: (gasto: GastoPropuesto) => void
  totalGeneral: number
}

export default function TablaGastos({ gastos, participantes, userId, votandoId, onVotar, onVerVotos, onEditar, totalGeneral }: Props) {
  return (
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
            {gastos.map((g) => (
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
                      onClick={() => onVotar(g.id, 1)}
                      className="flex items-center gap-1 px-2 py-1 rounded text-xs cursor-pointer font-inherit border-none transition-opacity disabled:opacity-50"
                      style={{
                        background: 'var(--accent-bg)',
                        color: '#4ade80',
                      }}
                    >
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 4l-8 8h16z" /></svg>
                      {g.votos_positivos_count}
                    </button>
                    <button
                      disabled={votandoId === g.id || !g.votacion_abierta}
                      onClick={() => onVotar(g.id, 0)}
                      className="flex items-center gap-1 px-2 py-1 rounded text-xs cursor-pointer font-inherit border-none transition-opacity disabled:opacity-50"
                      style={{
                        background: 'transparent',
                        border: '1px solid var(--border)',
                        color: '#f87171',
                      }}
                    >
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 20l8-8H4z" /></svg>
                      {g.votos_negativos_count}
                    </button>
                  </div>
                </td>
                <td className="p-2 text-center">
                  <div className="flex items-center justify-center gap-2">
                    <button
                      onClick={() => onVerVotos(g)}
                      className="flex items-center px-2 py-1 rounded text-xs cursor-pointer font-inherit border-none"
                      style={{ background: 'transparent', border: '1px solid var(--border)', color: 'var(--text)' }}
                      title="Ver votos"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></svg>
                    </button>
                    {g.usuario_id === userId && (
                      <button
                        onClick={() => onEditar(g)}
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
  )
}
