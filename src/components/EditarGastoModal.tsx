import { useState } from 'react'
import { updateGastoPropuesto, type GastoPropuesto } from '../services/gastoPropuestoService'

interface Props {
  show: boolean
  gasto: GastoPropuesto | null
  onClose: () => void
  onUpdated: () => void
  token: string | null
}

export default function EditarGastoModal({ show, gasto, onClose, onUpdated, token }: Props) {
  const [form, setForm] = useState({
    categoria: gasto?.categoria ?? '',
    nombre: gasto?.nombre ?? '',
    precio_unitario: String(gasto?.precio_unitario ?? ''),
    cantidad: String(gasto?.cantidad ?? ''),
  })
  const [actualizando, setActualizando] = useState(false)
  const [error, setError] = useState('')

  if (!show || !gasto) return null

  return (
    <div
      className="fixed inset-0 flex items-center justify-center z-50"
      style={{ background: 'rgba(0,0,0,0.6)' }}
    >
      <div
        className="p-6 rounded-lg w-[400px] flex flex-col gap-4"
        style={{ background: 'var(--bg)', border: '1px solid var(--border)' }}
      >
        <h3 className="text-lg font-semibold m-0" style={{ color: 'var(--text-h)' }}>Editar Gasto Propuesto</h3>

        <div className="flex flex-col gap-1">
          <label className="text-sm" style={{ color: 'var(--text)' }}>Categoria</label>
          <input
            value={form.categoria}
            onChange={(e) => setForm({ ...form, categoria: e.target.value })}
            className="px-3 py-2 rounded text-sm"
            style={{ border: '1px solid var(--border)', background: 'var(--code-bg)', color: 'var(--text-h)' }}
            required
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm" style={{ color: 'var(--text)' }}>Nombre</label>
          <input
            value={form.nombre}
            onChange={(e) => setForm({ ...form, nombre: e.target.value })}
            className="px-3 py-2 rounded text-sm"
            style={{ border: '1px solid var(--border)', background: 'var(--code-bg)', color: 'var(--text-h)' }}
            required
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm" style={{ color: 'var(--text)' }}>Precio Unitario (S/)</label>
          <input
            type="number"
            min="0"
            step="0.01"
            value={form.precio_unitario}
            onChange={(e) => setForm({ ...form, precio_unitario: e.target.value })}
            className="px-3 py-2 rounded text-sm"
            style={{ border: '1px solid var(--border)', background: 'var(--code-bg)', color: 'var(--text-h)' }}
            required
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm" style={{ color: 'var(--text)' }}>Cantidad</label>
          <input
            type="number"
            min="0"
            step="1"
            value={form.cantidad}
            onChange={(e) => setForm({ ...form, cantidad: e.target.value })}
            className="px-3 py-2 rounded text-sm"
            style={{ border: '1px solid var(--border)', background: 'var(--code-bg)', color: 'var(--text-h)' }}
            required
          />
        </div>

        {error && <p className="text-red-400 text-sm m-0">{error}</p>}

        <div className="flex gap-2 justify-end mt-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded text-sm cursor-pointer font-inherit"
            style={{ border: '1px solid var(--border)', background: 'transparent', color: 'var(--text-h)' }}
          >
            Cancelar
          </button>
          <button
            disabled={actualizando}
            onClick={async () => {
              setError('')
              setActualizando(true)
              try {
                if (!token) return
                await updateGastoPropuesto(token, gasto.id, {
                  categoria: form.categoria,
                  nombre: form.nombre,
                  precio_unitario: Number(form.precio_unitario),
                  cantidad: Number(form.cantidad),
                })
                onClose()
                onUpdated()
              } catch (err) {
                setError(err instanceof Error ? err.message : 'Error al actualizar')
              } finally {
                setActualizando(false)
              }
            }}
            className="px-4 py-2 rounded text-sm cursor-pointer font-inherit border-none text-white disabled:opacity-70"
            style={{ background: 'var(--accent)' }}
          >
            {actualizando ? 'Guardando...' : 'Guardar'}
          </button>
        </div>
      </div>
    </div>
  )
}
