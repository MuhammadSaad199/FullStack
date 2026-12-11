<script setup lang="ts">
const { isLoggedIn } = storeToRefs(useAuthStore())
const { getBooks } = useBooks()

// Backend /api/book ke liye token chahiye, isliye sirf login hone par fetch
const { data: featured, status } = await useAsyncData(
  'featured-books',
  async () => (isLoggedIn.value ? (await getBooks()).slice(0, 3) : []),
  { server: false, watch: [isLoggedIn] }
)
</script>

<template>
  <section>
    <!-- Hero -->
    <div class="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-700 px-8 py-14 text-white shadow-xl shadow-indigo-200/60">
      <div class="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/5" />
      <div class="pointer-events-none absolute -bottom-10 -left-10 h-48 w-48 rounded-full bg-white/5" />
      <div class="relative z-10 max-w-xl">
        <span class="mb-3 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium backdrop-blur-sm">
          📚 Your next great read awaits
        </span>
        <h1 class="mt-2 text-4xl font-extrabold leading-tight tracking-tight">
          Welcome to<br />BookStore
        </h1>
        <p class="mt-3 text-lg text-indigo-200">Discover, collect and share the books you love.</p>
        <div class="mt-6 flex gap-3">
          <NuxtLink to="/books" class="rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-indigo-700 shadow transition hover:bg-indigo-50">Browse Books</NuxtLink>
          <NuxtLink v-if="!isLoggedIn" to="/login"class="rounded-xl border border-white/40 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/10">Get Started</NuxtLink>
        </div>
      </div>
    </div>

    <!-- Featured -->
    <div class="mt-10">
      <div class="mb-5 flex items-center justify-between">
        <h2 class="text-2xl font-bold text-slate-900">Featured Books</h2>
        <NuxtLink v-if="isLoggedIn" to="/books" class="text-sm font-medium text-indigo-600 hover:underline">View all →</NuxtLink>
      </div>

      <div v-if="!isLoggedIn" class="rounded-xl border border-dashed border-slate-200 bg-white/70 px-6 py-10 text-center">
        <div class="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-indigo-50">
          <svg class="h-6 w-6 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
        </div>
        <p class="text-slate-600">
          <NuxtLink to="/login" class="font-semibold text-indigo-600 hover:underline">Log in</NuxtLink>
          to see featured books
        </p>
      </div>

      <div v-else-if="status === 'pending'" class="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-4">
        <div v-for="n in 3" :key="n" class="h-40 animate-pulse rounded-2xl bg-slate-100" />
      </div>

      <BookList v-else-if="featured?.length" :books="featured" />

      <p v-else class="text-slate-500">No books yet. <NuxtLink to="/books/new" class="text-indigo-600 hover:underline">Add the first one →</NuxtLink></p>
    </div>
  </section>
</template>
