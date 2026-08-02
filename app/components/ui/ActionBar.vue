<template>
  <div
    data-testid="action-bar"
    class="fixed inset-x-0 bottom-0 z-30 border-t border-glass-line bg-bar backdrop-blur-xl">
    <!--
      Never render this inside a transitioned element: a transformed ancestor
      becomes the containing block for `fixed`, so the bar would size itself to
      the content column and then snap out to the viewport width.
    -->
    <div
      class="mx-auto w-full max-w-3xl px-4 pb-[max(0.875rem,env(safe-area-inset-bottom))] pt-3.5 sm:px-6">
      <!--
        Separate, unpadded row so `min-h` actually binds — with border-box the
        padding above would swallow it. It matches the `lg` button height, which
        holds the bar steady for the frame between one set of actions leaving
        and the next entering.
      -->
      <div class="flex min-h-14 w-full items-center gap-3">
        <slot />
      </div>
    </div>
  </div>
</template>
