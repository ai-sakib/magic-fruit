<template>
  <Teleport to="body">
    <div
      data-testid="confirm-dialog"
      class="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center">
      <!-- Backdrop. Clicking it is the same as cancelling. -->
      <div
        data-testid="confirm-backdrop"
        class="absolute inset-0 bg-black/50 backdrop-blur-sm"
        @click="$emit('cancel')" />

      <div
        role="alertdialog"
        aria-modal="true"
        :aria-labelledby="titleId"
        :aria-describedby="messageId"
        class="card-surface relative w-full max-w-sm animate-pop p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:pb-5">
        <h2
          :id="titleId"
          data-testid="confirm-title"
          class="text-lg font-extrabold tracking-tight"
          v-text="title" />

        <p
          :id="messageId"
          data-testid="confirm-message"
          class="mt-1.5 text-sm text-muted"
          v-text="message" />

        <div class="mt-5 flex flex-col-reverse gap-2.5 sm:flex-row">
          <BaseButton
            ref="cancelButton"
            data-testid="confirm-cancel"
            variant="neutral"
            class="flex-1"
            @click="$emit('cancel')">
            {{ cancelLabel }}
          </BaseButton>

          <BaseButton
            data-testid="confirm-accept"
            variant="negative"
            class="flex-1"
            @click="$emit('confirm')">
            {{ confirmLabel }}
          </BaseButton>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref, useId } from 'vue'
import BaseButton from '@/components/ui/BaseButton.vue'

defineProps({
  title: { type: String, required: true },
  message: { type: String, default: '' },
  confirmLabel: { type: String, required: true },
  cancelLabel: { type: String, required: true },
})
const emit = defineEmits(['confirm', 'cancel'])

const id = useId()
const titleId = `${id}-title`
const messageId = `${id}-message`

const cancelButton = ref(null)

function onKeydown(event) {
  if (event.key === 'Escape') {
    emit('cancel')
  }
}

onMounted(() => {
  document.addEventListener('keydown', onKeydown)
  // Focus the safe option — this dialog only ever guards a destructive action.
  cancelButton.value?.$el?.focus()
})

onBeforeUnmount(() => document.removeEventListener('keydown', onKeydown))
</script>
