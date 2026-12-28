<script setup lang="ts">
const game = useGameStore()
</script>

<template>
  <header
    class="flex items-center justify-between gap-2 py-3 sm:py-5"
    data-testid="app-header">
    <!-- Mid-game the brand doubles as a way home; on the intro it is inert. -->
    <component
      :is="game.isPlaying ? 'button' : 'div'"
      :type="game.isPlaying ? 'button' : undefined"
      :aria-label="game.isPlaying ? $t('general.quit') : undefined"
      :title="game.isPlaying ? $t('general.home') : undefined"
      data-testid="app-logo"
      class="flex min-w-0 items-center gap-2 rounded-full text-left"
      :class="
        game.isPlaying &&
        'cursor-pointer transition hover:scale-105 active:scale-95'
      "
      @click="game.requestExit()">
      <span
        class="grid size-12 shrink-0 place-items-center rounded-full border-3 border-line bg-card">
        <MagicMascot class="size-10" />
      </span>
      <!-- The wordmark doesn't fit a small phone beside three controls. -->
      <span
        class="hidden truncate text-xl font-bold sm:block"
        data-testid="app-title">
        {{ $t('project.title') }}
      </span>
    </component>

    <div class="flex shrink-0 items-center gap-1.5 sm:gap-2">
      <ThemeToggle />
      <SoundToggle />
      <LanguageSelect class="w-32 sm:w-40" />
    </div>
  </header>
</template>
