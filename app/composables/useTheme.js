import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { usePreferencesStore } from '@/stores/preferences'

const DARK_QUERY = '(prefers-color-scheme: dark)'

/**
 * Resolves the stored preference (`system` | `light` | `dark`) into the theme
 * actually on screen and writes it to `<html data-theme>`, which is what the
 * token blocks in `main.css` key off.
 *
 * The same attribute is set pre-paint by the inline script in `nuxt.config.ts`,
 * so this never causes a flash — it only keeps things in sync afterwards.
 *
 * State lives in the preferences store, so calling this from several components
 * is safe: they all resolve to the same value and write the same attribute.
 */
export function useTheme() {
  const preferences = usePreferencesStore()

  const query =
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia(DARK_QUERY)
      : null

  const prefersDark = ref(query?.matches ?? false)

  const resolved = computed(() => {
    if (preferences.theme === 'system') {
      return prefersDark.value ? 'dark' : 'light'
    }

    return preferences.theme
  })

  function onSystemChange(event) {
    prefersDark.value = event.matches
  }

  query?.addEventListener('change', onSystemChange)
  onBeforeUnmount(() => query?.removeEventListener('change', onSystemChange))

  watch(
    resolved,
    value => {
      if (typeof document !== 'undefined') {
        document.documentElement.dataset.theme = value
      }
    },
    { immediate: true }
  )

  return {
    /** What the user asked for, including `system`. */
    theme: computed(() => preferences.theme),
    /** What that resolves to right now: `light` or `dark`. */
    resolved,
    setTheme: preferences.setTheme,
    cycleTheme: preferences.cycleTheme,
  }
}
