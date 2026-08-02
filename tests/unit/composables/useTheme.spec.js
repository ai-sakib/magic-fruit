import { afterEach, describe, expect, it } from 'vitest'
import { defineComponent, nextTick } from 'vue'
import { mountWith } from '~~/tests/utils/mount'
import { mockSystemDarkMode } from '~~/tests/utils/matchMedia'
import { useTheme } from '@/composables/useTheme'

const Host = defineComponent({
  setup: () => ({ ...useTheme() }),
  template: '<div />',
})

let system

function mountHost({ systemDark = false } = {}) {
  system = mockSystemDarkMode(systemDark)
  return mountWith(Host)
}

const appliedTheme = () => document.documentElement.dataset.theme

afterEach(() => {
  system?.restore()
  system = undefined
  delete document.documentElement.dataset.theme
})

describe('@/composables/useTheme', () => {
  describe('"system"', () => {
    it.each([
      [false, 'light'],
      [true, 'dark'],
    ])('follows the OS (dark=%s -> %s)', (systemDark, expected) => {
      const wrapper = mountHost({ systemDark })

      expect(wrapper.vm.theme).toBe('system')
      expect(wrapper.vm.resolved).toBe(expected)
      expect(appliedTheme()).toBe(expected)
    })

    it('reacts when the OS preference changes', async () => {
      const wrapper = mountHost({ systemDark: false })

      system.set(true)
      await nextTick()

      expect(wrapper.vm.resolved).toBe('dark')
      expect(appliedTheme()).toBe('dark')
    })
  })

  describe('an explicit choice', () => {
    it('overrides a dark OS', async () => {
      const wrapper = mountHost({ systemDark: true })

      wrapper.vm.setTheme('light')
      await nextTick()

      expect(wrapper.vm.resolved).toBe('light')
      expect(appliedTheme()).toBe('light')
    })

    it('overrides a light OS', async () => {
      const wrapper = mountHost({ systemDark: false })

      wrapper.vm.setTheme('dark')
      await nextTick()

      expect(wrapper.vm.resolved).toBe('dark')
      expect(appliedTheme()).toBe('dark')
    })

    it('is unaffected by later OS changes', async () => {
      const wrapper = mountHost({ systemDark: false })

      wrapper.vm.setTheme('light')
      await nextTick()
      system.set(true)
      await nextTick()

      expect(wrapper.vm.resolved).toBe('light')
      expect(appliedTheme()).toBe('light')
    })

    it('hands control back when set to "system"', async () => {
      const wrapper = mountHost({ systemDark: true })

      wrapper.vm.setTheme('light')
      await nextTick()
      wrapper.vm.setTheme('system')
      await nextTick()

      expect(wrapper.vm.resolved).toBe('dark')
    })
  })

  it('stops listening to the OS once unmounted', () => {
    const wrapper = mountHost()

    expect(system.listenerCount).toBe(1)

    wrapper.unmount()

    expect(system.listenerCount).toBe(0)
  })

  it('falls back to light where matchMedia is unavailable', () => {
    const wrapper = mountWith(Host)

    expect(wrapper.vm.resolved).toBe('light')
  })
})
