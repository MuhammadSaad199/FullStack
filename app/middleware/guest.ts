// Login/Register pages: pehle se logged in ho toh home par bhej do
export default defineNuxtRouteMiddleware(() => {
  if (useAuthStore().isLoggedIn) {
    return navigateTo('/')
  }
})
