<script setup lang="ts">
import type { Fruit } from '~/constants/fruits'

const { round } = defineProps<{
  round: number
  totalRounds: number
  fruits: readonly Fruit[]
}>()

// The question gets shorter as the game goes on — it keeps the pace up.
const QUESTION_KEYS: Record<number, string> = {
  1: 'fruit.confirmation',
  2: 'fruit.available',
}

const questionKey = computed(() => QUESTION_KEYS[round] ?? 'fruit.here')
</script>

<template>
  <section data-testid="question-screen" class="flex flex-1 flex-col gap-4">
    <RoundProgress :current="round" :total="totalRounds" />

    <SpeechBubble mood="thinking">
      <h2
        data-testid="question-title"
        class="text-2xl font-bold text-balance sm:text-3xl">
        {{ $t(questionKey) }}
      </h2>
    </SpeechBubble>

    <FruitGrid :fruits="fruits" />
  </section>
</template>
