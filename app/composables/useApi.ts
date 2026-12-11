import axios from 'axios'

// apiBase aur auth token ke saath configured axios instance
export const useApi = () => {
  const config = useRuntimeConfig()
  const nuxtApp = useNuxtApp() as any
  // Store yahan nahi bana sakte (auth store khud useApi use karta hai), is liye interceptors mein lete hain
  const auth = () => useAuthStore(nuxtApp.$pinia)

  const api = axios.create({
    baseURL: config.public.apiBase as string
  })

  api.interceptors.request.use((req) => {
    const token = auth().token
    if (token) {
      req.headers.Authorization = `Bearer ${token}`
    }
    return req
  })

  // Share refreshes across API instances created during this Nuxt app request.
  const refreshState = (nuxtApp._authRefreshState ??= { promise: null as Promise<void> | null })

  api.interceptors.response.use(
    (response) => response,
    async (error) => {
      const original = error.config as (typeof error.config & { _retry?: boolean }) | undefined
      const url = original?.url ?? ''

      if (
        error.response?.status !== 401 ||
        !original ||
        original._retry ||
        url.includes('/auth/refresh') ||
        url.includes('/auth/login') ||
        !auth().refreshToken
      ) {
        return Promise.reject(error)
      }

      original._retry = true
      refreshState.promise ??= api
        .post('/auth/refresh', { refreshToken: auth().refreshToken })
        .then(({ data }) => {
          if (!data.token || !data.refreshToken) {
            throw new Error('Refresh response is missing rotated tokens')
          }
          auth().setTokens(data.token, data.refreshToken)
        })
        .finally(() => {
          refreshState.promise = null
        })

      try {
        await refreshState.promise
        original.headers = original.headers ?? {}
        original.headers.Authorization = `Bearer ${auth().token}`
        return api(original)
      } catch (refreshError) {
        auth().clearSession()
        await navigateTo('/login')
        return Promise.reject(refreshError)
      }
    }
  )

  return api
}
