<script setup lang="ts">
import type { BookInput } from '~/composables/useBooks'

const props = defineProps<{
  initial?: BookInput
  submitLabel: string
  loading?: boolean
  error?: string
}>()

const emit = defineEmits<{ submit: [payload: BookInput] }>()

const form = reactive<BookInput>({
  title: props.initial?.title ?? '',
  author: props.initial?.author ?? '',
  price: props.initial?.price ?? 0,
  description: props.initial?.description ?? ''
})

const handleSubmit = () => emit('submit', { ...form, price: Number(form.price) })
</script>

<template>
  <form class="space-y-5" @submit.prevent="handleSubmit">
    <div>
      <label for="title" class="label">Title</label>
      <input id="title" v-model="form.title" required placeholder="e.g. The Great Gatsby" class="input" />
    </div>

    <div class="grid gap-5 sm:grid-cols-[1fr_10rem]">
      <div>
        <label for="author" class="label">Author</label>
        <input id="author" v-model="form.author" required placeholder="e.g. F. Scott Fitzgerald" class="input" />
      </div>
      <div>
        <label for="price" class="label">Price (USD)</label>
        <input id="price" v-model="form.price" type="number" min="0" step="0.01" required placeholder="0.00" class="input" />
      </div>
    </div>

    <div>
      <label for="description" class="label">Description</label>
      <textarea
        id="description"
        v-model="form.description"
        rows="5"
        placeholder="A short summary of the book…"
        class="input resize-none"
      />
    </div>

    <p v-if="error" role="alert" class="alert-error">{{ error }}</p>

    <div class="flex justify-end gap-3 border-t border-slate-100 pt-5">
      <button type="button" class="btn btn-secondary" @click="$router.back()">Cancel</button>
      <button type="submit" :disabled="loading" class="btn btn-primary">
        <AppSpinner v-if="loading" />
        {{ loading ? 'Saving…' : submitLabel }}
      </button>
    </div>
  </form>
</template>
