import { describe, expect, it } from 'vitest'
import { mountWith, messages } from '~~/tests/utils/mount'
import GameTopBar from '@/components/game/GameTopBar.vue'

describe('@/components/game/GameTopBar.vue', () => {
  it('offers a way home', () => {
    const button = mountWith(GameTopBar).find('[data-testid="exit-button"]')

    expect(button.text()).toBe(messages.en['general.home'])
    expect(button.attributes('aria-label')).toBe(messages.en['general.quit'])
    expect(button.find('[data-icon="house"]').exists()).toBe(true)
  })

  it('emits "exit" when tapped', async () => {
    const wrapper = mountWith(GameTopBar)

    await wrapper.find('[data-testid="exit-button"]').trigger('click')

    expect(wrapper.emitted('exit')).toBeTruthy()
  })

  it('translates with the active locale', () => {
    const button = mountWith(GameTopBar, { locale: 'fr' }).find(
      '[data-testid="exit-button"]'
    )

    expect(button.text()).toBe(messages.fr['general.home'])
  })
})
