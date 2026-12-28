<script setup lang="ts">
import type { IconName } from '~/constants/icons'

defineProps<{ icon: IconName; label: string }>()
</script>

<template>
  <button
    type="button"
    :aria-label="label"
    :title="label"
    class="grid size-12 shrink-0 cursor-pointer place-items-center rounded-full border-3 border-line bg-card text-brand transition hover:scale-110 active:scale-95">
    <AppIcon :name="icon" />
  </button>
</template>
