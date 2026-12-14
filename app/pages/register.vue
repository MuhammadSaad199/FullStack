<script setup lang="ts">
// Sirf logged-in users naya account register kar sakte hain
definePageMeta({ middleware: 'auth' })

const { register } = useAuthStore()

const form = reactive({
  username: '',
  userEmail: '',
  password: '',
  confirm: '',
  role: ''
})
const error = ref('')
const loading = ref(false)

const handleRegister = async () => {
  error.value = ''
  loading.value = true
  try {
    await register(form)
    await navigateTo('/')
  } catch (e: any) {
    error.value = e?.response?.data?.message || 'Registration failed'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="mx-auto max-w-lg">
    <div class="mb-6">
      <h1 class="text-2xl font-semibold tracking-tight">Create user</h1>
      <p class="mt-1 text-sm text-slate-500">Add a new account and assign a role.</p>
    </div>

    <div class="card p-6 sm:p-8">
      <form class="space-y-5" @submit.prevent="handleRegister">
        <div class="grid gap-5 sm:grid-cols-2">
          <div>
            <label for="username" class="label">Username</label>
            <input id="username" v-model="form.username" autocomplete="off" required placeholder="johndoe" class="input" />
          </div>
          <div>
            <label for="role" class="label">Role</label>
            <!-- value wahi honi chahiye jo backend mein role ka exact naam hai -->
            <select id="role" v-model="form.role" required class="input">
              <option value="" disabled>Select a role</option>
              <option value="Customer">Customer</option>
              <option value="Admin">Admin</option>
            </select>
          </div>
        </div>

        <div>
          <label for="email" class="label">Email</label>
          <input id="email" v-model="form.userEmail" type="email" autocomplete="off" required placeholder="name@example.com" class="input" />
        </div>

        <div class="grid gap-5 sm:grid-cols-2">
          <div>
            <label for="password" class="label">Password</label>
            <input id="password" v-model="form.password" type="password" autocomplete="new-password" required placeholder="••••••••" class="input" />
          </div>
          <div>
            <label for="confirm" class="label">Confirm password</label>
            <input id="confirm" v-model="form.confirm" type="password" autocomplete="new-password" required placeholder="••••••••" class="input" />
          </div>
        </div>

        <p v-if="error" role="alert" class="alert-error">{{ error }}</p>

        <div class="flex justify-end gap-3 border-t border-slate-100 pt-5">
          <button type="button" class="btn btn-secondary" @click="$router.back()">Cancel</button>
          <button type="submit" :disabled="loading" class="btn btn-primary">
            <AppSpinner v-if="loading" />
            {{ loading ? 'Creating…' : 'Create user' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>
