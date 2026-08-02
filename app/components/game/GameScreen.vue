<template>
  <div class="flex flex-1 flex-col pb-28">
    <!-- The pb above clears the fixed action bar, which overlays every screen. -->
    <Transition name="page" mode="out-in">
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
        :progress="game.progress"
        :fruits="game.fruits" />

      <ResultScreen v-else key="result" :fruit="game.result" />
    </Transition>

    <!--
      One bar for the whole game, mounted outside the transition above so it
      never re-lays-out as screens come and go.
    -->
    <ActionBar>
      <GameActions
        :phase="game.phase"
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

<script setup>
import { onBeforeUnmount, onMounted } from 'vue'
import { PHASE } from '@/constants/game'
import { useGameStore } from '@/stores/game'
import GameActions from '@/components/game/GameActions.vue'
import IntroScreen from '@/components/game/IntroScreen.vue'
import BoardScreen from '@/components/game/BoardScreen.vue'
import QuestionScreen from '@/components/game/QuestionScreen.vue'
import ResultScreen from '@/components/game/ResultScreen.vue'
import ActionBar from '@/components/ui/ActionBar.vue'
import ConfirmDialog from '@/components/ui/ConfirmDialog.vue'

const game = useGameStore()

function onKeydown(event) {
  // While the dialog is open it owns Escape (it cancels itself).
  if (event.key === 'Escape' && !game.isConfirmingExit) {
    game.requestExit()
  }
}

onMounted(() => document.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => document.removeEventListener('keydown', onKeydown))
</script>
