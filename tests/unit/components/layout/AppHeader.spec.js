import { afterEach, describe, expect, it } from 'vitest'
import { defineComponent, nextTick } from 'vue'
import { mountWith, messages } from '~~/tests/utils/mount'
import AppHeader from '@/components/layout/AppHeader.vue'
import GameScreen from '@/components/game/GameScreen.vue'
import { useGameStore } from '@/stores/game'
import { PHASE, TOTAL_QUESTIONS } from '@/constants/game'

afterEach(() => {
  document.body.innerHTML = ''
})

const logo = wrapper => wrapper.find('[data-testid="app-logo"]')

/** Mount the header alongside a live game store we can drive directly. */
function factory() {
  const wrapper = mountWith(AppHeader)
  return { wrapper, game: useGameStore() }
}

describe('@/components/layout/AppHeader.vue', () => {
  it('shows the brand and the three controls', () => {
    const { wrapper } = factory()

    expect(wrapper.find('[data-testid="app-title"]').text()).toBe(
      messages.en['project.title']
    )
    expect(wrapper.find('[data-testid="theme-toggle"]').exists()).toBe(true)
    expect(wrapper.find('[data-testid="sound-toggle"]').exists()).toBe(true)
    expect(wrapper.find('[data-testid="language-select"]').exists()).toBe(true)
  })

  describe('the logo as a way home', () => {
    it('is inert on the intro — there is nowhere to go', () => {
      const { wrapper } = factory()

      expect(logo(wrapper).element.tagName).toBe('DIV')
      expect(logo(wrapper).attributes('data-interactive')).toBe('false')
      expect(logo(wrapper).attributes('aria-label')).toBeUndefined()
    })

    it.each([[PHASE.Board], [PHASE.Question], [PHASE.Result]])(
      'becomes a labelled button during "%s"',
      async phase => {
        const { wrapper, game } = factory()

        game.start()
        if (phase !== PHASE.Board) game.next()
        if (phase === PHASE.Result) {
          for (let round = 1; round <= TOTAL_QUESTIONS; round++) {
            game.answer(true)
          }
        }
        await wrapper.vm.$nextTick()

        expect(game.phase).toBe(phase)
        expect(logo(wrapper).element.tagName).toBe('BUTTON')
        expect(logo(wrapper).attributes('type')).toBe('button')
        expect(logo(wrapper).attributes('aria-label')).toBe(
          messages.en['general.quit']
        )
      }
    )

    it('asks for confirmation when clicked mid-game', async () => {
      const { wrapper, game } = factory()

      game.start()
      await wrapper.vm.$nextTick()
      await logo(wrapper).trigger('click')

      expect(game.isConfirmingExit).toBe(true)
      expect(game.phase).toBe(PHASE.Board)
    })

    it('goes straight home from the result screen', async () => {
      const { wrapper, game } = factory()

      game.start()
      game.next()
      for (let round = 1; round <= TOTAL_QUESTIONS; round++) {
        game.answer(true)
      }
      await wrapper.vm.$nextTick()
      await logo(wrapper).trigger('click')

      expect(game.isConfirmingExit).toBe(false)
      expect(game.phase).toBe(PHASE.Intro)
    })

    it('does nothing when clicked on the intro', async () => {
      const { wrapper, game } = factory()

      await logo(wrapper).trigger('click')

      expect(game.isConfirmingExit).toBe(false)
      expect(game.phase).toBe(PHASE.Intro)
    })
  })

  /*
   * In the real app the header sits in the layout and the game in the page, so
   * they only meet through the store. This mounts both to prove that seam.
   */
  describe('wired up with the game screen', () => {
    const Shell = defineComponent({
      components: { AppHeader, GameScreen },
      template: '<div><AppHeader /><GameScreen /></div>',
    })

    const mountShell = () => mountWith(Shell, { stubs: { teleport: true } })

    it('raises the game screen’s dialog and quits through it', async () => {
      const wrapper = mountShell()
      const game = useGameStore()

      await wrapper.find('[data-testid="start-button"]').trigger('click')
      await wrapper.find('[data-testid="next-button"]').trigger('click')
      await wrapper.find('[data-testid="yes-button"]').trigger('click')

      await logo(wrapper).trigger('click')
      expect(wrapper.find('[data-testid="confirm-dialog"]').exists()).toBe(true)

      await wrapper.find('[data-testid="confirm-accept"]').trigger('click')

      expect(wrapper.find('[data-testid="intro-screen"]').exists()).toBe(true)
      expect(wrapper.find('[data-testid="confirm-dialog"]').exists()).toBe(
        false
      )
      expect(game.score).toBe(0)
    })

    it('backing out of the logo dialog leaves the round untouched', async () => {
      const wrapper = mountShell()
      const game = useGameStore()

      await wrapper.find('[data-testid="start-button"]').trigger('click')
      await wrapper.find('[data-testid="next-button"]').trigger('click')
      await wrapper.find('[data-testid="yes-button"]').trigger('click')

      await logo(wrapper).trigger('click')
      await wrapper.find('[data-testid="confirm-cancel"]').trigger('click')

      expect(wrapper.find('[data-testid="question-screen"]').exists()).toBe(
        true
      )
      expect(game.questionNumber).toBe(2)
      expect(game.score).toBe(1)
    })

    it('the logo turns inert again after quitting', async () => {
      const wrapper = mountShell()

      await wrapper.find('[data-testid="start-button"]').trigger('click')
      expect(logo(wrapper).element.tagName).toBe('BUTTON')

      await logo(wrapper).trigger('click')
      await wrapper.find('[data-testid="confirm-accept"]').trigger('click')
      await nextTick()

      expect(logo(wrapper).element.tagName).toBe('DIV')
    })
  })
})
