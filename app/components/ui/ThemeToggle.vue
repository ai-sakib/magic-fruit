<script setup lang="ts">
const THEMES = {
  system: 'monitor',
  light: 'sun',
  dark: 'moon',
} as const

type Theme = keyof typeof THEMES

const colorMode = useColorMode()
const { t } = useI18n()

const theme = computed<Theme>(() =>
  colorMode.preference in THEMES ? (colorMode.preference as Theme) : 'system',
)

/** Step through system -> light -> dark -> system. */
function cycle() {
  const order = Object.keys(THEMES) as Theme[]
  colorMode.preference = order[(order.indexOf(theme.value) + 1) % order.length]!
}
</script>

<template>
  <!-- The stored theme is only known in the browser. -->
  <ClientOnly>
    <RoundButton
      data-testid="theme-toggle"
      :data-theme-mode="theme"
      :icon="THEMES[theme]"
      :label="`${t('general.theme')}: ${t(`general.theme-${theme}`)}`"
      @click="cycle" />
    <template #fallback>
      <span class="size-12 shrink-0" />
    </template>
  </ClientOnly>
</template>
