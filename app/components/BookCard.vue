<script setup lang="ts">
import type { Book } from '~/composables/useBooks'

defineProps<{ book: Book }>()
</script>

<template>
  <NuxtLink
    :to="`/books/${book.id}`"
    class="card group flex flex-col overflow-hidden transition hover:border-slate-300 hover:shadow-md"
  >
    <!-- Book cover placeholder -->
    <div class="flex h-32 items-center justify-center border-b border-slate-100 bg-slate-50">
      <svg class="h-9 w-9 text-slate-300 transition group-hover:text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    </div>

    <div class="flex flex-1 flex-col p-4">
      <h3 class="line-clamp-2 font-semibold leading-snug text-slate-900">{{ book.title }}</h3>
      <p class="mt-1 text-sm text-slate-500">{{ book.author }}</p>

      <div class="mt-auto flex items-center justify-between pt-4">
        <span class="text-sm font-semibold text-slate-900">${{ Number(book.price).toFixed(2) }}</span>
        <span class="text-xs font-medium text-slate-400 transition group-hover:text-slate-700">View details →</span>
      </div>
    </div>
  </NuxtLink>
</template>
