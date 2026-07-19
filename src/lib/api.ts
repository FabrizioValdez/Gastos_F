const API_URL = import.meta.env.VITE_API_URL

interface ApiOptions extends RequestInit {
  token?: string | null
}

async function api(endpoint: string, { token, ...options }: ApiOptions = {}): Promise<Response> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  }

  if (token) {
    headers['Authorization'] = `Bearer ${token}`
  }

  const res = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  })

  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: `Error ${res.status}` }))
    throw new Error(error.message || `Error ${res.status}`)
  }

  return res
}

export function apiGet<T>(endpoint: string, token?: string | null): Promise<T> {
  return api(endpoint, { token }).then((res) => res.json())
}

export function apiPost<T>(endpoint: string, body: unknown, token?: string | null): Promise<T> {
  return api(endpoint, { method: 'POST', body: JSON.stringify(body), token }).then((res) => res.json())
}

export function apiPut<T>(endpoint: string, body: unknown, token?: string | null): Promise<T> {
  return api(endpoint, { method: 'PUT', body: JSON.stringify(body), token }).then((res) => res.json())
}
