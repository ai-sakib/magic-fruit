<template>
  <Transition name="actions" mode="out-in">
    <!--
      Every phase's primary actions, so the bar that holds them can stay mounted
      for the whole game. Only this group swaps, and every button is `lg`, which
      keeps the bar exactly one height from the intro to the reveal.
    -->
    <div :key="phase" class="flex w-full items-center gap-3">
      <template v-if="phase === PHASE.Intro">
        <BaseButton
          data-testid="start-button"
          size="lg"
          block
          @click="$emit('start')">
          <template #leading>
            <AppIcon name="play" size="md" />
          </template>
          {{ $t('general.play') }}
        </BaseButton>
      </template>

      <template v-else-if="phase === PHASE.Board">
        <BaseButton
          data-testid="back-button"
          variant="neutral"
          size="lg"
          class="flex-1"
          @click="$emit('back')">
          <template #leading>
            <AppIcon name="arrow-left" size="sm" />
          </template>
          {{ $t('general.previous') }}
        </BaseButton>

        <BaseButton
          data-testid="next-button"
          variant="primary"
          size="lg"
          class="flex-1 grow-[1.6]"
          @click="$emit('next')">
          {{ $t('general.next') }}
          <template #trailing>
            <AppIcon name="arrow-right" size="sm" />
          </template>
        </BaseButton>
      </template>

      <template v-else-if="phase === PHASE.Question">
        <BaseButton
          data-testid="no-button"
          variant="negative"
          size="lg"
          class="flex-1"
          @click="$emit('answer', false)">
          <template #leading>
            <AppIcon name="x" size="sm" />
          </template>
          {{ $t('general.no') }}
        </BaseButton>

        <BaseButton
          data-testid="yes-button"
          variant="positive"
          size="lg"
          class="flex-1"
          @click="$emit('answer', true)">
          {{ $t('general.yes') }}
          <template #trailing>
            <AppIcon name="check" size="sm" />
          </template>
        </BaseButton>
      </template>

      <template v-else>
        <BaseButton
          data-testid="play-again-button"
          size="lg"
          block
          @click="$emit('restart')">
          <template #leading>
            <AppIcon name="rotate-ccw" size="md" />
          </template>
          {{ $t('general.play-again') }}
        </BaseButton>
      </template>
    </div>
  </Transition>
</template>

<script setup>
import { PHASE } from '@/constants/game'
import AppIcon from '@/components/ui/AppIcon.vue'
import BaseButton from '@/components/ui/BaseButton.vue'

defineProps({
  phase: { type: String, required: true },
})
defineEmits(['start', 'back', 'next', 'answer', 'restart'])
</script>
