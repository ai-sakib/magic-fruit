import { defineStore } from 'pinia'

const STORAGE_KEY = 'magic-fruit:preferences'

/** `system` follows the OS; the other two override it. */
export const THEMES = ['system', 'light', 'dark']

const canUseStorage = () =>
  typeof window !== 'undefined' && !!window.localStorage

export const usePreferencesStore = defineStore('preferences', {
  state: () => ({
    soundEnabled: true,
    theme: 'system',
  }),

  actions: {
    /** Rehydrate from localStorage. Call once on the client. */
    restore() {
      if (!canUseStorage()) {
        return
      }

      try {
        const stored = JSON.parse(window.localStorage.getItem(STORAGE_KEY))

        if (typeof stored?.soundEnabled === 'boolean') {
          this.soundEnabled = stored.soundEnabled
        }

        if (THEMES.includes(stored?.theme)) {
          this.theme = stored.theme
        }
      } catch {
        // Corrupt or blocked storage — the defaults are a fine fallback.
      }
    },

    toggleSound() {
      this.soundEnabled = !this.soundEnabled
      this.persist()
    },

    setTheme(theme) {
      if (!THEMES.includes(theme)) {
        return
      }

      this.theme = theme
      this.persist()
    },

    /** Step through system -> light -> dark -> system. */
    cycleTheme() {
      const next = (THEMES.indexOf(this.theme) + 1) % THEMES.length
      this.setTheme(THEMES[next])
    },

    persist() {
      if (!canUseStorage()) {
        return
      }

      try {
        window.localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({
            soundEnabled: this.soundEnabled,
            theme: this.theme,
          })
        )
      } catch {
        // Private mode / quota — preferences simply won't survive a reload.
      }
    },
  },
})
