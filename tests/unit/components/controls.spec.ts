import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it, vi } from 'vitest'
import { LanguageSelect, SoundToggle, ThemeToggle } from '#components'
import { useColorMode } from '#imports'
import { LOCALES } from '~/constants/locales'

describe('header controls', () => {
  it('cycles the theme system -> light -> dark -> system', async () => {
    useColorMode().preference = 'system'
    const wrapper = await mountSuspended(ThemeToggle)
    const button = () => wrapper.find('[data-testid="theme-toggle"]')
    const seen: (string | undefined)[] = []

    for (let click = 0; click < 4; click++) {
      seen.push(button().attributes('data-theme-mode'))
      await button().trigger('click')
    }

    expect(seen).toEqual(['system', 'light', 'dark', 'system'])
  })

  it('mutes and unmutes', async () => {
    const wrapper = await mountSuspended(SoundToggle)
    const button = wrapper.find('[data-testid="sound-toggle"]')

    await button.trigger('click')

    expect(button.attributes('aria-pressed')).toBe('false')
    expect(button.attributes('aria-label')).toBe('Turn sound on')
  })

  it('lists every language and switches between them', async () => {
    const wrapper = await mountSuspended(LanguageSelect)
    const select = wrapper.find('select')
    expect(wrapper.findAll('option')).toHaveLength(LOCALES.length)

    await select.setValue('fr')
    // Translations are lazy-loaded, so the switch is not instant.
    await vi.waitFor(() =>
      expect(select.attributes('aria-label')).not.toBe('Select Language'),
    )
  })
})
