<template>
  <section
    data-testid="result-screen"
    class="flex flex-1 flex-col items-center justify-center gap-6 py-6 text-center">
    <span
      v-if="fruit"
      class="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1 text-xs font-bold uppercase tracking-wide text-brand-strong">
      <AppIcon name="party-popper" size="xs" />
      {{ $t('general.ta-da') }}
    </span>

    <p
      v-if="fruit"
      data-testid="answer-label"
      class="text-sm font-medium text-muted sm:text-base"
      v-text="$t('general.your-answer')" />

    <!--
      No panel behind the reveal: the artwork is transparent and the glow is
      blurred out to a soft halo, so the fruit reads as sitting on the page
      rather than inside a card.
    -->
    <div v-if="fruit" class="relative animate-pop">
      <span
        aria-hidden="true"
        class="absolute inset-0 animate-pulse-ring rounded-full bg-glow-brand blur-2xl" />
      <div class="relative h-52 w-52 sm:h-64 sm:w-64">
        <FruitImage
          :id="fruit.id"
          :alt="fruitName"
          :size="256"
          eager
          high-quality />
      </div>
    </div>

    <h2
      data-testid="answer-text"
      class="text-gradient text-balance text-4xl font-extrabold tracking-tight sm:text-6xl"
      v-text="fruitName" />

    <p
      v-if="fruit"
      data-testid="wrong-answer"
      class="text-sm text-muted"
      v-text="disclaimer" />
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import AppIcon from '@/components/ui/AppIcon.vue'
import FruitImage from '@/components/game/FruitImage.vue'

const props = defineProps({
  /** `null` when the answers didn't add up to a fruit — i.e. someone cheated. */
  fruit: { type: Object, default: null },
})

const { t } = useI18n()

const fruitName = computed(() =>
  props.fruit ? t(props.fruit.name) : t('general.wrong-answer')
)
const disclaimer = computed(
  () => `(${t('general.or')} ${t('general.wrong-answer')})`
)
</script>
