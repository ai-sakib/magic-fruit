import { afterEach, describe, expect, it } from 'vitest'
import { mountWith } from '~~/tests/utils/mount'
import GameScreen from '@/components/game/GameScreen.vue'
import { TOTAL_QUESTIONS } from '@/composables/useGame'
import { ROUND_FRUITS } from '@/constants/fruits'

const screen = (wrapper, name) =>
  wrapper.find(`[data-testid="${name}-screen"]`).exists()

const mountGame = () => mountWith(GameScreen, { stubs: { teleport: true } })

async function answer(wrapper, isPresent) {
  await wrapper
    .find(`[data-testid="${isPresent ? 'yes' : 'no'}-button"]`)
    .trigger('click')
}

/** Start a game and stop on the given phase. */
async function playTo(wrapper, phase) {
  await wrapper.find('[data-testid="start-button"]').trigger('click')

  if (phase === 'board') {
    return wrapper
  }

  await wrapper.find('[data-testid="next-button"]').trigger('click')

  if (phase === 'question') {
    return wrapper
  }

  for (let round = 1; round <= TOTAL_QUESTIONS; round++) {
    await answer(wrapper, true)
  }

  return wrapper
}

const pressEscape = () =>
  document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))

afterEach(() => {
  document.body.innerHTML = ''
})

describe('@/components/game/GameScreen.vue', () => {
  it('opens on the intro', () => {
    const wrapper = mountGame()

    expect(screen(wrapper, 'intro')).toBe(true)
  })

  it('walks intro -> board -> questions -> result', async () => {
    const wrapper = mountGame()

    await wrapper.find('[data-testid="start-button"]').trigger('click')
    expect(screen(wrapper, 'board')).toBe(true)

    await wrapper.find('[data-testid="next-button"]').trigger('click')
    expect(screen(wrapper, 'question')).toBe(true)

    for (let round = 1; round <= TOTAL_QUESTIONS; round++) {
      await answer(wrapper, false)
    }

    expect(screen(wrapper, 'result')).toBe(true)
  })

  it('goes back to the intro from the board', async () => {
    const wrapper = mountGame()

    await wrapper.find('[data-testid="start-button"]').trigger('click')
    await wrapper.find('[data-testid="back-button"]').trigger('click')

    expect(screen(wrapper, 'intro')).toBe(true)
  })

  it('reveals the fruit the player was thinking of', async () => {
    const wrapper = mountGame()
    const fruit = ROUND_FRUITS.get(0).find(({ name }) => name === 'fruit.mango')

    await wrapper.find('[data-testid="start-button"]').trigger('click')
    await wrapper.find('[data-testid="next-button"]').trigger('click')

    for (let round = 1; round <= TOTAL_QUESTIONS; round++) {
      await answer(wrapper, ROUND_FRUITS.get(round).includes(fruit))
    }

    expect(wrapper.find('[data-testid="answer-text"]').text()).toBe('Mango')
  })

  it('restarts from the result screen', async () => {
    const wrapper = mountGame()

    await wrapper.find('[data-testid="start-button"]').trigger('click')
    await wrapper.find('[data-testid="next-button"]').trigger('click')

    for (let round = 1; round <= TOTAL_QUESTIONS; round++) {
      await answer(wrapper, true)
    }

    await wrapper.find('[data-testid="play-again-button"]').trigger('click')

    expect(screen(wrapper, 'board')).toBe(true)
  })

  describe('quitting', () => {
    const exitButton = wrapper => wrapper.find('[data-testid="exit-button"]')
    const dialog = wrapper => wrapper.find('[data-testid="confirm-dialog"]')

    it('offers no way out on the intro — it is already home', () => {
      expect(exitButton(mountGame()).exists()).toBe(false)
    })

    it.each([['board'], ['question'], ['result']])(
      'offers a way home on the "%s" screen',
      async phase => {
        const wrapper = await playTo(mountGame(), phase)

        expect(screen(wrapper, phase)).toBe(true)
        expect(exitButton(wrapper).exists()).toBe(true)
      }
    )

    it.each([['board'], ['question']])(
      'asks for confirmation before discarding a game in progress (%s)',
      async phase => {
        const wrapper = await playTo(mountGame(), phase)

        await exitButton(wrapper).trigger('click')

        expect(dialog(wrapper).exists()).toBe(true)
        expect(screen(wrapper, phase)).toBe(true)
      }
    )

    it('returns home once the player confirms', async () => {
      const wrapper = await playTo(mountGame(), 'question')

      await exitButton(wrapper).trigger('click')
      await wrapper.find('[data-testid="confirm-accept"]').trigger('click')

      expect(screen(wrapper, 'intro')).toBe(true)
      expect(dialog(wrapper).exists()).toBe(false)
    })

    it('stays put when the player backs out', async () => {
      const wrapper = await playTo(mountGame(), 'question')

      await exitButton(wrapper).trigger('click')
      await wrapper.find('[data-testid="confirm-cancel"]').trigger('click')

      expect(dialog(wrapper).exists()).toBe(false)
      expect(screen(wrapper, 'question')).toBe(true)
    })

    it('leaves the result screen without nagging — nothing left to lose', async () => {
      const wrapper = await playTo(mountGame(), 'result')

      await exitButton(wrapper).trigger('click')

      expect(dialog(wrapper).exists()).toBe(false)
      expect(screen(wrapper, 'intro')).toBe(true)
    })

    it('does not carry a partial score into the next game', async () => {
      const wrapper = await playTo(mountGame(), 'question')

      // Bank some points, then bail out mid-game.
      await answer(wrapper, true)
      await answer(wrapper, true)
      await exitButton(wrapper).trigger('click')
      await wrapper.find('[data-testid="confirm-accept"]').trigger('click')

      // A clean game for a known fruit: a leftover score would misidentify it.
      const fruit = ROUND_FRUITS.get(0).find(
        ({ name }) => name === 'fruit.mango'
      )
      await wrapper.find('[data-testid="start-button"]').trigger('click')
      await wrapper.find('[data-testid="next-button"]').trigger('click')

      for (let round = 1; round <= TOTAL_QUESTIONS; round++) {
        await answer(wrapper, ROUND_FRUITS.get(round).includes(fruit))
      }

      expect(wrapper.find('[data-testid="answer-text"]').text()).toBe('Mango')
    })

    describe('the Escape key', () => {
      it('does nothing on the intro', async () => {
        const wrapper = mountGame()

        pressEscape()
        await wrapper.vm.$nextTick()

        expect(screen(wrapper, 'intro')).toBe(true)
        expect(dialog(wrapper).exists()).toBe(false)
      })

      it('opens the confirmation mid-game', async () => {
        const wrapper = await playTo(mountGame(), 'question')

        pressEscape()
        await wrapper.vm.$nextTick()

        expect(dialog(wrapper).exists()).toBe(true)
      })

      it('closes the confirmation without quitting', async () => {
        const wrapper = await playTo(mountGame(), 'question')

        await exitButton(wrapper).trigger('click')
        pressEscape()
        await wrapper.vm.$nextTick()

        expect(dialog(wrapper).exists()).toBe(false)
        expect(screen(wrapper, 'question')).toBe(true)
      })
    })
  })
})
