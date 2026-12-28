<script setup lang="ts">
const {
  id,
  alt,
  size = 96,
  eager = false,
} = defineProps<{
  id: number
  alt: string
  /** Intrinsic size hint — reserves space so the grid never shifts on load. */
  size?: number
  eager?: boolean
}>()
</script>

<template>
  <img
    data-testid="fruit-image"
    :src="`/images/fruits/${id}.webp`"
    :alt="alt"
    :width="size"
    :height="size"
    :loading="eager ? 'eager' : 'lazy'"
    decoding="async"
    class="h-full w-full object-contain" />
</template>
