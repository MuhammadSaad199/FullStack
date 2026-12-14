<script setup lang="ts">
definePageMeta({ middleware: 'guest' })

const { login } = useAuthStore()
const route = useRoute()

const form = reactive({ userEmail: '', password: '' })
const error = ref('')
const loading = ref(false)
const showPassword = ref(false)

const handleLogin = async () => {
  error.value = ''
  loading.value = true
  try {
    await login(form)
    await navigateTo((route.query.redirect as string) || '/')
  } catch (e: any) {
    error.value = e?.response?.data?.message || 'Login failed'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="flex min-h-[75vh] items-center justify-center">
    <div class="w-full max-w-sm">
      <div class="mb-8 flex flex-col items-center text-center">
        <AppLogo />
        <h1 class="mt-5 text-xl font-semibold tracking-tight">Sign in to BookStore</h1>
        <p class="mt-1 text-sm text-slate-500">Welcome back. Please enter your details.</p>
      </div>

      <div class="card p-6 sm:p-8">
        <form class="space-y-5" @submit.prevent="handleLogin">
          <div>
            <label for="email" class="label">Email</label>
            <input
              id="email"
              v-model="form.userEmail"
              type="email"
              autocomplete="email"
              required
              placeholder="you@example.com"
              class="input"
            />
          </div>

          <div>
            <label for="password" class="label">Password</label>
            <div class="relative">
              <input
                id="password"
                v-model="form.password"
                :type="showPassword ? 'text' : 'password'"
                autocomplete="current-password"
                required
                placeholder="••••••••"
                class="input pr-16"
              />
              <button
                type="button"
                class="absolute inset-y-0 right-0 px-3 text-xs font-medium text-slate-500 hover:text-slate-900"
                @click="showPassword = !showPassword"
              >
                {{ showPassword ? 'Hide' : 'Show' }}
              </button>
            </div>
          </div>

          <p v-if="error" role="alert" class="alert-error">{{ error }}</p>

          <button type="submit" :disabled="loading" class="btn btn-primary w-full">
            <AppSpinner v-if="loading" />
            {{ loading ? 'Signing in…' : 'Sign in' }}
          </button>
        </form>
      </div>

      <p class="mt-6 text-center text-xs text-slate-400">Accounts are created by an administrator.</p>
    </div>
  </div>
</template>
