import { beforeEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { usePreferencesStore } from '@/stores/preferences'

const STORAGE_KEY = 'magic-fruit:preferences'

describe('@/stores/preferences', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('has sound on by default', () => {
    expect(usePreferencesStore().soundEnabled).toBe(true)
  })

  it('toggles sound and persists the choice', () => {
    const preferences = usePreferencesStore()

    preferences.toggleSound()

    expect(preferences.soundEnabled).toBe(false)
    expect(JSON.parse(window.localStorage.getItem(STORAGE_KEY))).toEqual({
      soundEnabled: false,
      theme: 'system',
    })
  })

  it('restores a stored choice', () => {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ soundEnabled: false })
    )

    const preferences = usePreferencesStore()
    preferences.restore()

    expect(preferences.soundEnabled).toBe(false)
  })

  it('keeps the defaults when the stored value is corrupt', () => {
    window.localStorage.setItem(STORAGE_KEY, 'not json')

    const preferences = usePreferencesStore()
    preferences.restore()

    expect(preferences.soundEnabled).toBe(true)
    expect(preferences.theme).toBe('system')
  })

  describe('theme', () => {
    it('follows the system by default', () => {
      expect(usePreferencesStore().theme).toBe('system')
    })

    it.each([['light'], ['dark'], ['system']])('accepts "%s"', theme => {
      const preferences = usePreferencesStore()

      preferences.setTheme(theme)

      expect(preferences.theme).toBe(theme)
      expect(
        JSON.parse(window.localStorage.getItem(STORAGE_KEY)).theme
      ).toBe(theme)
    })

    it('ignores a theme it does not know', () => {
      const preferences = usePreferencesStore()

      preferences.setTheme('neon')

      expect(preferences.theme).toBe('system')
    })

    it('cycles system -> light -> dark -> system', () => {
      const preferences = usePreferencesStore()
      const seen = []

      for (let step = 0; step < 4; step++) {
        seen.push(preferences.theme)
        preferences.cycleTheme()
      }

      expect(seen).toEqual(['system', 'light', 'dark', 'system'])
    })

    it('restores a stored theme', () => {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ soundEnabled: true, theme: 'dark' })
      )

      const preferences = usePreferencesStore()
      preferences.restore()

      expect(preferences.theme).toBe('dark')
    })

    it('ignores a stored theme it does not know', () => {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ theme: 'neon' })
      )

      const preferences = usePreferencesStore()
      preferences.restore()

      expect(preferences.theme).toBe('system')
    })

    it('keeps both preferences when either changes', () => {
      const preferences = usePreferencesStore()

      preferences.setTheme('dark')
      preferences.toggleSound()

      expect(JSON.parse(window.localStorage.getItem(STORAGE_KEY))).toEqual({
        soundEnabled: false,
        theme: 'dark',
      })
    })
  })
})
