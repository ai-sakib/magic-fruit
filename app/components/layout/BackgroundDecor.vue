<script setup lang="ts">
// Fixed positions, so server and client render the same sky.
const CLOUDS = [
  { top: '12%', scale: 1, delay: '-8s' },
  { top: '34%', scale: 0.6, delay: '-38s' },
  { top: '58%', scale: 0.8, delay: '-22s' },
]
const STARS = [
  [8, 12],
  [22, 38],
  [37, 8],
  [52, 27],
  [66, 11],
  [81, 33],
  [92, 16],
  [14, 62],
  [88, 58],
  [45, 48],
]
</script>

<template>
  <!-- Purely decorative sky: clouds by day, stars by night. -->
  <div
    aria-hidden="true"
    class="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-linear-to-b from-sky-top to-sky-bottom">
    <span
      v-for="([left, top], index) in STARS"
      :key="index"
      class="absolute hidden size-2 animate-twinkle rounded-full bg-sun dark:block"
      :style="{
        left: `${left}%`,
        top: `${top}%`,
        animationDelay: `${index * 0.3}s`,
      }" />

    <div
      v-for="cloud in CLOUDS"
      :key="cloud.top"
      class="absolute left-0 animate-drift opacity-80"
      :style="{ top: cloud.top, animationDelay: cloud.delay }">
      <svg
        viewBox="0 0 120 60"
        class="w-40 fill-cloud"
        :style="{ scale: cloud.scale }">
        <path d="M25 55a22 22 0 0 1 3-44 28 28 0 0 1 52 2 21 21 0 1 1 12 42Z" />
      </svg>
    </div>

    <svg
      viewBox="0 0 400 100"
      preserveAspectRatio="none"
      class="absolute bottom-0 h-40 w-full">
      <path d="M0 55Q80 5 180 50t220-20v70H0Z" class="fill-hill-back" />
      <path d="M0 80q100-45 210-5t190-15v40H0Z" class="fill-hill-front" />
    </svg>
  </div>
</template>
