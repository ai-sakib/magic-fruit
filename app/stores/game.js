import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import {
  BOARD_ROUND,
  INTRO_ROUND,
  PHASE,
  RESULT_ROUND,
  TOTAL_QUESTIONS,
} from '@/constants/game'
import { ANSWERS, ROUND_FRUITS } from '@/constants/fruits'
import { useSound } from '@/composables/useSound'

/**
 * The whole game as a small state machine: a round counter plus a score.
 * Components read derived state and call intents — they never touch the counter.
 *
 * This is a store rather than a plain composable because the header needs to
 * drive it too (the logo doubles as a way home), and the header lives in the
 * layout, outside the page that renders the game.
 */
export const useGameStore = defineStore('game', () => {
  const { play } = useSound()

  const round = ref(INTRO_ROUND)
  const score = ref(0)
  const isConfirmingExit = ref(false)

  const phase = computed(() => {
    if (round.value <= INTRO_ROUND) {
      return PHASE.Intro
    }

    if (round.value === BOARD_ROUND) {
      return PHASE.Board
    }

    return round.value >= RESULT_ROUND ? PHASE.Result : PHASE.Question
  })

  /** Fruits on screen for the current round — i18n keys, not display names. */
  const fruits = computed(() => ROUND_FRUITS.get(round.value) ?? [])

  const questionNumber = computed(() =>
    phase.value === PHASE.Question ? round.value : 0
  )

  const progress = computed(() =>
    Math.round((questionNumber.value / TOTAL_QUESTIONS) * 100)
  )

  /** The fruit the score maps to, or `null` when the answers were inconsistent. */
  const result = computed(() => ANSWERS.get(score.value) ?? null)

  /** Any phase the player can leave from — i.e. everything but the intro. */
  const isPlaying = computed(() => phase.value !== PHASE.Intro)

  /** True while answers exist that quitting would throw away. */
  const hasProgressAtRisk = computed(
    () => phase.value === PHASE.Board || phase.value === PHASE.Question
  )

  function start() {
    round.value = BOARD_ROUND
    score.value = 0
    play('start')
  }

  function advance() {
    round.value++

    if (phase.value === PHASE.Question) {
      play('start')
    }

    if (phase.value === PHASE.Result) {
      play('success')
    }
  }

  /** Answer the current question — "yes" folds the round into the score. */
  function answer(isPresent) {
    if (phase.value !== PHASE.Question) {
      return
    }

    if (isPresent) {
      score.value += round.value
    }

    advance()
  }

  /** Leave the board and start asking questions. */
  function next() {
    if (phase.value === PHASE.Board) {
      advance()
    }
  }

  /** Step back from the board to the intro screen. */
  function previous() {
    if (round.value > INTRO_ROUND) {
      round.value--
    }
  }

  function reset() {
    round.value = INTRO_ROUND
    score.value = 0
    isConfirmingExit.value = false
  }

  /** Ask to go home, confirming first only when there's something to lose. */
  function requestExit() {
    if (!isPlaying.value) {
      return
    }

    if (!hasProgressAtRisk.value) {
      reset()
      return
    }

    isConfirmingExit.value = true
  }

  function confirmExit() {
    reset()
  }

  function cancelExit() {
    isConfirmingExit.value = false
  }

  return {
    round,
    score,
    phase,
    fruits,
    questionNumber,
    totalQuestions: TOTAL_QUESTIONS,
    progress,
    result,
    isPlaying,
    hasProgressAtRisk,
    isConfirmingExit,
    start,
    answer,
    next,
    previous,
    reset,
    requestExit,
    confirmExit,
    cancelExit,
  }
})
