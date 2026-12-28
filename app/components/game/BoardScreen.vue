<script setup lang="ts">
import type { Fruit } from '~/constants/fruits'

defineProps<{ fruits: readonly Fruit[] }>()
</script>

<template>
  <section data-testid="board-screen" class="flex flex-1 flex-col gap-4">
    <SpeechBubble>
      <span class="text-sm font-bold text-brand uppercase">{{
        $t('board.step')
      }}</span>
      <h2
        data-testid="board-title"
        class="text-xl font-bold text-balance sm:text-2xl">
        {{ $t('fruit.pick-fruit') }}
      </h2>
      <p class="text-sm text-muted">{{ $t('board.hint') }}</p>
    </SpeechBubble>

    <FruitGrid :fruits="fruits" />
  </section>
</template>
