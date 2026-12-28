<script setup lang="ts">
import { ICONS, type IconName } from '~/constants/icons'

const SIZES = { sm: 'size-4', md: 'size-6', lg: 'size-7' } as const

const { name, size = 'md' } = defineProps<{
  name: IconName
  size?: keyof typeof SIZES
}>()
</script>

<template>
  <!-- Decorative only; the body is a trusted constant, never user input. -->
  <!-- eslint-disable vue/no-v-html -->
  <svg
    :data-icon="name"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2.5"
    stroke-linecap="round"
    stroke-linejoin="round"
    class="inline-block shrink-0"
    :class="SIZES[size]"
    aria-hidden="true"
    v-html="ICONS[name]" />
</template>
