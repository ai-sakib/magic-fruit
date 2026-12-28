# Magic Fruit

Think of a fruit. Answer seven yes/no questions. The app names your fruit.

A game for children, built with Nuxt 4, TypeScript, Tailwind CSS 4 and Pinia —
mobile-first, in 7 languages, with a day and a night theme.

## How the trick works

Every fruit is shown on a specific set of the seven question pages. Saying "yes"
on round _n_ adds _n_ to your score, so the final score is a unique fingerprint
that maps back to exactly one fruit. `tests/unit/constants/fruits.spec.ts` proves
this holds for the whole catalogue, so the round data can't silently drift.

## Getting started

Needs **Node 24** (`.nvmrc`; 22.22.3+ and 26+ also work).

```bash
nvm use
yarn install
yarn dev        # http://localhost:3000
```

| Script            | What it does                      |
| ----------------- | --------------------------------- |
| `yarn dev`        | Dev server with HMR               |
| `yarn build`      | Production build into `.output`   |
| `yarn preview`    | Serve the production build        |
| `yarn generate`   | Pre-render to static files        |
| `yarn test`       | Run the tests once                |
| `yarn test:watch` | Run the tests in watch mode       |
| `yarn lint`       | ESLint (`yarn lint:fix` to apply) |
| `yarn format`     | Prettier                          |
| `yarn typecheck`  | `vue-tsc` over the whole app      |

## Project structure

```
app/components/game/    Screens, fruit cards, progress stars, confetti
app/components/layout/  Header and sky background
app/components/ui/      Buttons, dialog, toggles, icons, the mascot
app/composables/        Sound effects
app/constants/          Fruit catalogue and rounds, phases, locales, icons
app/stores/             Game state machine and sound preference
app/assets/css/         Tailwind entry and design tokens
i18n/locales/           Translations (bn, hi, en, es, fr, de, it)
art/fruits/             Full-size artwork (source only, not deployed)
public/images/fruits/   480px WebP copies the app serves
tests/unit/             Vitest specs, run inside a real Nuxt environment
```

## Design

- **For children.** A wizard mascot, big rounded "toy" buttons, pastel fruit
  tiles, a star for each question and confetti at the reveal.
- **Day and night.** The header toggle cycles system, light and dark
  (`@nuxtjs/color-mode`). Each colour declares both values with `light-dark()`
  in `app/assets/css/main.css`.
- **Fonts** (Fredoka, Baloo 2, Baloo Da 2) are self-hosted, so the app calls no
  third-party font service.
- **Accessibility.** The quit dialog is a native `<dialog>`, motion respects
  `prefers-reduced-motion`, and answers never rely on colour alone.
- **One action bar.** It stays outside the screen `<Transition>`, because a
  transformed ancestor would break its `position: fixed`.

## Adding a language

1. Add `i18n/locales/<code>.json` with every key from `i18n/locales/en.json`.
2. Register the locale in `app/constants/locales.ts`.

## Changing fruit artwork

Put the original in `art/fruits/<id>.png` and export a WebP (longest side 480px)
to `public/images/fruits/<id>.webp`.
