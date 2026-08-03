/**
 * Style maps for `BaseButton`, kept out of the SFC because `defineProps()` is
 * hoisted and cannot reference variables declared inside `<script setup>`.
 */

/**
 * Shared by every variant and size.
 *
 * The press is deliberately asymmetric: it sinks almost instantly so the tap
 * feels registered, then eases back out over a longer, decelerating curve. The
 * explicit property list keeps `transition` off layout values, which is what
 * makes the release read as smooth rather than jittery.
 */
export const BUTTON_BASE =
  'group inline-flex transform-gpu touch-manipulation select-none items-center justify-center gap-2 rounded-2xl font-semibold transition-[transform,background-color,border-color,color,box-shadow,filter,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform hover:-translate-y-px active:translate-y-0 active:scale-[0.96] active:duration-75 active:ease-out disabled:pointer-events-none disabled:opacity-50'

/** Tap targets are >= 44px at every size so the game stays thumb-friendly. */
export const BUTTON_SIZES = {
  sm: 'min-h-[2.75rem] px-4 text-sm',
  md: 'min-h-[3rem] px-5 text-base',
  lg: 'min-h-[3.5rem] px-6 text-lg',
}

export const BUTTON_VARIANTS = {
  primary:
    'bg-brand text-on-brand shadow-lift hover:bg-brand-strong hover:shadow-card',
  positive: 'bg-brand text-on-brand shadow-lift hover:bg-brand-strong',
  negative: 'bg-danger text-on-brand shadow-lift hover:brightness-110',
  neutral:
    'border border-line bg-card text-ink shadow-card hover:border-brand-hairline hover:text-brand',
  ghost: 'text-muted hover:bg-card hover:text-ink',
}
