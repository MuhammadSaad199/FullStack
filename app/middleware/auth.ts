export default defineNuxtRouteMiddleware(async () => {
  const auth = useAuthStore()
  if (!auth.token && !(await auth.restoreSession())) {
    return navigateTo('/login')
  }
})
