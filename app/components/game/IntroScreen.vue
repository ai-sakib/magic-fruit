<script setup lang="ts">
import type { IconName } from '~/constants/icons'

const STEPS: { icon: IconName; key: string; tile: string }[] = [
  { icon: 'hand-pointer', key: 'intro.step-pick', tile: 'bg-tile-1' },
  { icon: 'check', key: 'intro.step-answer', tile: 'bg-tile-3' },
  { icon: 'sparkles', key: 'intro.step-reveal', tile: 'bg-tile-2' },
]
</script>

<template>
  <section
    data-testid="intro-screen"
    class="flex flex-1 flex-col items-center justify-center gap-5 py-4 text-center">
    <div class="animate-pop">
      <MagicMascot class="size-48 animate-float drop-shadow-xl sm:size-60" />
    </div>

    <div class="flex flex-col gap-1 card-surface px-6 py-4">
      <h1
        data-testid="intro-title"
        class="text-3xl font-bold text-balance text-brand sm:text-5xl">
        {{ $t('general.greetings', { title: $t('project.title') }) }}
      </h1>
      <p class="text-base text-balance text-muted sm:text-lg">
        {{ $t('project.tagline') }}
      </p>
    </div>

    <ol
      class="grid w-full max-w-lg gap-3 text-left sm:grid-cols-3 sm:text-center">
      <li
        v-for="{ icon, key, tile } in STEPS"
        :key="key"
        class="flex items-center gap-3 card-surface p-3 sm:flex-col sm:gap-2">
        <span
          class="grid size-12 shrink-0 place-items-center rounded-full"
          :class="tile">
          <AppIcon :name="icon" size="lg" />
        </span>
        <span class="leading-snug font-medium">{{ $t(key) }}</span>
      </li>
    </ol>
  </section>
</template>
