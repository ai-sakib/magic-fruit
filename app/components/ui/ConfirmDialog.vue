<script setup lang="ts">
defineProps<{
  title: string
  message: string
  confirmLabel: string
  cancelLabel: string
}>()

const emit = defineEmits<{ confirm: []; cancel: [] }>()

// A native modal <dialog> gives focus trapping, Escape and a backdrop for free.
const dialog = useTemplateRef('dialog')
const titleId = useId()
const messageId = useId()

onMounted(() => dialog.value?.showModal())
</script>

<template>
  <dialog
    ref="dialog"
    data-testid="confirm-dialog"
    role="alertdialog"
    :aria-labelledby="titleId"
    :aria-describedby="messageId"
    class="m-auto w-full max-w-sm bg-transparent p-4 backdrop:bg-black/50 backdrop:backdrop-blur-sm"
    @cancel.prevent="emit('cancel')"
    @click.self="emit('cancel')">
    <div
      class="flex animate-pop flex-col items-center gap-2 card-surface p-6 text-center text-ink">
      <MagicMascot mood="surprised" class="size-24" />

      <h2 :id="titleId" data-testid="confirm-title" class="text-2xl font-bold">
        {{ title }}
      </h2>
      <p :id="messageId" data-testid="confirm-message" class="text-muted">
        {{ message }}
      </p>

      <div class="mt-4 flex w-full flex-col-reverse gap-3 sm:flex-row">
        <!-- `autofocus` lands on the safe choice. -->
        <BaseButton
          autofocus
          data-testid="confirm-cancel"
          class="flex-1"
          @click="emit('cancel')">
          {{ cancelLabel }}
        </BaseButton>
        <BaseButton
          data-testid="confirm-accept"
          variant="neutral"
          class="flex-1"
          @click="emit('confirm')">
          {{ confirmLabel }}
        </BaseButton>
      </div>
    </div>
  </dialog>
</template>
