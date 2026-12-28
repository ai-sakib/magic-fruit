<script setup lang="ts">
import type { Fruit } from '~/constants/fruits'

defineProps<{ fruits: readonly Fruit[] }>()
</script>

<template>
  <ul
    v-if="fruits.length"
    data-testid="fruit-grid"
    class="grid grid-cols-3 gap-2.5 sm:grid-cols-4 sm:gap-4 md:grid-cols-5">
    <FruitCard
      v-for="(fruit, index) in fruits"
      :key="fruit.id"
      :fruit="fruit"
      class="animate-pop"
      :style="{ animationDelay: `${index * 35}ms` }" />
  </ul>
</template>
