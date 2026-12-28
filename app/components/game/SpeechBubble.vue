<script setup lang="ts">
import type MagicMascot from '~/components/ui/MagicMascot.vue'

defineProps<{ mood?: InstanceType<typeof MagicMascot>['$props']['mood'] }>()
</script>

<template>
  <div class="flex items-center gap-3">
    <MagicMascot
      :mood="mood"
      class="size-20 shrink-0 animate-float sm:size-28" />
    <div class="relative flex-1 card-surface px-4 py-3">
      <span
        aria-hidden="true"
        class="absolute top-1/2 -left-2.5 size-4 -translate-y-1/2 rotate-45 border-b-3 border-l-3 border-line bg-card" />
      <slot />
    </div>
  </div>
</template>
