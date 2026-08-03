<template>
  <picture>
    <!--
      The WebP copies are thumbnail-sized (~50-100px), which is plenty for the
      grid but visibly soft once the artwork is displayed large. `highQuality`
      drops that source so the browser has to take the full-resolution PNG.
    -->
    <source
      v-if="!highQuality"
      :srcset="`/images/fruits/${id}.webp`"
      type="image/webp" />
    <img
      data-testid="fruit-image"
      :src="`/images/fruits/${id}.png`"
      :alt="alt"
      :width="size"
      :height="size"
      :loading="eager ? 'eager' : 'lazy'"
      decoding="async"
      class="h-full w-full object-contain" />
  </picture>
</template>

<script setup>
defineProps({
  id: { type: Number, required: true },
  alt: { type: String, default: '' },
  /** Intrinsic size hint — reserves space so the grid never shifts on load. */
  size: { type: Number, default: 96 },
  eager: { type: Boolean, default: false },
  /** Force the full-resolution PNG — for the few places shown large. */
  highQuality: { type: Boolean, default: false },
})
</script>
