<script setup lang="ts">
/** "Mango the wizard" — the game's own character. Purely decorative. */
const { mood = 'happy' } = defineProps<{
  mood?: 'happy' | 'thinking' | 'surprised' | 'cheeky'
}>()

const MOUTHS = {
  happy: 'M78 140q22 28 44 0z',
  thinking: 'M84 147q16-7 32 2',
  surprised: 'M100 137a10 12 0 1 0 .1 0z',
  cheeky: 'M78 141q22 20 44 0',
} as const
</script>

<template>
  <svg :data-mood="mood" viewBox="0 0 200 200" aria-hidden="true">
    <!-- body -->
    <path
      d="M104 62c44 0 66 34 62 70-4 38-36 60-72 60-38 0-62-26-60-62 2-40 28-68 70-68Z"
      fill="#ffb627" />
    <path
      d="M160 108c14 36-8 76-52 82 36 4 56-20 58-52 1-12-1-22-6-30Z"
      fill="#ff8a3d" />
    <!-- wizard hat -->
    <path d="M58 70 98 4q6-6 10 2l34 64Z" fill="#7c3aed" />
    <rect x="42" y="62" width="116" height="18" rx="9" fill="#5b21b6" />
    <path d="m98 30 4 9 10 1-8 7 3 10-9-5-9 5 3-10-8-7 10-1Z" fill="#ffe066" />
    <!-- eyes -->
    <g fill="#2e1a5e">
      <ellipse cx="78" cy="113" rx="10" ry="13" />
      <ellipse cx="122" cy="113" rx="10" ry="13" />
    </g>
    <g fill="#fff">
      <circle cx="82" cy="108" r="4" />
      <circle cx="126" cy="108" r="4" />
    </g>
    <!-- cheeks -->
    <g fill="#ff5d8f" opacity=".55">
      <circle cx="60" cy="136" r="9" />
      <circle cx="140" cy="136" r="9" />
    </g>
    <path
      :d="MOUTHS[mood]"
      :fill="mood === 'happy' || mood === 'surprised' ? '#7a1f45' : 'none'"
      stroke="#2e1a5e"
      stroke-width="4"
      stroke-linejoin="round"
      stroke-linecap="round" />
    <path
      v-if="mood === 'cheeky'"
      d="M95 150q0 18 12 16t8-18z"
      fill="#ff5d8f" />
    <!-- wand -->
    <path
      d="m160 150 28-38"
      stroke="#2e1a5e"
      stroke-width="7"
      stroke-linecap="round" />
    <path
      d="m188 92 5 12 13 1-10 9 3 13-11-7-11 7 3-13-10-9 13-1Z"
      fill="#ffe066"
      stroke="#e59a00"
      stroke-width="3"
      stroke-linejoin="round" />
  </svg>
</template>
