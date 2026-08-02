import { afterEach, describe, expect, it } from 'vitest'
import { mountWith } from '~~/tests/utils/mount'
import GameScreen from '@/components/game/GameScreen.vue'
import { TOTAL_QUESTIONS } from '@/constants/game'
import { ROUND_FRUITS } from '@/constants/fruits'

const screen = (wrapper, name) =>
  wrapper.find(`[data-testid="${name}-screen"]`).exists()

const dialog = wrapper => wrapper.find('[data-testid="confirm-dialog"]')

const mountGame = () => mountWith(GameScreen, { stubs: { teleport: true } })

async function answer(wrapper, isPresent) {
  await wrapper
    .find(`[data-testid="${isPresent ? 'yes' : 'no'}-button"]`)
    .trigger('click')
}

/** Start a game and stop on the given phase. */
async function playTo(wrapper, phase) {
  if (phase === 'intro') {
    return wrapper
  }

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
    expect(screen(mountGame(), 'intro')).toBe(true)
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
    const wrapper = await playTo(mountGame(), 'board')

    await wrapper.find('[data-testid="back-button"]').trigger('click')

    expect(screen(wrapper, 'intro')).toBe(true)
  })

  it('reveals the fruit the player was thinking of', async () => {
    const wrapper = await playTo(mountGame(), 'question')
    const fruit = ROUND_FRUITS.get(0).find(({ name }) => name === 'fruit.mango')

    for (let round = 1; round <= TOTAL_QUESTIONS; round++) {
      await answer(wrapper, ROUND_FRUITS.get(round).includes(fruit))
    }

    expect(wrapper.find('[data-testid="answer-text"]').text()).toBe('Mango')
  })

  it('restarts from the result screen', async () => {
    const wrapper = await playTo(mountGame(), 'result')

    await wrapper.find('[data-testid="play-again-button"]').trigger('click')

    expect(screen(wrapper, 'board')).toBe(true)
  })

  describe('the action bar', () => {
    /*
     * The bar is `position: fixed`. A transformed ancestor becomes its
     * containing block, so if it ever renders inside the screen transition it
     * snaps from the content width out to the viewport width mid-animation.
     */
    it('never renders inside a transitioned screen', () => {
      const bar = mountGame().find('[data-testid="action-bar"]').element

      expect(bar.closest('[data-testid$="-screen"]')).toBeNull()
    })

    it.each([['intro'], ['board'], ['question'], ['result']])(
      'stays mounted on the "%s" screen',
      async phase => {
        const wrapper = await playTo(mountGame(), phase)

        expect(screen(wrapper, phase)).toBe(true)
        expect(wrapper.findAll('[data-testid="action-bar"]')).toHaveLength(1)
      }
    )

    it('reserves the action row height so it survives an empty swap frame', () => {
      const row = mountGame().find('[data-testid="action-bar"] .min-h-14')

      expect(row.exists()).toBe(true)
      // Must sit on an unpadded element: with border-box, padding on the same
      // node would swallow the min-height and the bar would collapse.
      expect(row.classes().some(name => /^(p|py|pt|pb)-/.test(name))).toBe(
        false
      )
    })

    it('keeps one button height across every phase', async () => {
      const heights = []

      for (const phase of ['intro', 'board', 'question', 'result']) {
        const wrapper = await playTo(mountGame(), phase)

        heights.push(
          wrapper
            .findAll('[data-testid="action-bar"] button')
            .map(button =>
              button.classes().find(name => name.startsWith('min-h-'))
            )
        )
      }

      expect(heights.flat().every(height => height === 'min-h-[3.5rem]')).toBe(
        true
      )
    })
  })

  describe('quitting', () => {
    it('does nothing on the intro — already home', async () => {
      const wrapper = mountGame()

      pressEscape()
      await wrapper.vm.$nextTick()

      expect(screen(wrapper, 'intro')).toBe(true)
      expect(dialog(wrapper).exists()).toBe(false)
    })

    it.each([['board'], ['question']])(
      'asks for confirmation mid-game (%s)',
      async phase => {
        const wrapper = await playTo(mountGame(), phase)

        pressEscape()
        await wrapper.vm.$nextTick()

        expect(dialog(wrapper).exists()).toBe(true)
        expect(screen(wrapper, phase)).toBe(true)
      }
    )

    it('returns home once the player confirms', async () => {
      const wrapper = await playTo(mountGame(), 'question')

      pressEscape()
      await wrapper.vm.$nextTick()
      await wrapper.find('[data-testid="confirm-accept"]').trigger('click')

      expect(screen(wrapper, 'intro')).toBe(true)
      expect(dialog(wrapper).exists()).toBe(false)
    })

    it('stays put when the player backs out', async () => {
      const wrapper = await playTo(mountGame(), 'question')

      pressEscape()
      await wrapper.vm.$nextTick()
      await wrapper.find('[data-testid="confirm-cancel"]').trigger('click')

      expect(dialog(wrapper).exists()).toBe(false)
      expect(screen(wrapper, 'question')).toBe(true)
    })

    it('leaves the result screen without nagging — nothing left to lose', async () => {
      const wrapper = await playTo(mountGame(), 'result')

      pressEscape()
      await wrapper.vm.$nextTick()

      expect(dialog(wrapper).exists()).toBe(false)
      expect(screen(wrapper, 'intro')).toBe(true)
    })

    it('does not carry a partial score into the next game', async () => {
      const wrapper = await playTo(mountGame(), 'question')

      // Bank some points, then bail out mid-game.
      await answer(wrapper, true)
      await answer(wrapper, true)
      pressEscape()
      await wrapper.vm.$nextTick()
      await wrapper.find('[data-testid="confirm-accept"]').trigger('click')

      // A clean game for a known fruit: a leftover score would misidentify it.
      const fruit = ROUND_FRUITS.get(0).find(
        ({ name }) => name === 'fruit.mango'
      )
      await playTo(wrapper, 'question')

      for (let round = 1; round <= TOTAL_QUESTIONS; round++) {
        await answer(wrapper, ROUND_FRUITS.get(round).includes(fruit))
      }

      expect(wrapper.find('[data-testid="answer-text"]').text()).toBe('Mango')
    })

    it('lets the dialog own Escape while it is open', async () => {
      const wrapper = await playTo(mountGame(), 'question')

      pressEscape()
      await wrapper.vm.$nextTick()
      pressEscape()
      await wrapper.vm.$nextTick()

      expect(dialog(wrapper).exists()).toBe(false)
      expect(screen(wrapper, 'question')).toBe(true)
    })
  })
})
