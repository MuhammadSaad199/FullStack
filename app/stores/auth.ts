import { defineStore } from 'pinia'

export interface AuthUser {
  username: string
  userEmail: string
  roles: string[]
}

interface AuthResponse {
  token: string
  refreshToken?: string
  user?: AuthUser
}

// 30 din: expired JWT bhi rehna chahiye taake useApi 401 pe refresh kar sake
const COOKIE_OPTIONS = { maxAge: 30 * 24 * 60 * 60 }

// Poori app ki auth state yahan hai (token, user, roles). Cookies mein hai, is liye refresh ke baad bhi rehti hai.
export const useAuthStore = defineStore('auth', () => {
  const api = useApi()

  // ---- State ----
  const token = useCookie<string | null>('token', COOKIE_OPTIONS)
  const refreshToken = useCookie<string | null>('refreshToken', COOKIE_OPTIONS)
  const user = useCookie<AuthUser | null>('user', COOKIE_OPTIONS)

  // ---- Getters ----
  const isLoggedIn = computed(() => !!token.value)
  const roles = computed(() => user.value?.roles ?? [])
  const hasRole = (role: string) => roles.value.some(r => r.toLowerCase() === role.toLowerCase())
  const isAdmin = computed(() => hasRole('admin'))

  // ---- Actions ----
  const setTokens = (newToken: string, newRefreshToken?: string | null) => {
    token.value = newToken
    if (newRefreshToken !== undefined) refreshToken.value = newRefreshToken
  }

  const setSession = (res: AuthResponse) => {
    setTokens(res.token, res.refreshToken ?? null)
    user.value = res.user ?? null
  }

  const clearSession = () => {
    token.value = null
    refreshToken.value = null
    user.value = null
  }

  const register = async (payload: {
    username: string
    userEmail: string
    password: string
    confirm: string
    role: string
  }) => {
    const { data } = await api.post<AuthResponse>('/auth/register', payload)
    setSession(data)
    return data
  }

  const login = async (payload: { userEmail: string; password: string }) => {
    const { data } = await api.post<AuthResponse>('/auth/login', payload)
    setSession(data)
    return data
  }

  // Token nahi hai lekin refreshToken hai -> naya token le lo
  const restoreSession = async () => {
    if (token.value) return true
    if (!refreshToken.value) return false

    try {
      const { data } = await api.post<AuthResponse>('/auth/refresh', { refreshToken: refreshToken.value })
      if (!data.token || !data.refreshToken) throw new Error('Refresh response is missing rotated tokens')
      setTokens(data.token, data.refreshToken)
      return true
    } catch {
      clearSession()
      return false
    }
  }

  const logout = async () => {
    // Backend ko batao (token abhi cookie mein hai, useApi khud laga deta hai)
    try {
      await api.post('/auth/logout', { refreshToken: refreshToken.value })
    } catch (e) {
      // Backend fail ho (token expire/server band) tab bhi local logout karna hai
      console.warn('Logout API failed:', e)
    }
    clearSession()
    await navigateTo('/login')
  }

  return {
    token, refreshToken, user,
    isLoggedIn, roles, hasRole, isAdmin,
    setTokens, clearSession, register, login, restoreSession, logout
  }
})
