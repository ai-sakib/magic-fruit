import { describe, expect, it } from 'vitest'
import { ALL_FRUITS, ROUND_FRUITS, type Fruit } from '~/constants/fruits'
import { PHASE, TOTAL_QUESTIONS } from '~/constants/game'

function toQuestions() {
  const game = useGameStore()
  game.start()
  game.next()
  return game
}

function playHonestly(fruit: Fruit) {
  const game = toQuestions()
  for (let round = 1; round <= TOTAL_QUESTIONS; round++) {
    game.answer(ROUND_FRUITS.get(round)!.includes(fruit))
  }
  return game
}

describe('stores/game', () => {
  it('starts on the intro, then shows the full board', () => {
    const game = useGameStore()
    expect(game.phase).toBe(PHASE.Intro)
    expect(game.fruits).toEqual([])

    game.start()
    expect(game.phase).toBe(PHASE.Board)
    expect(game.fruits).toEqual(ALL_FRUITS)
  })

  it('goes back to the intro from the board only', () => {
    const game = useGameStore()
    game.start()
    game.previous()
    expect(game.phase).toBe(PHASE.Intro)

    toQuestions().previous()
    expect(game.phase).toBe(PHASE.Question)
  })

  it('ignores answers outside a question round', () => {
    const game = useGameStore()
    game.start()
    game.answer(true)
    expect(game.phase).toBe(PHASE.Board)
    expect(game.score).toBe(0)
  })

  it.each(ALL_FRUITS)('guesses $name correctly', fruit => {
    const game = playHonestly(fruit)
    expect(game.phase).toBe(PHASE.Result)
    expect(game.result).toEqual(fruit)
  })

  it('has no result when the answers do not add up', () => {
    const game = toQuestions()
    for (let round = 1; round <= TOTAL_QUESTIONS; round++) game.answer(false)
    expect(game.result).toBeNull()
  })

  it('asks before throwing progress away, and can be cancelled', () => {
    const game = toQuestions()
    game.answer(true)

    game.requestExit()
    expect(game.isConfirmingExit).toBe(true)

    game.cancelExit()
    expect(game.phase).toBe(PHASE.Question)
    expect(game.score).toBe(1)

    game.requestExit()
    game.confirmExit()
    expect(game.phase).toBe(PHASE.Intro)
    expect(game.score).toBe(0)
  })

  it('leaves the result screen immediately', () => {
    const game = playHonestly(ALL_FRUITS[0]!)
    game.requestExit()
    expect(game.isConfirmingExit).toBe(false)
    expect(game.phase).toBe(PHASE.Intro)
  })
})
