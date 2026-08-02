<template>
  <button
    type="button"
    data-testid="theme-toggle"
    :data-theme-mode="theme"
    :aria-label="label"
    :title="label"
    class="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-line bg-card text-muted transition hover:border-brand-hairline hover:text-brand active:scale-95"
    @click="cycleTheme">
    <AppIcon :name="ICONS_BY_THEME[theme]" size="md" />
  </button>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useTheme } from '@/composables/useTheme'
import AppIcon from '@/components/ui/AppIcon.vue'

const ICONS_BY_THEME = {
  system: 'monitor',
  light: 'sun',
  dark: 'moon',
}

const { theme, cycleTheme } = useTheme()
const { t } = useI18n()

const label = computed(
  () => `${t('general.theme')}: ${t(`general.theme-${theme.value}`)}`
)
</script>
