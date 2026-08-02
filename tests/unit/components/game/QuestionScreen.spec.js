import { describe, expect, it } from 'vitest'
import { mountWith, messages } from '~~/tests/utils/mount'
import QuestionScreen from '@/components/game/QuestionScreen.vue'
import { ROUND_FRUITS } from '@/constants/fruits'

function factory(props = {}) {
  return mountWith(QuestionScreen, {
    props: {
      round: 1,
      totalRounds: 7,
      progress: 14,
      fruits: ROUND_FRUITS.get(1),
      ...props,
    },
  })
}

describe('@/components/game/QuestionScreen.vue', () => {
  it.each([
    [1, 'fruit.confirmation'],
    [2, 'fruit.available'],
    [3, 'fruit.here'],
    [7, 'fruit.here'],
  ])('asks the right question on round %s', (round, key) => {
    expect(factory({ round }).find('[data-testid="question-title"]').text()).toBe(
      messages.en[key]
    )
  })

  it('shows this round’s fruits', () => {
    expect(factory().findAll('[data-testid="fruit"]')).toHaveLength(
      ROUND_FRUITS.get(1).length
    )
  })

  it('shows the round progress', () => {
    const wrapper = factory({ round: 3, progress: 43 })

    expect(wrapper.find('[data-testid="round-progress"]').exists()).toBe(true)
    expect(wrapper.find('[data-testid="round-progress-label"]').text()).toBe(
      'Question 3 of 7'
    )
  })

  // Yes/No live in the shared GameActions bar; see that component's spec.
  it('owns no action bar of its own', () => {
    expect(factory().find('[data-testid="action-bar"]').exists()).toBe(false)
  })
})
