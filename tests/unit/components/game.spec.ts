import { flushPromises } from '@vue/test-utils'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { defineComponent, h } from 'vue'
import { AppHeader, GameScreen, ResultScreen } from '#components'
import { FRUITS, ROUND_FRUITS } from '~/constants/fruits'
import { TOTAL_QUESTIONS } from '~/constants/game'

const Shell = defineComponent(
  () => () => h('div', [h(AppHeader), h(GameScreen)]),
)

// Transitions are stubbed so screens swap immediately.
const mountShell = () =>
  mountSuspended(Shell, { global: { stubs: { transition: true } } })

type Wrapper = Awaited<ReturnType<typeof mountShell>>

const find = (wrapper: Wrapper, id: string) =>
  wrapper.find(`[data-testid="${id}"]`)

/** Moves the clock on, as a player pausing between taps would. */
const pause = (ms = 600) => vi.setSystemTime(Date.now() + ms)

async function click(wrapper: Wrapper, ...ids: string[]) {
  for (const id of ids) {
    pause()
    await find(wrapper, id).trigger('click')
    await flushPromises()
  }
}

async function pressEscape() {
  window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
  await flushPromises()
}

describe('playing the game', () => {
  // Only the clock is faked; timers and promises run as normal.
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] })
  })
  afterEach(() => {
    vi.useRealTimers()
  })

  it('counts a quick double-tap only once', async () => {
    const wrapper = await mountShell()
    const game = useGameStore()
    const tapAgain = async (id: string) => {
      pause(100)
      await find(wrapper, id).trigger('click')
      await flushPromises()
    }

    // A second tap on Next lands where Yes and No appear.
    await click(wrapper, 'start-button', 'next-button')
    await tapAgain('yes-button')
    expect(game.questionNumber).toBe(1)

    await click(wrapper, 'yes-button')
    await tapAgain('yes-button')
    await tapAgain('no-button')
    expect(game.questionNumber).toBe(2)
    expect(game.score).toBe(1)
  })

  it('walks from the intro to the right fruit and plays again', async () => {
    const wrapper = await mountShell()
    expect(find(wrapper, 'intro-screen').exists()).toBe(true)

    await click(wrapper, 'start-button')
    expect(wrapper.findAll('[data-testid="fruit"]')).toHaveLength(17)

    await click(wrapper, 'next-button')
    for (let round = 1; round <= TOTAL_QUESTIONS; round++) {
      expect(wrapper.findAll('[data-lit="true"]')).toHaveLength(round)
      const yes = ROUND_FRUITS.get(round)!.includes(FRUITS.mango)
      await click(wrapper, yes ? 'yes-button' : 'no-button')
    }

    expect(find(wrapper, 'answer-text').text()).toBe('Mango')
    expect(find(wrapper, 'confetti').exists()).toBe(true)

    await click(wrapper, 'play-again-button')
    expect(find(wrapper, 'board-screen').exists()).toBe(true)
  })

  it('goes back to the intro from the board', async () => {
    const wrapper = await mountShell()
    await click(wrapper, 'start-button', 'back-button')
    expect(find(wrapper, 'intro-screen').exists()).toBe(true)
  })

  it('confirms before quitting from the logo', async () => {
    const wrapper = await mountShell()
    expect(find(wrapper, 'app-logo').element.tagName).toBe('DIV')

    await click(
      wrapper,
      'start-button',
      'next-button',
      'app-logo',
      'confirm-cancel',
    )
    expect(find(wrapper, 'question-screen').exists()).toBe(true)

    await click(wrapper, 'app-logo', 'confirm-accept')
    expect(find(wrapper, 'intro-screen').exists()).toBe(true)
  })

  it('opens the quit dialog on Escape mid-game', async () => {
    const wrapper = await mountShell()
    await pressEscape()
    expect(find(wrapper, 'confirm-dialog').exists()).toBe(false)

    await click(wrapper, 'start-button')
    await pressEscape()
    expect(find(wrapper, 'confirm-dialog').exists()).toBe(true)

    // The native dialog turns Escape into a `cancel` event.
    await find(wrapper, 'confirm-dialog').trigger('cancel')
    expect(find(wrapper, 'confirm-dialog').exists()).toBe(false)
    expect(find(wrapper, 'board-screen').exists()).toBe(true)
  })

  it('calls out cheating when there is no matching fruit', async () => {
    const wrapper = await mountSuspended(ResultScreen, {
      props: { fruit: null },
    })

    expect(wrapper.find('[data-testid="answer-text"]').text()).toContain(
      'cheating',
    )
    expect(wrapper.find('[data-testid="fruit-image"]').exists()).toBe(false)
  })
})
