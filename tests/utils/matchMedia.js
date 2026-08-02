/**
 * jsdom ships no `matchMedia`, so tests that care about the OS colour scheme
 * install this controllable stand-in.
 */
export function mockSystemDarkMode(initial = false) {
  let matches = initial
  const listeners = new Set()

  const list = {
    get matches() {
      return matches
    },
    media: '(prefers-color-scheme: dark)',
    addEventListener: (_event, callback) => listeners.add(callback),
    removeEventListener: (_event, callback) => listeners.delete(callback),
  }

  window.matchMedia = () => list

  return {
    /** Flip the simulated OS preference and notify listeners. */
    set(value) {
      matches = value
      listeners.forEach(callback => callback({ matches }))
    },
    get listenerCount() {
      return listeners.size
    },
    restore() {
      delete window.matchMedia
    },
  }
}
