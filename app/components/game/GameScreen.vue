<script setup lang="ts">
import { PHASE } from '~/constants/game'

const game = useGameStore()

useEventListener('keydown', (event: KeyboardEvent) => {
  // While the dialog is open it owns Escape.
  if (event.key !== 'Escape' || game.isConfirmingExit) return
  // Stops the same key press from also closing the dialog this opens.
  event.preventDefault()
  game.requestExit()
})

// A new screen should start at the top, not wherever the last grid was left.
watch(
  () => game.round,
  () => window.scrollTo({ top: 0 }),
)
</script>

<template>
  <!-- The bottom padding clears the fixed action bar. -->
  <div class="flex flex-1 flex-col pb-32">
    <Transition name="screen" mode="out-in">
      <IntroScreen v-if="game.phase === PHASE.Intro" key="intro" />
      <BoardScreen
        v-else-if="game.phase === PHASE.Board"
        key="board"
        :fruits="game.fruits" />
      <QuestionScreen
        v-else-if="game.phase === PHASE.Question"
        :key="`question-${game.round}`"
        :round="game.questionNumber"
        :total-rounds="game.totalQuestions"
        :fruits="game.fruits" />
      <ResultScreen v-else key="result" :fruit="game.result" />
    </Transition>

    <!-- One bar for the whole game, outside the transition above. -->
    <ActionBar>
      <GameActions
        :phase="game.phase"
        :round="game.round"
        @start="game.start"
        @back="game.previous"
        @next="game.next"
        @answer="game.answer"
        @restart="game.start" />
    </ActionBar>

    <ConfirmDialog
      v-if="game.isConfirmingExit"
      :title="$t('quit.title')"
      :message="$t('quit.message')"
      :confirm-label="$t('quit.confirm')"
      :cancel-label="$t('quit.cancel')"
      @confirm="game.confirmExit"
      @cancel="game.cancelExit" />
  </div>
</template>
