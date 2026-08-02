<template>
  <div class="flex flex-1 flex-col">
    <GameTopBar v-if="isPlaying" @exit="requestExit" />

    <Transition name="page" mode="out-in">
      <IntroScreen
        v-if="game.phase === PHASE.Intro"
        key="intro"
        @start="game.start" />

      <BoardScreen
        v-else-if="game.phase === PHASE.Board"
        key="board"
        :fruits="game.fruits"
        @back="game.previous"
        @next="game.next" />

      <QuestionScreen
        v-else-if="game.phase === PHASE.Question"
        :key="`question-${game.round}`"
        :round="game.questionNumber"
        :total-rounds="game.totalQuestions"
        :progress="game.progress"
        :fruits="game.fruits"
        @answer="game.answer" />

      <ResultScreen
        v-else
        key="result"
        :fruit="game.result"
        @restart="game.start" />
    </Transition>

    <ConfirmDialog
      v-if="isConfirmingExit"
      :title="$t('quit.title')"
      :message="$t('quit.message')"
      :confirm-label="$t('quit.confirm')"
      :cancel-label="$t('quit.cancel')"
      @confirm="exitToHome"
      @cancel="isConfirmingExit = false" />
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import { PHASE, useGame } from '@/composables/useGame'
import GameTopBar from '@/components/game/GameTopBar.vue'
import IntroScreen from '@/components/game/IntroScreen.vue'
import BoardScreen from '@/components/game/BoardScreen.vue'
import QuestionScreen from '@/components/game/QuestionScreen.vue'
import ResultScreen from '@/components/game/ResultScreen.vue'
import ConfirmDialog from '@/components/ui/ConfirmDialog.vue'

// `reactive` unwraps the refs so the template reads `game.phase`, not `.value`.
const game = reactive(useGame())

const isConfirmingExit = ref(false)

/** Any phase the player can leave from — i.e. everything but the home screen. */
const isPlaying = computed(() => game.phase !== PHASE.Intro)

/** True once answers have been given that quitting would throw away. */
const hasProgressAtRisk = computed(
  () => game.phase === PHASE.Board || game.phase === PHASE.Question
)

function requestExit() {
  if (!isPlaying.value) {
    return
  }

  // Nothing left to lose on the result screen, so don't nag.
  if (!hasProgressAtRisk.value) {
    exitToHome()
    return
  }

  isConfirmingExit.value = true
}

function exitToHome() {
  isConfirmingExit.value = false
  game.reset()
}

function onKeydown(event) {
  // While the dialog is open it owns Escape (it cancels itself).
  if (event.key === 'Escape' && !isConfirmingExit.value) {
    requestExit()
  }
}

onMounted(() => document.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => document.removeEventListener('keydown', onKeydown))
</script>
