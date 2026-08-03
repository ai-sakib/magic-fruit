<template>
  <button
    :type="type"
    :disabled="disabled"
    :class="[
      BUTTON_BASE,
      BUTTON_VARIANTS[variant],
      BUTTON_SIZES[size],
      block && 'w-full',
    ]">
    <slot name="leading" />
    <span class="truncate"><slot /></span>
    <slot name="trailing" />
  </button>
</template>

<script setup>
import {
  BUTTON_BASE,
  BUTTON_SIZES,
  BUTTON_VARIANTS,
} from '@/components/ui/button.styles'

defineProps({
  variant: {
    type: String,
    default: 'primary',
    validator: value => value in BUTTON_VARIANTS,
  },
  size: {
    type: String,
    default: 'md',
    validator: value => value in BUTTON_SIZES,
  },
  type: { type: String, default: 'button' },
  block: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
})
</script>
