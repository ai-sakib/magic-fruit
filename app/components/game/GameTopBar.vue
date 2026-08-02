<template>
  <div class="flex items-center pb-2">
    <BaseButton
      data-testid="exit-button"
      variant="ghost"
      size="sm"
      class="-ml-2 px-2"
      :aria-label="$t('general.quit')"
      @click="$emit('exit')">
      <template #leading>
        <AppIcon name="house" size="sm" />
      </template>
      {{ $t('general.home') }}
    </BaseButton>
  </div>
</template>

<script setup>
import AppIcon from '@/components/ui/AppIcon.vue'
import BaseButton from '@/components/ui/BaseButton.vue'

defineEmits(['exit'])
</script>
