<script setup lang="ts">
// Keeps <html lang> and text direction in step with the chosen language.
const head = useLocaleHead({ seo: false })

useHead(() => ({
  htmlAttrs: {
    lang: head.value.htmlAttrs?.lang,
    dir: head.value.htmlAttrs?.dir,
  },
}))
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
