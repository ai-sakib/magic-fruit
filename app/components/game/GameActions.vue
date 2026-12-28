<script setup lang="ts">
import { PHASE, type Phase } from '~/constants/game'

const props = defineProps<{ phase: Phase; round: number }>()

const emit = defineEmits<{
  start: []
  back: []
  next: []
  answer: [isPresent: boolean]
  restart: []
}>()

// Small fingers often double-tap, so Yes and No ignore taps for a moment after
// each new question appears. They stay looking enabled, to avoid flickering.
const ANSWER_DELAY_MS = 500
let answersFrom = 0

watch(
  () => [props.phase, props.round],
  () => (answersFrom = Date.now() + ANSWER_DELAY_MS),
)

function answer(isPresent: boolean) {
  if (Date.now() >= answersFrom) emit('answer', isPresent)
}
</script>

<template>
  <Transition name="actions" mode="out-in">
    <!-- Every button is `lg`, so the bar is one height from intro to reveal. -->
    <div :key="phase" class="flex w-full items-center gap-3">
      <BaseButton
        v-if="phase === PHASE.Intro"
        data-testid="start-button"
        size="lg"
        block
        @click="emit('start')">
        <template #leading><AppIcon name="play" /></template>
        {{ $t('general.play') }}
      </BaseButton>

      <template v-else-if="phase === PHASE.Board">
        <BaseButton
          data-testid="back-button"
          variant="neutral"
          size="lg"
          class="flex-1"
          @click="emit('back')">
          <template #leading><AppIcon name="arrow-left" /></template>
          {{ $t('general.previous') }}
        </BaseButton>
        <BaseButton
          data-testid="next-button"
          size="lg"
          class="flex-1 grow-[1.6]"
          @click="emit('next')">
          {{ $t('general.next') }}
          <template #trailing><AppIcon name="arrow-right" /></template>
        </BaseButton>
      </template>

      <template v-else-if="phase === PHASE.Question">
        <BaseButton
          data-testid="no-button"
          variant="negative"
          size="lg"
          class="flex-1"
          @click="answer(false)">
          <template #leading><AppIcon name="x" /></template>
          {{ $t('general.no') }}
        </BaseButton>
        <BaseButton
          data-testid="yes-button"
          variant="positive"
          size="lg"
          class="flex-1"
          @click="answer(true)">
          <template #leading><AppIcon name="check" /></template>
          {{ $t('general.yes') }}
        </BaseButton>
      </template>

      <BaseButton
        v-else
        data-testid="play-again-button"
        size="lg"
        block
        @click="emit('restart')">
        <template #leading><AppIcon name="rotate-ccw" /></template>
        {{ $t('general.play-again') }}
      </BaseButton>
    </div>
  </Transition>
</template>
