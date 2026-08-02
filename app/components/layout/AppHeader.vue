<template>
  <header
    class="flex items-center justify-between gap-3 py-4 sm:py-6"
    data-testid="app-header">
    <div class="flex min-w-0 items-center gap-2.5">
      <span
        class="grid h-10 w-10 place-items-center rounded-2xl bg-linear-to-br from-brand to-accent text-on-brand shadow-lift">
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
    </div>

    <div class="flex shrink-0 items-center gap-1.5 sm:gap-2">
      <ThemeToggle />
      <SoundToggle />
      <LanguageSelect class="w-32 sm:w-44" />
    </div>
  </header>
</template>

<script setup>
import AppIcon from '@/components/ui/AppIcon.vue'
import ThemeToggle from '@/components/ui/ThemeToggle.vue'
import SoundToggle from '@/components/ui/SoundToggle.vue'
import LanguageSelect from '@/components/ui/LanguageSelect.vue'
</script>
