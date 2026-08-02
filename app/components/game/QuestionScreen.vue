<template>
  <section data-testid="question-screen" class="flex flex-1 flex-col gap-5">
    <RoundProgress
      :current="round"
      :total="totalRounds"
      :percentage="progress" />

    <h2
      data-testid="question-title"
      class="text-balance text-2xl font-extrabold tracking-tight sm:text-3xl"
      v-text="$t(questionKey)" />

    <FruitGrid :fruits="fruits" />
  </section>
</template>

<script setup>
import { computed } from 'vue'
import FruitGrid from '@/components/game/FruitGrid.vue'
import RoundProgress from '@/components/game/RoundProgress.vue'

const props = defineProps({
  round: { type: Number, required: true },
  totalRounds: { type: Number, required: true },
  progress: { type: Number, default: 0 },
  fruits: { type: Array, default: () => [] },
})

// The question gets shorter as the game goes on — it keeps the pace up.
const QUESTION_KEYS = {
  1: 'fruit.confirmation',
  2: 'fruit.available',
}

const questionKey = computed(() => QUESTION_KEYS[props.round] ?? 'fruit.here')
</script>
