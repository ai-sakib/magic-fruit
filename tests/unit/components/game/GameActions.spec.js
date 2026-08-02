import { describe, expect, it } from 'vitest'
import { mountWith, messages } from '~~/tests/utils/mount'
import GameActions from '@/components/game/GameActions.vue'
import { PHASE } from '@/constants/game'

const factory = phase => mountWith(GameActions, { props: { phase } })

describe('@/components/game/GameActions.vue', () => {
  it.each([
    [PHASE.Intro, ['start-button']],
    [PHASE.Board, ['back-button', 'next-button']],
    [PHASE.Question, ['no-button', 'yes-button']],
    [PHASE.Result, ['play-again-button']],
  ])('renders the "%s" actions', (phase, expected) => {
    const wrapper = factory(phase)

    expect(
      wrapper.findAll('button').map(button => button.attributes('data-testid'))
    ).toEqual(expected)
  })

  it.each([
    [PHASE.Intro, 'start-button', 'start', undefined],
    [PHASE.Board, 'back-button', 'back', undefined],
    [PHASE.Board, 'next-button', 'next', undefined],
    [PHASE.Question, 'no-button', 'answer', false],
    [PHASE.Question, 'yes-button', 'answer', true],
    [PHASE.Result, 'play-again-button', 'restart', undefined],
  ])('%s: "%s" emits "%s"', async (phase, testId, event, payload) => {
    const wrapper = factory(phase)

    await wrapper.find(`[data-testid="${testId}"]`).trigger('click')

    const emitted = wrapper.emitted(event)

    expect(emitted).toBeTruthy()

    if (payload !== undefined) {
      expect(emitted).toEqual([[payload]])
    }
  })

  it.each([
    [PHASE.Intro, 'start-button', 'general.play'],
    [PHASE.Board, 'back-button', 'general.previous'],
    [PHASE.Board, 'next-button', 'general.next'],
    [PHASE.Question, 'no-button', 'general.no'],
    [PHASE.Question, 'yes-button', 'general.yes'],
    [PHASE.Result, 'play-again-button', 'general.play-again'],
  ])('%s: "%s" is labelled from i18n', (phase, testId, key) => {
    expect(factory(phase).find(`[data-testid="${testId}"]`).text()).toBe(
      messages.en[key]
    )
  })

  it('pairs the yes/no answers with icons, not colour alone', () => {
    const wrapper = factory(PHASE.Question)

    expect(
      wrapper.find('[data-testid="yes-button"] [data-icon="check"]').exists()
    ).toBe(true)
    expect(
      wrapper.find('[data-testid="no-button"] [data-icon="x"]').exists()
    ).toBe(true)
  })

  it.each([[PHASE.Intro], [PHASE.Board], [PHASE.Question], [PHASE.Result]])(
    'uses one button height on "%s" so the bar never resizes',
    phase => {
      const heights = factory(phase)
        .findAll('button')
        .map(button => button.classes().find(name => name.startsWith('min-h-')))

      expect(heights.every(height => height === 'min-h-[3.5rem]')).toBe(true)
    }
  )
})
