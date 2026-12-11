<script setup lang="ts">
definePageMeta({ middleware: 'auth' })

const { getBooks } = useBooks()
const { isAdmin } = storeToRefs(useAuthStore())

// server: false -> browser se fetch (backend ka dev HTTPS cert Node SSR mein reject hota hai)
const { data: books, status, error } = await useAsyncData('books', getBooks, { server: false })
</script>

<template>
  <section>
    <div class="mb-8 flex items-center justify-between">
      <div class="space-y-1">
        <h1 class="text-3xl font-extrabold text-slate-900">All Books</h1>
        <p class="mt-1 text-sm text-slate-500">{{ books?.length ?? 0 }} books in collection</p>
      </div>
      <NuxtLink
        v-if="isAdmin"
        to="/books/new"
        class="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-indigo-200 transition hover:bg-indigo-700 hover:shadow-md"
      >
        <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4" />
        </svg>
        Add Book
      </NuxtLink>
    </div>

    <!-- Skeleton -->
    <div v-if="status === 'pending'" class="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-4">
      <div v-for="n in 6" :key="n" class="h-44 animate-pulse rounded-2xl bg-slate-100" />
    </div>

    <!-- Error -->
    <div v-else-if="error" class="rounded-xl border border-red-100 bg-red-50 px-5 py-4 text-sm text-red-700">
      {{ apiError(error) }}
    </div>

    <!-- Empty -->
    <div v-else-if="!books?.length" class="rounded-xl border border-dashed border-slate-200 bg-white/70 py-16 text-center">
      <div class="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50">
        <svg class="h-7 w-7 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      </div>
      <p class="font-semibold text-slate-700">No books yet</p>
      <p class="mt-1 text-sm text-slate-500">Be the first to add a book to the collection.</p>
      <NuxtLink v-if="isAdmin" to="/books/new" class="mt-4 inline-block rounded-xl bg-indigo-600 px-5 py-2 text-sm font-semibold text-white hover:bg-indigo-700">Add First Book</NuxtLink>
    </div>

    <BookList v-else :books="books" />
  </section>
</template>
