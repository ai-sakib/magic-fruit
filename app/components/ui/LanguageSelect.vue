<script setup lang="ts">
const { locale, locales, setLocale } = useI18n()

function onChange(event: Event) {
  const { value } = event.target as HTMLSelectElement
  setLocale(value as typeof locale.value)
}
</script>

<template>
  <div class="relative">
    <AppIcon
      name="languages"
      size="sm"
      class="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-brand" />

    <select
      data-testid="language-select"
      :value="locale"
      :aria-label="$t('general.select-language')"
      class="h-12 w-full cursor-pointer appearance-none rounded-full border-3 border-line bg-card pr-8 pl-9 text-sm font-semibold"
      @change="onChange">
      <option v-for="{ code, name } in locales" :key="code" :value="code">
        {{ name }}
      </option>
    </select>

    <AppIcon
      name="chevron-down"
      size="sm"
      class="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-muted" />
  </div>
</template>
