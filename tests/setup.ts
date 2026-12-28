import { afterEach, beforeEach, vi } from 'vitest'
import { enableAutoUnmount } from '@vue/test-utils'
import { useNuxtApp } from '#imports'

// Sound effects stay silent in tests.
vi.stubGlobal(
  'Audio',
  class {
    volume = 1
    play = () => Promise.resolve()
  },
)

// The Nuxt app (stores, locale) is shared within a file, so reset it per test.
enableAutoUnmount(afterEach)

beforeEach(async () => {
  localStorage.clear()
  useGameStore().reset()
  usePreferencesStore().soundEnabled = true
  await useNuxtApp().$i18n.setLocale('en')
})
