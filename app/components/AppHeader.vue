<script setup lang="ts">
const auth = useAuthStore()
const { isLoggedIn, user } = storeToRefs(auth)
const { logout } = auth

// Avatar ke liye username ka pehla harf
const initial = computed(() => user.value?.username?.charAt(0).toUpperCase() ?? '?')

const loggingOut = ref(false)
const handleLogout = async () => {
  loggingOut.value = true
  try {
    await logout()
  } finally {
    loggingOut.value = false
  }
}
</script>

<template>
  <header class="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur">
    <div class="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
      <div class="flex items-center gap-8">
        <NuxtLink to="/" class="flex items-center gap-2.5">
          <AppLogo />
          <span class="font-semibold tracking-tight">BookStore</span>
        </NuxtLink>
        <nav class="flex items-center gap-1">
          <NuxtLink to="/" class="nav-link" exact-active-class="nav-link-active">Home</NuxtLink>
          <NuxtLink to="/books" class="nav-link" active-class="nav-link-active">Books</NuxtLink>
        </nav>
      </div>

      <div class="flex items-center gap-3">
        <template v-if="isLoggedIn">
          <NuxtLink to="/register" class="btn btn-secondary">Add user</NuxtLink>
          <div class="flex items-center gap-3 border-l border-slate-200 pl-3">
            <span
              class="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-sm font-semibold text-slate-700"
              :title="user?.username"
            >{{ initial }}</span>
            <button
              :disabled="loggingOut"
              class="text-sm font-medium text-slate-500 transition hover:text-slate-900 disabled:opacity-50"
              @click="handleLogout"
            >
              {{ loggingOut ? 'Logging out…' : 'Log out' }}
            </button>
          </div>
        </template>
        <NuxtLink v-else to="/login" class="btn btn-primary">Sign in</NuxtLink>
      </div>
    </div>
  </header>
</template>
