import type { User } from '../services/userService'

interface Props {
  participantes: User[]
}

export default function ParticipantesSidebar({ participantes }: Props) {
  return (
    <aside
      className="w-[260px] p-4 flex flex-col gap-2 shrink-0"
      style={{ borderRight: '1px solid var(--border)', background: 'var(--code-bg)' }}
    >
      <h2 className="text-lg font-semibold m-0 mb-2" style={{ color: 'var(--text-h)' }}>
        Participantes
      </h2>
      {participantes.map((p) => (
        <div
          key={p.id}
          className="px-3 py-2 rounded text-[0.95rem] flex justify-between items-center"
          style={{ background: 'var(--bg)', border: '1px solid var(--border)', color: 'var(--text-h)' }}
        >
          <span>{p.nombre}</span>
          <span className="text-sm font-semibold" style={{ color: 'var(--accent)' }}>S/{p.gasto.toFixed(2)}</span>
        </div>
      ))}
      {participantes.length === 0 && (
        <p className="text-sm m-0" style={{ color: 'var(--text)' }}>Sin participantes</p>
      )}
      {participantes.length > 0 && (
        <div
          className="px-3 py-2 rounded text-[0.95rem] flex justify-between items-center mt-auto"
          style={{ background: 'var(--accent-bg)', border: '1px solid var(--accent)', color: 'var(--accent)' }}
        >
          <span className="font-semibold">Total recaudado</span>
          <span className="font-bold">S/{participantes.reduce((sum, p) => sum + p.gasto, 0).toFixed(2)}</span>
        </div>
      )}
    </aside>
  )
}
