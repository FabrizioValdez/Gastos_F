import type { GastoPropuesto } from '../services/gastoPropuestoService'

interface Props {
  show: boolean
  gasto: GastoPropuesto | null
  onClose: () => void
}

export default function VerVotosModal({ show, gasto, onClose }: Props) {
  if (!show || !gasto) return null

  const positivos = (gasto.votos ?? []).filter((v) => v.voto === 1)
  const negativos = (gasto.votos ?? []).filter((v) => v.voto === 0)

  return (
    <div
      className="fixed inset-0 flex items-center justify-center z-50"
      style={{ background: 'rgba(0,0,0,0.6)' }}
    >
      <div
        className="p-6 rounded-lg w-full max-w-2xl mx-4 flex flex-col gap-5"
        style={{
          background: 'var(--bg)',
          border: '1px solid var(--border)',
        }}
      >
        <h3
          className="text-lg font-semibold m-0 text-center"
          style={{ color: 'var(--text-h)' }}
        >
          {gasto.nombre}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Positivos */}
          <div>
            <h4
              className="text-sm font-semibold m-0 mb-3 flex items-center gap-2"
              style={{ color: '#4ade80' }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 4l-8 8h16z" />
              </svg>
              Positivos ({positivos.length})
            </h4>

            {positivos.length === 0 ? (
              <p className="text-sm" style={{ color: 'var(--text)' }}>
                Sin votos
              </p>
            ) : (
              <ul className="m-0 p-0 list-none flex flex-col gap-2 max-h-64 overflow-y-auto">
                {positivos.map((v) => (
                  <li
                    key={v.usuario.id}
                    className="flex items-center gap-2 px-3 py-2 rounded text-sm"
                    style={{
                      background: 'var(--code-bg)',
                      color: 'var(--text-h)',
                    }}
                  >
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ background: '#4ade80' }}
                    />
                    {v.usuario.nombre}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Negativos */}
          <div>
            <h4
              className="text-sm font-semibold m-0 mb-3 flex items-center gap-2"
              style={{ color: '#f87171' }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 20l8-8H4z" />
              </svg>
              Negativos ({negativos.length})
            </h4>

            {negativos.length === 0 ? (
              <p className="text-sm" style={{ color: 'var(--text)' }}>
                Sin votos
              </p>
            ) : (
              <ul className="m-0 p-0 list-none flex flex-col gap-2 max-h-64 overflow-y-auto">
                {negativos.map((v) => (
                  <li
                    key={v.usuario.id}
                    className="flex items-center gap-2 px-3 py-2 rounded text-sm"
                    style={{
                      background: 'var(--code-bg)',
                      color: 'var(--text-h)',
                    }}
                  >
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ background: '#f87171' }}
                    />
                    {v.usuario.nombre}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full px-4 py-2 rounded text-sm cursor-pointer font-inherit border-none text-white"
          style={{ background: 'var(--accent)' }}
        >
          Cerrar
        </button>
      </div>
    </div>
  )
}