<script setup lang="ts">
import type { Fruit } from '~/constants/fruits'

/** `null` when the answers didn't add up to a fruit — i.e. someone cheated. */
defineProps<{ fruit: Fruit | null }>()
</script>

<template>
  <section
    data-testid="result-screen"
    class="flex flex-1 flex-col items-center justify-center gap-4 py-4 text-center">
    <template v-if="fruit">
      <ConfettiBurst />

      <p
        class="inline-flex items-center gap-2 rounded-full bg-sun px-5 py-2 text-xl font-bold text-[#2e1a5e]">
        <AppIcon name="party-popper" />
        {{ $t('general.ta-da') }}
      </p>

      <div
        class="relative grid size-64 animate-pop place-items-center sm:size-80">
        <!-- Sunburst -->
        <span
          aria-hidden="true"
          class="absolute inset-0 animate-spin-slow rounded-full bg-[repeating-conic-gradient(var(--color-sun)_0_12deg,transparent_12deg_24deg)] mask-radial-from-30% mask-radial-to-70%" />
        <div class="relative size-48 card-surface rounded-full! p-5 sm:size-60">
          <FruitImage :id="fruit.id" :alt="$t(fruit.name)" :size="240" eager />
        </div>
        <MagicMascot
          class="absolute -right-2 -bottom-2 size-24 animate-float" />
      </div>
    </template>
    <MagicMascot v-else mood="cheeky" class="size-56 animate-pop" />

    <div class="flex flex-col gap-1 card-surface px-8 py-4">
      <p v-if="fruit" data-testid="answer-label" class="font-medium text-muted">
        {{ $t('general.your-answer') }}
      </p>
      <h2
        data-testid="answer-text"
        class="text-4xl font-bold text-balance text-brand sm:text-6xl">
        {{ fruit ? $t(fruit.name) : $t('general.wrong-answer') }}
      </h2>
      <p v-if="fruit" data-testid="wrong-answer" class="text-sm text-muted">
        ({{ $t('general.or') }} {{ $t('general.wrong-answer') }})
      </p>
    </div>
  </section>
</template>
