import { useState } from 'react'
import { createGastoPropuesto } from '../services/gastoPropuestoService'
import { createCategoria, type Categoria } from '../../categorias/services/categoriaService'

interface Props {
  show: boolean
  onClose: () => void
  onCreated: () => void
  token: string | null
  categorias: Categoria[]
  onCategoriaCreada: (categoria: Categoria) => void
}

interface FormState {
  categoria_id: string
  nombre: string
  precio_unitario: string
  cantidad: string
}

const initialState: FormState = {
  categoria_id: '',
  nombre: '',
  precio_unitario: '',
  cantidad: '',
}

export default function CrearGastoModal({ show, onClose, onCreated, token, categorias, onCategoriaCreada }: Props) {
  const [form, setForm] = useState<FormState>({ ...initialState })
  const [creando, setCreando] = useState(false)
  const [errorCrear, setErrorCrear] = useState('')
  const [creandoNuevaCategoria, setCreandoNuevaCategoria] = useState(false)
  const [nuevaCategoria, setNuevaCategoria] = useState('')

  if (!show) return null

  return (
    <div
      className="fixed inset-0 flex items-center justify-center z-50"
      style={{ background: 'rgba(0,0,0,0.6)' }}
    >
      <div
        className="p-6 rounded-lg w-full max-w-[400px] mx-4 flex flex-col gap-4"
        style={{ background: 'var(--bg)', border: '1px solid var(--border)' }}
      >
        <h3 className="text-lg font-semibold m-0" style={{ color: 'var(--text-h)' }}>Crear Gasto Propuesto</h3>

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
                disabled={!nuevaCategoria.trim() || creando}
                onClick={async () => {
                  if (!token || !nuevaCategoria.trim()) return
                  setCreando(true)
                  try {
                    const cat = await createCategoria(token, nuevaCategoria.trim())
                    onCategoriaCreada(cat)
                    setForm({ ...form, categoria_id: String(cat.id) })
                    setCreandoNuevaCategoria(false)
                    setNuevaCategoria('')
                  } catch (err) {
                    setErrorCrear(err instanceof Error ? err.message : 'Error al crear categoría')
                  } finally {
                    setCreando(false)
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
            disabled={creando || !form.categoria_id}
            onClick={async () => {
              setErrorCrear('')
              setCreando(true)
              try {
                if (!token) return
                await createGastoPropuesto(token, {
                  categoria_id: Number(form.categoria_id),
                  nombre: form.nombre,
                  precio_unitario: Number(form.precio_unitario),
                  cantidad: Number(form.cantidad),
                })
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
