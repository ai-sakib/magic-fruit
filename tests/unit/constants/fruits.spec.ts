import { describe, expect, it } from 'vitest'
import { ALL_FRUITS, ANSWERS, ROUND_FRUITS } from '~/constants/fruits'
import { TOTAL_QUESTIONS } from '~/constants/game'

describe('constants/fruits', () => {
  it('gives every fruit a unique id', () => {
    expect(new Set(ALL_FRUITS.map(({ id }) => id)).size).toBe(ALL_FRUITS.length)
  })

  it('shows the whole catalogue on the board round', () => {
    expect(ROUND_FRUITS.get(0)).toEqual(ALL_FRUITS)
    expect(ROUND_FRUITS.size).toBe(TOTAL_QUESTIONS + 1)
  })

  it('can identify every fruit — the sum of its rounds is its answer', () => {
    for (const fruit of ALL_FRUITS) {
      const score = [...ROUND_FRUITS.entries()]
        .filter(([, fruits]) => fruits.includes(fruit))
        .reduce((total, [round]) => total + round, 0)

      expect(ANSWERS.get(score)).toBe(fruit)
    }
  })

  it('maps every answer back to exactly one fruit', () => {
    expect(ANSWERS.size).toBe(ALL_FRUITS.length)
    expect(new Set(ANSWERS.values()).size).toBe(ALL_FRUITS.length)
  })
})
