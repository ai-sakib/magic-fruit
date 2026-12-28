<script lang="ts">
// Chunky "toy" buttons: the thick bottom edge squashes when pressed.
const BASE =
  'inline-flex touch-manipulation cursor-pointer select-none items-center justify-center gap-2 rounded-full font-semibold border-b-6 transition-[transform,border-width,filter] duration-100 hover:brightness-110 active:translate-y-1 active:border-b-2 disabled:pointer-events-none disabled:opacity-50'

export const BUTTON_VARIANTS = {
  primary: 'bg-brand text-on-brand border-brand-edge',
  positive: 'bg-yes text-on-brand border-yes-edge',
  negative: 'bg-no text-on-brand border-no-edge',
  neutral: 'bg-card text-ink border-line',
} as const

export const BUTTON_SIZES = {
  md: 'min-h-12 px-5 text-base',
  lg: 'min-h-16 px-6 text-xl',
} as const
</script>

<script setup lang="ts">
const {
  variant = 'primary',
  size = 'md',
  block = false,
} = defineProps<{
  variant?: keyof typeof BUTTON_VARIANTS
  size?: keyof typeof BUTTON_SIZES
  block?: boolean
}>()
</script>

<template>
  <button
    type="button"
    :class="[
      BASE,
      BUTTON_VARIANTS[variant],
      BUTTON_SIZES[size],
      block && 'w-full',
    ]">
    <slot name="leading" />
    <span class="truncate"><slot /></span>
    <slot name="trailing" />
  </button>
</template>
