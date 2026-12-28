export const usePreferencesStore = defineStore('preferences', () => {
  // `initOnMounted` keeps the server and first client render identical.
  const soundEnabled = useLocalStorage('magic-fruit:sound', true, {
    initOnMounted: true,
  })

  function toggleSound() {
    soundEnabled.value = !soundEnabled.value
  }

  return { soundEnabled, toggleSound }
})
