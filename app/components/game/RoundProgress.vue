<script setup lang="ts">
defineProps<{ current: number; total: number }>()
</script>

<template>
  <div
    class="flex flex-col items-center gap-1 card-surface px-4 py-2"
    data-testid="round-progress">
    <div
      class="flex w-full justify-between"
      role="progressbar"
      :aria-label="$t('general.round-of', { current, total })"
      :aria-valuenow="current"
      aria-valuemin="0"
      :aria-valuemax="total">
      <!-- One star per question; answered and current ones light up. -->
      <svg
        v-for="step in total"
        :key="step"
        viewBox="0 0 24 24"
        aria-hidden="true"
        data-testid="progress-star"
        :data-lit="step <= current"
        class="size-8 stroke-2 transition-transform sm:size-10"
        :class="[
          step <= current
            ? 'fill-sun stroke-sun-edge'
            : 'fill-line stroke-line',
          step === current && 'scale-125 animate-pop',
        ]"
        stroke-linejoin="round">
        <path
          d="m12 2 3 6.500 7 .800-5.200 4.700 1.500 7L12 17.500 5.700 21l1.500-7L2 9.300l7-.800Z" />
      </svg>
    </div>
    <span
      class="text-sm font-semibold text-muted"
      data-testid="round-progress-label">
      {{ $t('general.round-of', { current, total }) }}
    </span>
  </div>
</template>
