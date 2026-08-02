<template>
  <section data-testid="board-screen" class="flex flex-1 flex-col gap-5">
    <div class="flex flex-col gap-1.5">
      <span
        class="inline-flex w-fit items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1 text-xs font-bold uppercase tracking-wide text-brand-strong">
        <AppIcon name="brain" size="xs" />
        {{ $t('board.step') }}
      </span>

      <h2
        data-testid="board-title"
        class="text-balance text-2xl font-extrabold tracking-tight sm:text-3xl"
        v-text="$t('fruit.pick-fruit')" />

      <p class="text-balance text-sm text-muted" v-text="$t('board.hint')" />
    </div>

    <FruitGrid :fruits="fruits" />
  </section>
</template>

<script setup>
import AppIcon from '@/components/ui/AppIcon.vue'
import FruitGrid from '@/components/game/FruitGrid.vue'

defineProps({
  fruits: { type: Array, default: () => [] },
})
</script>
