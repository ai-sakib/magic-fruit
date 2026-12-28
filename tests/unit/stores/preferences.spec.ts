import { nextTick } from 'vue'
import { describe, expect, it } from 'vitest'

describe('stores/preferences', () => {
  it('toggles sound and persists the choice', async () => {
    const preferences = usePreferencesStore()
    preferences.toggleSound()
    await nextTick()

    expect(preferences.soundEnabled).toBe(false)
    expect(localStorage.getItem('magic-fruit:sound')).toBe('false')
  })
})
