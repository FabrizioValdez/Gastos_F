import { useEffect, useState } from 'react'
import { updateGastoPropuesto, type GastoPropuesto } from '../services/gastoPropuestoService'
import { createCategoria, type Categoria } from '../../categorias/services/categoriaService'

interface Props {
  show: boolean
  gasto: GastoPropuesto | null
  onClose: () => void
  onUpdated: () => void
  onGastoActualizado: (gasto: GastoPropuesto) => void
  token: string | null
  categorias: Categoria[]
  onCategoriaCreada: (categoria: Categoria) => void
}

function formFromGasto(gasto: GastoPropuesto | null) {
  return {
    categoria_id: String(gasto?.categoria_id ?? ''),
    nombre: gasto?.nombre ?? '',
    precio_unitario: String(gasto?.precio_unitario ?? ''),
    cantidad: String(gasto?.cantidad ?? ''),
  }
}

export default function EditarGastoModal({ show, gasto, onClose, onUpdated, onGastoActualizado, token, categorias, onCategoriaCreada }: Props) {
  const [form, setForm] = useState(() => formFromGasto(gasto))
  const [actualizando, setActualizando] = useState(false)
  const [error, setError] = useState('')
  const [creandoNuevaCategoria, setCreandoNuevaCategoria] = useState(false)
  const [nuevaCategoria, setNuevaCategoria] = useState('')

  useEffect(() => {
    if (show) {
      setForm(formFromGasto(gasto))
      setCreandoNuevaCategoria(false)
      setNuevaCategoria('')
      setError('')
    }
  }, [show, gasto])

  if (!show || !gasto) return null

  return (
    <div
      className="fixed inset-0 flex items-center justify-center z-50"
      style={{ background: 'rgba(0,0,0,0.6)' }}
    >
      <div
        className="p-6 rounded-lg w-full max-w-[400px] mx-4 flex flex-col gap-4"
        style={{ background: 'var(--bg)', border: '1px solid var(--border)' }}
      >
        <h3 className="text-lg font-semibold m-0" style={{ color: 'var(--text-h)' }}>Editar Gasto Propuesto</h3>

        <div className="flex flex-col gap-1">
          <label className="text-sm" style={{ color: 'var(--text)' }}>Categoria</label>
          {creandoNuevaCategoria ? (
            <div className="flex gap-2">
              <input
                value={nuevaCategoria}
                onChange={(e) => setNuevaCategoria(e.target.value)}
                placeholder="Nombre de la nueva categoría"
                className="flex-1 px-3 py-2 rounded text-sm"
                style={{ border: '1px solid var(--border)', background: 'var(--code-bg)', color: 'var(--text-h)' }}
                autoFocus
              />
              <button
                disabled={!nuevaCategoria.trim() || actualizando}
                onClick={async () => {
                  if (!token || !nuevaCategoria.trim()) return
                  setActualizando(true)
                  try {
                    const cat = await createCategoria(token, nuevaCategoria.trim())
                    onCategoriaCreada(cat)
                    setForm({ ...form, categoria_id: String(cat.id) })
                    setCreandoNuevaCategoria(false)
                    setNuevaCategoria('')
                  } catch (err) {
                    setError(err instanceof Error ? err.message : 'Error al crear categoría')
                  } finally {
                    setActualizando(false)
                  }
                }}
                className="px-3 py-2 rounded text-xs cursor-pointer font-inherit border-none text-white shrink-0"
                style={{ background: 'var(--accent)' }}
              >
                OK
              </button>
              <button
                onClick={() => { setCreandoNuevaCategoria(false); setNuevaCategoria('') }}
                className="px-3 py-2 rounded text-xs cursor-pointer font-inherit border-none shrink-0"
                style={{ border: '1px solid var(--border)', background: 'transparent', color: 'var(--text-h)' }}
              >
                X
              </button>
            </div>
          ) : (
            <select
              value={form.categoria_id}
              onChange={(e) => {
                if (e.target.value === '__nueva__') {
                  setCreandoNuevaCategoria(true)
                } else {
                  setForm({ ...form, categoria_id: e.target.value })
                }
              }}
              className="px-3 py-2 rounded text-sm"
              style={{ border: '1px solid var(--border)', background: 'var(--code-bg)', color: 'var(--text-h)' }}
              required
            >
              <option value="">Seleccionar categoría</option>
              {categorias.map((c) => (
                <option key={c.id} value={c.id}>{c.nombre}</option>
              ))}
              <option value="__nueva__">+ Nueva categoría</option>
            </select>
          )}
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
            disabled={actualizando || !form.categoria_id}
            onClick={async () => {
              setError('')
              const cambios: Record<string, unknown> = {}
              if (Number(form.categoria_id) !== gasto.categoria_id) cambios.categoria_id = Number(form.categoria_id)
              if (form.nombre !== gasto.nombre) cambios.nombre = form.nombre
              if (Number(form.precio_unitario) !== gasto.precio_unitario) cambios.precio_unitario = Number(form.precio_unitario)
              if (Number(form.cantidad) !== gasto.cantidad) cambios.cantidad = Number(form.cantidad)

              if (Object.keys(cambios).length === 0) {
                onClose()
                return
              }

              setActualizando(true)
              try {
                if (!token) return
                const updated = await updateGastoPropuesto(token, gasto.id, cambios)
                onGastoActualizado(updated)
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
