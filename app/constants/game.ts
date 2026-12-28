import { ROUND_FRUITS } from '~/constants/fruits'

export const PHASE = {
  Intro: 'intro',
  Board: 'board',
  Question: 'question',
  Result: 'result',
} as const

export type Phase = (typeof PHASE)[keyof typeof PHASE]

/** The player hasn't started yet. */
export const INTRO_ROUND = -1
/** The full catalogue, where the fruit is chosen. */
export const BOARD_ROUND = 0
/** Rounds 1..N are the questions; the map also holds round 0 (the board). */
export const TOTAL_QUESTIONS = ROUND_FRUITS.size - 1
/** One past the last question — the reveal. */
export const RESULT_ROUND = TOTAL_QUESTIONS + 1
