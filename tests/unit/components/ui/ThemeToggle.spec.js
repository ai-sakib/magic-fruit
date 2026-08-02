import { afterEach, describe, expect, it } from 'vitest'
import { mountWith, messages } from '~~/tests/utils/mount'
import ThemeToggle from '@/components/ui/ThemeToggle.vue'

const button = wrapper => wrapper.find('[data-testid="theme-toggle"]')

afterEach(() => {
  delete document.documentElement.dataset.theme
})

describe('@/components/ui/ThemeToggle.vue', () => {
  it('starts on "system"', () => {
    const toggle = button(mountWith(ThemeToggle))

    expect(toggle.attributes('data-theme-mode')).toBe('system')
    expect(toggle.find('[data-icon="monitor"]').exists()).toBe(true)
    expect(toggle.attributes('aria-label')).toBe(
      `${messages.en['general.theme']}: ${messages.en['general.theme-system']}`
    )
  })

  it('cycles system -> light -> dark -> system', async () => {
    const wrapper = mountWith(ThemeToggle)
    const seen = []

    for (let click = 0; click < 4; click++) {
      seen.push(button(wrapper).attributes('data-theme-mode'))
      await button(wrapper).trigger('click')
    }

    expect(seen).toEqual(['system', 'light', 'dark', 'system'])
  })

  it.each([
    [1, 'light', 'sun'],
    [2, 'dark', 'moon'],
  ])('shows the "%s" icon for "%s"', async (clicks, theme, icon) => {
    const wrapper = mountWith(ThemeToggle)

    for (let click = 0; click < clicks; click++) {
      await button(wrapper).trigger('click')
    }

    expect(button(wrapper).find(`[data-icon="${icon}"]`).exists()).toBe(true)
    expect(button(wrapper).attributes('aria-label')).toBe(
      `${messages.en['general.theme']}: ${
        messages.en[`general.theme-${theme}`]
      }`
    )
  })

  it('writes the resolved theme onto <html>', async () => {
    const wrapper = mountWith(ThemeToggle)

    // "system" with no dark OS preference in jsdom resolves to light.
    expect(document.documentElement.dataset.theme).toBe('light')

    await button(wrapper).trigger('click') // light
    expect(document.documentElement.dataset.theme).toBe('light')

    await button(wrapper).trigger('click') // dark
    expect(document.documentElement.dataset.theme).toBe('dark')
  })

  it('remembers the choice', async () => {
    const wrapper = mountWith(ThemeToggle)

    await button(wrapper).trigger('click')
    await button(wrapper).trigger('click')

    expect(
      JSON.parse(window.localStorage.getItem('magic-fruit:preferences')).theme
    ).toBe('dark')
  })
})
