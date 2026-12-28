import { ANSWERS, ROUND_FRUITS } from '~/constants/fruits'
import {
  BOARD_ROUND,
  INTRO_ROUND,
  PHASE,
  RESULT_ROUND,
  TOTAL_QUESTIONS,
  type Phase,
} from '~/constants/game'

/**
 * The whole game as a small state machine: a round counter plus a score.
 * Components read derived state and call intents — they never touch the counter.
 *
 * A store because the header (in the layout) drives it too, not only the page.
 */
export const useGameStore = defineStore('game', () => {
  const { play } = useSound()

  const round = ref(INTRO_ROUND)
  const score = ref(0)
  const isConfirmingExit = ref(false)

  const phase = computed<Phase>(() => {
    if (round.value <= INTRO_ROUND) return PHASE.Intro
    if (round.value === BOARD_ROUND) return PHASE.Board
    return round.value >= RESULT_ROUND ? PHASE.Result : PHASE.Question
  })

  /** Fruits on screen for the current round — i18n keys, not display names. */
  const fruits = computed(() => ROUND_FRUITS.get(round.value) ?? [])

  const questionNumber = computed(() =>
    phase.value === PHASE.Question ? round.value : 0,
  )

  /** The fruit the score maps to, or `null` when the answers were inconsistent. */
  const result = computed(() => ANSWERS.get(score.value) ?? null)

  /** Any phase the player can leave from — i.e. everything but the intro. */
  const isPlaying = computed(() => phase.value !== PHASE.Intro)

  function start() {
    round.value = BOARD_ROUND
    score.value = 0
    play('start')
  }

  function advance() {
    round.value++
    play(phase.value === PHASE.Result ? 'success' : 'start')
  }

  /** Answer the current question — "yes" folds the round into the score. */
  function answer(isPresent: boolean) {
    if (phase.value !== PHASE.Question) return
    if (isPresent) score.value += round.value
    advance()
  }

  /** Leave the board and start asking questions. */
  function next() {
    if (phase.value === PHASE.Board) advance()
  }

  /** Step back from the board to the intro screen. */
  function previous() {
    if (phase.value === PHASE.Board) round.value = INTRO_ROUND
  }

  function reset() {
    round.value = INTRO_ROUND
    score.value = 0
    isConfirmingExit.value = false
  }

  /** Ask to go home, confirming first only when there's something to lose. */
  function requestExit() {
    if (!isPlaying.value) return

    if (phase.value === PHASE.Result) {
      reset()
      return
    }

    isConfirmingExit.value = true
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
    result,
    isPlaying,
    isConfirmingExit,
    start,
    answer,
    next,
    previous,
    reset,
    requestExit,
    confirmExit: reset,
    cancelExit,
  }
})
