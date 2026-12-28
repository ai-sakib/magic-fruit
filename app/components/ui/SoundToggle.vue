<script setup lang="ts">
const preferences = usePreferencesStore()
</script>

<template>
  <RoundButton
    data-testid="sound-toggle"
    :aria-pressed="preferences.soundEnabled"
    :icon="preferences.soundEnabled ? 'volume-on' : 'volume-off'"
    :label="
      $t(preferences.soundEnabled ? 'general.sound-off' : 'general.sound-on')
    "
    @click="preferences.toggleSound()" />
</template>
