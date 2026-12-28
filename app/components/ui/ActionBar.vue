<template>
  <!--
    Never render this inside a transitioned element: a transformed ancestor
    becomes the containing block for `fixed`.
  -->
  <div
    data-testid="action-bar"
    class="fixed inset-x-0 bottom-0 z-30 bg-linear-to-t from-sky-bottom via-sky-bottom/90 to-transparent">
    <div
      class="mx-auto w-full max-w-xl px-4 pt-6 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-6">
      <div class="flex min-h-16 w-full items-center gap-3">
        <slot />
      </div>
    </div>
  </div>
</template>
