<template>
  <header
    class="flex items-center justify-between gap-3 py-4 sm:py-6"
    data-testid="app-header">
    <!--
      Mid-game the whole brand block doubles as a way home, matching the
      "Home" control on the game screens. On the intro it is inert — there is
      nowhere to go — so it renders as plain text with no button affordance.
    -->
    <component
      :is="game.isPlaying ? 'button' : 'div'"
      :type="game.isPlaying ? 'button' : undefined"
      :aria-label="game.isPlaying ? $t('general.quit') : undefined"
      :title="game.isPlaying ? $t('general.home') : undefined"
      data-testid="app-logo"
      :data-interactive="game.isPlaying ? 'true' : 'false'"
      class="flex min-w-0 items-center gap-2.5 rounded-2xl text-left transition"
      :class="game.isPlaying && 'cursor-pointer hover:opacity-75 active:scale-95'"
      @click="onLogoClick">
      <span
        class="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-linear-to-br from-brand to-accent text-on-brand shadow-lift">
        <AppIcon name="sparkles" size="md" />
      </span>

      <!-- Three controls plus a wordmark won't fit a small phone; the mark
           carries the branding there and the intro screen shows the name. -->
      <span class="hidden min-w-0 sm:block">
        <span
          class="block truncate text-base font-extrabold tracking-tight sm:text-lg"
          data-testid="app-title"
          v-text="$t('project.title')" />
        <span
          class="hidden text-xs text-muted md:block"
          v-text="$t('project.tagline')" />
      </span>
    </component>

    <div class="flex shrink-0 items-center gap-1.5 sm:gap-2">
      <ThemeToggle />
      <SoundToggle />
      <LanguageSelect class="w-32 sm:w-44" />
    </div>
  </header>
</template>

<script setup>
import { useGameStore } from '@/stores/game'
import AppIcon from '@/components/ui/AppIcon.vue'
import ThemeToggle from '@/components/ui/ThemeToggle.vue'
import SoundToggle from '@/components/ui/SoundToggle.vue'
import LanguageSelect from '@/components/ui/LanguageSelect.vue'

const game = useGameStore()

function onLogoClick() {
  if (game.isPlaying) {
    game.requestExit()
  }
}
</script>
