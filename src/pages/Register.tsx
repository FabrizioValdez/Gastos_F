import { useState, type FormEvent } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { registerUser } from '../features/usuarios/services/authService'

export default function Register() {
  const navigate = useNavigate()
  const [nombre, setNombre] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await registerUser(nombre, password)
      navigate('/login')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al registrar')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex justify-center items-center min-h-screen" style={{ background: 'var(--bg)' }}>
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 p-6 sm:p-8 rounded-lg w-full max-w-[350px] mx-4"
        style={{ border: '1px solid var(--border)', background: 'var(--code-bg)' }}
      >
        <h1 className="text-2xl font-semibold m-0 text-center" style={{ color: 'var(--text-h)' }}>
          Registrarse
        </h1>

        <label htmlFor="nombre" className="text-sm" style={{ color: 'var(--text)' }}>Nombre</label>
        <input
          id="nombre"
          type="text"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
          className="px-3 py-2 rounded text-base"
          style={{ border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text-h)', font: 'inherit' }}
        />

        <label htmlFor="password" className="text-sm" style={{ color: 'var(--text)' }}>Contraseña</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="px-3 py-2 rounded text-base"
          style={{ border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text-h)', font: 'inherit' }}
        />

        {error && <p className="text-red-500 text-sm m-0">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="px-4 py-2.5 rounded text-white text-base font-inherit cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed border-none"
          style={{ background: 'var(--accent)' }}
        >
          {loading ? 'Registrando...' : 'Registrarse'}
        </button>

        <Link
          to="/login"
          className="text-center text-sm"
          style={{ color: 'var(--accent)' }}
        >
          Ya tengo cuenta, iniciar sesión
        </Link>
      </form>
    </div>
  )
}
