import { useState } from 'react'
import { createGastoPropuesto } from '../services/gastoPropuestoService'

interface Props {
  show: boolean
  onClose: () => void
  onCreated: () => void
  token: string | null
  usuario_id: number
}

interface FormState {
  categoria: string
  nombre: string
  precio_unitario: string
  cantidad: string
  total: string
  usuario_id: number
}

const initialState: FormState = {
  categoria: '',
  nombre: '',
  precio_unitario: '',
  cantidad: '',
  total: '',
  usuario_id: 0,
}

export default function CrearGastoModal({ show, onClose, onCreated, token, usuario_id }: Props) {
  const [form, setForm] = useState<FormState>({ ...initialState, usuario_id })
  const [creando, setCreando] = useState(false)
  const [errorCrear, setErrorCrear] = useState('')

  if (!show) return null

  return (
    <div
      className="fixed inset-0 flex items-center justify-center z-50"
      style={{ background: 'rgba(0,0,0,0.6)' }}
    >
      <div
        className="p-6 rounded-lg w-[400px] flex flex-col gap-4"
        style={{ background: 'var(--bg)', border: '1px solid var(--border)' }}
      >
        <h3 className="text-lg font-semibold m-0" style={{ color: 'var(--text-h)' }}>Crear Gasto Propuesto</h3>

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
            onChange={(e) => {
              const pu = e.target.value
              const total = pu === '' || form.cantidad === '' ? '' : String(Number(pu) * Number(form.cantidad))
              setForm({ ...form, precio_unitario: pu, total })
            }}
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
            step="0.01"
            value={form.cantidad}
            onChange={(e) => {
              const c = e.target.value
              const total = c === '' || form.precio_unitario === '' ? '' : String(Number(c) * Number(form.precio_unitario))
              setForm({ ...form, cantidad: c, total })
            }}
            className="px-3 py-2 rounded text-sm"
            style={{ border: '1px solid var(--border)', background: 'var(--code-bg)', color: 'var(--text-h)' }}
            required
          />
        </div>

        {errorCrear && <p className="text-red-400 text-sm m-0">{errorCrear}</p>}

        <div className="flex gap-2 justify-end mt-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded text-sm cursor-pointer font-inherit"
            style={{ border: '1px solid var(--border)', background: 'transparent', color: 'var(--text-h)' }}
          >
            Cancelar
          </button>
          <button
            disabled={creando}
            onClick={async () => {
              setErrorCrear('')
              setCreando(true)
              try {
                if (!token) return
                const payload = {
                  ...form,
                  precio_unitario: Number(form.precio_unitario),
                  cantidad: Number(form.cantidad),
                  total: Number(form.total),
                }
                await createGastoPropuesto(token, payload)
                onClose()
                onCreated()
              } catch (err) {
                setErrorCrear(err instanceof Error ? err.message : 'Error al crear')
              } finally {
                setCreando(false)
              }
            }}
            className="px-4 py-2 rounded text-sm cursor-pointer font-inherit border-none text-white disabled:opacity-70"
            style={{ background: 'var(--accent)' }}
          >
            {creando ? 'Guardando...' : 'Guardar'}
          </button>
        </div>
      </div>
    </div>
  )
}
