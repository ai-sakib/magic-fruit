# Magic Fruit

Think of a fruit. Answer seven yes/no questions. The app names your fruit.

Built with Nuxt 3, Tailwind CSS and Pinia — mobile-first, available in 7 languages,
and light/dark aware.

## How the trick works

Every fruit is shown on a specific set of the seven question pages. Saying "yes"
on round _n_ adds _n_ to your score, so the final score is a unique fingerprint
that maps back to exactly one fruit. `tests/unit/constants/fruits.spec.js` proves
this holds for the whole catalogue, so the round data can't silently drift.

## Getting started

Needs **Node >= 22.13** (`.nvmrc` pins 22.21.1 — run `nvm use`).

```bash
nvm use
yarn install
yarn dev        # http://localhost:3000
```

| Script          | What it does                       |
| --------------- | ---------------------------------- |
| `yarn dev`      | Dev server with HMR                |
| `yarn build`    | Production build into `.output`    |
| `yarn preview`  | Serve the production build         |
| `yarn generate` | Pre-render to static files         |
| `yarn test`     | Run the unit tests once            |
| `yarn test:watch` | Run the unit tests in watch mode |

## Project structure

Nuxt 4 keeps application code under `app/`; `~`/`@` resolve to it and `~~`/`@@`
to the project root.

```
app/app.vue              Root shell (layout + page)
app/layouts/default.vue  Page chrome: header, background, safe areas
app/pages/index.vue      The only route — renders GameScreen

app/components/
  game/                  Everything specific to playing the game
    GameScreen.vue         Picks the screen for the current phase
    GameActions.vue        Every phase's primary actions, for the shared bar
    IntroScreen.vue        Title, how-it-works, start button
    BoardScreen.vue        Full catalogue — the player picks in secret
    QuestionScreen.vue     "Is it here?" + yes/no
    ResultScreen.vue       The reveal
    FruitGrid.vue          Responsive grid of FruitCards
    FruitCard.vue          One fruit: image + translated name
    FruitImage.vue         <picture> with webp + png fallback
    RoundProgress.vue      Progress bar and round counter
  layout/                App chrome
    AppHeader.vue          Brand (doubles as a way home) + the three controls
    BackgroundDecor.vue    Decorative colour wash
  ui/                    Generic, game-agnostic primitives
    AppIcon.vue            One component for the whole icon set
    BaseButton.vue         Variants and sizes in button.styles.js
    ActionBar.vue          Fixed bottom bar — mounted once, never transitioned
    ConfirmDialog.vue      Generic confirm/cancel dialog (Escape, backdrop)
    ThemeToggle.vue        Cycles system / light / dark
    LanguageSelect.vue     Locale switcher
    SoundToggle.vue        Mute/unmute

app/composables/
  useSound.js            Sound effects, gated on the user's preference
  useTheme.js            Resolves system/light/dark onto <html data-theme>

app/constants/
  fruits.js              Catalogue, round layout, score -> fruit answers
  game.js                Phases, round sentinels, question count
  locales.js             Supported locales
  icons.js               Inline SVG icon bodies (Lucide geometry)

app/stores/
  game.js                The game state machine (rounds, score, quitting)
  preferences.js         Sound + theme choice, persisted to localStorage

app/assets/css/main.css    Tailwind entry + the whole design-token layer
i18n/locales/*.json        Translations (bn, hi, en, es, fr, de, it)
i18n/i18n.config.ts        vue-i18n runtime options (fallback locale)
tests/unit/                Vitest specs mirroring the source tree
```

The rule of thumb: `constants/` holds data, `composables/` and `stores/` hold
behaviour, `components/ui` is reusable anywhere, `components/game` knows the
rules.

The game lives in a store rather than a composable because two separate parts of
the tree drive it: the game screens inside the page, and the header in the
layout, whose logo doubles as a way home.

## Design

- **Mobile first.** Every layout starts at the small breakpoint and scales up.
  Primary actions live in a fixed bottom bar within thumb reach, tap targets are
  at least 44px, and safe-area insets are respected on notched devices.
- **Light and dark.** The header toggle cycles **system → light → dark** and the
  choice is remembered. `useTheme` resolves it onto `<html data-theme>`; an
  inline script in `nuxt.config.ts` sets the same attribute before first paint,
  so dark-mode users never see a white flash. With no JavaScript the app still
  follows the OS, because the token block is also reachable from
  `@media (prefers-color-scheme: dark)` while `data-theme` is absent.
- **Semantic colour tokens.** `surface`, `card`, `ink`, `muted`, `brand`,
  `accent`, `danger` are declared in the Tailwind 4 `@theme` block in
  `app/assets/css/main.css`; switching theme re-points those same variables
  rather than adding a `dark:` variant to every element.
  Translucent surfaces (`glass`, `bar`, `glow-*`) are their own tokens rather
  than `/opacity` modifiers — Tailwind resolves modifiers against the light
  value at build time, which would freeze them and break the dark swap.
- **Icons.** A single `<AppIcon name="…">` renders from an inline set built on
  Lucide geometry — no icon fonts, no per-icon imports, no runtime fetching, and
  icons inherit `currentColor` and font size.
- **Motion.** Screen transitions and entrance animations are defined in the
  Tailwind theme and are disabled under `prefers-reduced-motion`.
- **One action bar.** Every screen's primary actions live in a single fixed bar
  that mounts once and stays put; only its contents cross-fade. It must never be
  rendered inside the screen `<Transition>` — a transformed ancestor becomes the
  containing block for `position: fixed`, which made the bar flash at the
  content width before snapping out to the viewport. Every button in it is `lg`
  and the row reserves `min-h-14`, so the bar is one fixed height throughout.
- **Always a way out.** Once a game is under way the app logo returns you home,
  and Escape does the same on a keyboard. Quitting mid-game asks for
  confirmation first; from the result screen it just goes, since there is no
  progress left to lose. On the intro the logo renders as plain text — no
  button, no misleading affordance.

## Adding a language

1. Add `i18n/locales/<code>.json` with every key from `i18n/locales/en.json`.
2. Register the locale in `app/constants/locales.js`.

`tests/mocks/i18n.js` picks the file up for tests automatically once imported.
