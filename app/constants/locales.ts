export const LOCALES = [
  { code: 'bn', language: 'bn-BD', name: 'বাংলা', file: 'bn.json' },
  { code: 'hi', language: 'hi-IN', name: 'हिन्दी', file: 'hi.json' },
  { code: 'en', language: 'en-US', name: 'English', file: 'en.json' },
  { code: 'es', language: 'es-ES', name: 'Español', file: 'es.json' },
  { code: 'fr', language: 'fr-FR', name: 'Français', file: 'fr.json' },
  { code: 'de', language: 'de-DE', name: 'Deutsch', file: 'de.json' },
  { code: 'it', language: 'it-IT', name: 'Italiano', file: 'it.json' },
] satisfies { code: string; language: string; name: string; file: string }[]

export const DEFAULT_LOCALE = 'en'
