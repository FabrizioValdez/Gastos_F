import type { GastoPropuesto } from '../services/gastoPropuestoService'

interface Props {
  show: boolean
  gasto: GastoPropuesto | null
  user: { id: number; nombre: string } | null
  token: string | null
  onClose: () => void
  onToggleVotacion: (id: number) => Promise<void>
}

export default function VerVotosModal({ show, gasto, user, onClose, onToggleVotacion }: Props) {
  if (!show || !gasto) return null

  const positivos = (gasto.votos ?? []).filter((v) => v.voto === 1)
  const negativos = (gasto.votos ?? []).filter((v) => v.voto === 0)
  const participantesCount = positivos.length
  const cadaUno = participantesCount > 0 ? gasto.total / participantesCount : 0

  return (
    <div
      className="fixed inset-0 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="absolute inset-0"
        style={{ background: 'rgba(0,0,0,0.6)' }}
      />

      <div
        className="relative rounded-xl w-full max-w-lg flex flex-col gap-5 overflow-hidden"
        style={{
          background: 'var(--bg)',
          border: '1px solid var(--border)',
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 pt-5 pb-0 text-center">
          <div className="flex items-center justify-center gap-2 mb-1">
            <h3 className="text-xl font-bold m-0" style={{ color: 'var(--text-h)' }}>
              {gasto.nombre}
            </h3>
            <span
              className="text-xs font-semibold px-2 py-0.5 rounded-full shrink-0"
              style={{
                background: gasto.votacion_abierta ? 'rgba(74,222,128,0.15)' : 'rgba(248,113,113,0.15)',
                color: gasto.votacion_abierta ? '#4ade80' : '#f87171',
              }}
            >
              {gasto.votacion_abierta ? 'Abierta' : 'Cerrada'}
            </span>
          </div>
          <p className="text-sm m-0" style={{ color: 'var(--text)' }}>
            Total: <strong style={{ color: 'var(--text-h)' }}>S/{gasto.total.toFixed(2)}</strong>
          </p>
        </div>

        {/* Resumen de gasto */}
        <div
          className="mx-5 px-4 py-3 rounded-lg flex items-center justify-between text-sm"
          style={{ background: 'var(--code-bg)', border: '1px solid var(--border)' }}
        >
          <div className="flex flex-col gap-0.5">
            <span style={{ color: 'var(--text)' }}>
              Participantes: <strong style={{ color: 'var(--text-h)' }}>{participantesCount}</strong>
            </span>
            {participantesCount > 0 && (
              <span style={{ color: 'var(--text)' }}>
                C/u paga: <strong style={{ color: 'var(--accent)' }}>S/{cadaUno.toFixed(2)}</strong>
              </span>
            )}
          </div>
          {gasto.usuario_id === user?.id && (
            <button
              onClick={() => onToggleVotacion(gasto.id)}
              className="text-xs px-3 py-1.5 rounded-lg cursor-pointer font-inherit border-none transition-all"
              style={{
                background: gasto.votacion_abierta
                  ? 'rgba(248,113,113,0.15)'
                  : 'rgba(74,222,128,0.15)',
                color: gasto.votacion_abierta ? '#f87171' : '#4ade80',
                border: `1px solid ${gasto.votacion_abierta ? 'rgba(248,113,113,0.3)' : 'rgba(74,222,128,0.3)'}`,
              }}
            >
              {gasto.votacion_abierta ? 'Cerrar votación' : 'Abrir votación'}
            </button>
          )}
        </div>

        {/* Votos */}
        <div className="px-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <h4
              className="text-sm font-semibold m-0 mb-2 flex items-center gap-1.5"
              style={{ color: '#4ade80' }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 4l-8 8h16z" />
              </svg>
              A favor
              <span className="text-xs font-normal" style={{ color: 'var(--text)' }}>
                ({positivos.length})
              </span>
            </h4>

            {positivos.length === 0 ? (
              <p className="text-sm py-2 m-0" style={{ color: 'var(--text)' }}>
                Sin votos
              </p>
            ) : (
              <ul className="m-0 p-0 list-none flex flex-col gap-1.5 max-h-40 overflow-y-auto">
                {positivos.map((v) => (
                  <li
                    key={v.usuario.id}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm"
                    style={{
                      background: 'var(--code-bg)',
                      color: 'var(--text-h)',
                    }}
                  >
                    <span className="w-2 h-2 rounded-full shrink-0" style={{ background: '#4ade80' }} />
                    {v.usuario.nombre}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div>
            <h4
              className="text-sm font-semibold m-0 mb-2 flex items-center gap-1.5"
              style={{ color: '#f87171' }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 20l8-8H4z" />
              </svg>
              En contra
              <span className="text-xs font-normal" style={{ color: 'var(--text)' }}>
                ({negativos.length})
              </span>
            </h4>

            {negativos.length === 0 ? (
              <p className="text-sm py-2 m-0" style={{ color: 'var(--text)' }}>
                Sin votos
              </p>
            ) : (
              <ul className="m-0 p-0 list-none flex flex-col gap-1.5 max-h-40 overflow-y-auto">
                {negativos.map((v) => (
                  <li
                    key={v.usuario.id}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm"
                    style={{
                      background: 'var(--code-bg)',
                      color: 'var(--text-h)',
                    }}
                  >
                    <span className="w-2 h-2 rounded-full shrink-0" style={{ background: '#f87171' }} />
                    {v.usuario.nombre}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 pb-5">
          <button
            onClick={onClose}
            className="w-full px-4 py-2.5 rounded-lg text-sm font-medium cursor-pointer font-inherit border-none transition-all"
            style={{
              background: 'var(--accent)',
              color: '#fff',
            }}
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  )
}
