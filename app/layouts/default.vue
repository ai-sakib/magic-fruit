<template>
  <div class="relative isolate flex min-h-dvh flex-col">
    <BackgroundDecor />

    <div
      class="mx-auto flex w-full max-w-3xl flex-1 flex-col px-4 pt-[env(safe-area-inset-top)] sm:px-6">
      <AppHeader />

      <main class="flex flex-1 flex-col">
        <slot />
      </main>
    </div>
  </div>
</template>
