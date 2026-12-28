<script setup lang="ts">
const COLORS = ['bg-brand', 'bg-yes', 'bg-no', 'bg-sun']

// Derived from the index rather than random, so SSR and client always agree.
const PIECES = Array.from({ length: 48 }, (_, index) => ({
  color: COLORS[index % COLORS.length],
  style: {
    left: `${(index * 37) % 100}%`,
    animationDelay: `${(index % 12) * 0.12}s`,
    animationDuration: `${2.4 + (index % 5) * 0.4}s`,
  },
}))
</script>

<template>
  <div
    aria-hidden="true"
    data-testid="confetti"
    class="pointer-events-none fixed inset-0 z-40 overflow-hidden motion-reduce:hidden">
    <span
      v-for="(piece, index) in PIECES"
      :key="index"
      class="absolute -top-6 h-4 w-2.5 animate-confetti rounded-sm"
      :class="piece.color"
      :style="piece.style" />
  </div>
</template>
