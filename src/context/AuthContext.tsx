import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'
import { login as loginApi, type LoginResponse } from '../features/usuarios/services/authService'

interface AuthState {
  user: LoginResponse['usuario'] | null
  token: string | null
  isAuthenticated: boolean
}

interface AuthContextType extends AuthState {
  login: (nombre: string, password: string) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

function getInitialState(): AuthState {
  const token = localStorage.getItem('token')
  const user = localStorage.getItem('user')
  if (token && user) {
    return { token, user: JSON.parse(user), isAuthenticated: true }
  }
  return { user: null, token: null, isAuthenticated: false }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>(getInitialState)

  const login = useCallback(async (nombre: string, password: string) => {
    const data = await loginApi(nombre, password)
    localStorage.setItem('token', data.token)
    localStorage.setItem('user', JSON.stringify(data.usuario))
    setState({ user: data.usuario, token: data.token, isAuthenticated: true })
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setState({ user: null, token: null, isAuthenticated: false })
  }, [])

  return (
    <AuthContext.Provider value={{ ...state, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth debe usarse dentro de AuthProvider')
  return ctx
}
