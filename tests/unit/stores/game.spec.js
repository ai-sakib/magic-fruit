import { beforeEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useGameStore } from '@/stores/game'
import { PHASE, TOTAL_QUESTIONS } from '@/constants/game'
import { ALL_FRUITS, ANSWERS, ROUND_FRUITS } from '@/constants/fruits'

/** Plays a full game as someone who honestly picked `fruit`. */
function playHonestly(game, fruit) {
  game.start()
  game.next()

  for (let round = 1; round <= TOTAL_QUESTIONS; round++) {
    game.answer(ROUND_FRUITS.get(round).includes(fruit))
  }

  return game
}

/** Start a game and stop before the given question round. */
function playTo(game, phase) {
  game.start()

  if (phase !== PHASE.Board) {
    game.next()
  }

  return game
}

describe('@/stores/game', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  describe('phases', () => {
    it('starts on the intro screen with no score', () => {
      const game = useGameStore()

      expect(game.phase).toBe(PHASE.Intro)
      expect(game.score).toBe(0)
      expect(game.fruits).toEqual([])
      expect(game.isPlaying).toBe(false)
    })

    it('shows the full board after starting', () => {
      const game = useGameStore()

      game.start()

      expect(game.phase).toBe(PHASE.Board)
      expect(game.fruits).toEqual(ALL_FRUITS)
      expect(game.isPlaying).toBe(true)
    })

    it('moves from the board into the questions', () => {
      const game = playTo(useGameStore(), PHASE.Question)

      expect(game.phase).toBe(PHASE.Question)
      expect(game.questionNumber).toBe(1)
      expect(game.fruits).toEqual(ROUND_FRUITS.get(1))
    })

    it('goes back to the intro from the board', () => {
      const game = useGameStore()

      game.start()
      game.previous()

      expect(game.phase).toBe(PHASE.Intro)
    })

    it(`reaches the result after ${TOTAL_QUESTIONS} questions`, () => {
      const game = playTo(useGameStore(), PHASE.Question)

      for (let round = 1; round <= TOTAL_QUESTIONS; round++) {
        expect(game.phase).toBe(PHASE.Question)
        game.answer(false)
      }

      expect(game.phase).toBe(PHASE.Result)
    })

    it('ignores answers outside a question round', () => {
      const game = useGameStore()

      game.start()
      game.answer(true)

      expect(game.phase).toBe(PHASE.Board)
      expect(game.score).toBe(0)
    })
  })

  describe('scoring', () => {
    it('adds the round number for every "yes"', () => {
      const game = playTo(useGameStore(), PHASE.Question)

      game.answer(true) // round 1
      game.answer(false) // round 2
      game.answer(true) // round 3

      expect(game.score).toBe(4)
    })

    it.each(ALL_FRUITS.map(fruit => [fruit.name, fruit]))(
      'guesses "%s" correctly',
      (_name, fruit) => {
        const game = playHonestly(useGameStore(), fruit)

        expect(game.phase).toBe(PHASE.Result)
        expect(game.score).toBe(
          [...ANSWERS.entries()].find(([, f]) => f === fruit)[0]
        )
        expect(game.result).toEqual(fruit)
      }
    )

    it('has no result when the answers do not add up', () => {
      const game = playTo(useGameStore(), PHASE.Question)

      for (let round = 1; round <= TOTAL_QUESTIONS; round++) {
        game.answer(false)
      }

      expect(game.result).toBeNull()
    })
  })

  describe('progress', () => {
    it('is 0% before the first question', () => {
      expect(useGameStore().progress).toBe(0)
    })

    it('reaches 100% on the last question', () => {
      const game = playTo(useGameStore(), PHASE.Question)

      for (let round = 1; round < TOTAL_QUESTIONS; round++) {
        game.answer(false)
      }

      expect(game.questionNumber).toBe(TOTAL_QUESTIONS)
      expect(game.progress).toBe(100)
    })
  })

  describe('reset', () => {
    it('returns to the intro and clears the score', () => {
      const game = playHonestly(useGameStore(), ALL_FRUITS[0])

      game.reset()

      expect(game.phase).toBe(PHASE.Intro)
      expect(game.score).toBe(0)
    })
  })

  describe('quitting', () => {
    it('does nothing on the intro — already home', () => {
      const game = useGameStore()

      game.requestExit()

      expect(game.isConfirmingExit).toBe(false)
      expect(game.phase).toBe(PHASE.Intro)
    })

    it.each([[PHASE.Board], [PHASE.Question]])(
      'asks first when there is progress to lose (%s)',
      phase => {
        const game = playTo(useGameStore(), phase)

        game.requestExit()

        expect(game.isConfirmingExit).toBe(true)
        expect(game.phase).toBe(phase)
      }
    )

    it('leaves the result screen immediately', () => {
      const game = playHonestly(useGameStore(), ALL_FRUITS[0])

      game.requestExit()

      expect(game.isConfirmingExit).toBe(false)
      expect(game.phase).toBe(PHASE.Intro)
    })

    it('goes home and clears the score on confirm', () => {
      const game = playTo(useGameStore(), PHASE.Question)

      game.answer(true)
      game.requestExit()
      game.confirmExit()

      expect(game.phase).toBe(PHASE.Intro)
      expect(game.score).toBe(0)
      expect(game.isConfirmingExit).toBe(false)
    })

    it('stays put on cancel', () => {
      const game = playTo(useGameStore(), PHASE.Question)

      game.answer(true)
      game.requestExit()
      game.cancelExit()

      expect(game.phase).toBe(PHASE.Question)
      expect(game.score).toBe(1)
      expect(game.isConfirmingExit).toBe(false)
    })

    it('closes a pending dialog when the game resets', () => {
      const game = playTo(useGameStore(), PHASE.Question)

      game.requestExit()
      game.reset()

      expect(game.isConfirmingExit).toBe(false)
    })
  })
})
