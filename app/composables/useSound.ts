const SOUNDS = {
  start: '/sounds/start.wav',
  success: '/sounds/success.mp3',
} as const

const VOLUME = 0.6

/**
 * Plays the game's short effects, honouring the user's sound preference.
 * Audio is decoration: an autoplay block or missing file must never break a round.
 */
export function useSound() {
  const preferences = usePreferencesStore()

  function play(name: keyof typeof SOUNDS) {
    if (!import.meta.client || !preferences.soundEnabled) return

    const audio = new Audio(SOUNDS[name])
    audio.volume = VOLUME
    audio.play()?.catch(() => {})
  }

  return { play }
}
