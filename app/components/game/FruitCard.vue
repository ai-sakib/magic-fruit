<script setup lang="ts">
import type { Fruit } from '~/constants/fruits'

const TILES = [
  'bg-tile-1',
  'bg-tile-2',
  'bg-tile-3',
  'bg-tile-4',
  'bg-tile-5',
  'bg-tile-6',
]

const { fruit } = defineProps<{ fruit: Fruit }>()

// Keyed on the fruit, so each keeps its colour from round to round.
const tile = computed(() => TILES[fruit.id % TILES.length])
</script>

<template>
  <li
    data-testid="fruit"
    class="group flex flex-col items-center gap-1.5 card-surface p-1.5 sm:p-2">
    <span
      class="grid aspect-square w-full place-items-center rounded-2xl p-2"
      :class="tile">
      <FruitImage
        :id="fruit.id"
        :alt="$t(fruit.name)"
        :size="128"
        class="drop-shadow-md group-hover:animate-wiggle" />
    </span>
    <!-- The image's alt already says the name. -->
    <span
      aria-hidden="true"
      data-testid="fruit-name"
      class="text-center text-sm leading-tight font-semibold wrap-anywhere sm:text-base">
      {{ $t(fruit.name) }}
    </span>
  </li>
</template>
