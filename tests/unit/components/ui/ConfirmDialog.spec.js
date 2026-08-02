import { afterEach, describe, expect, it } from 'vitest'
import { mountWith } from '~~/tests/utils/mount'
import ConfirmDialog from '@/components/ui/ConfirmDialog.vue'

const props = {
  title: 'Leave the game?',
  message: 'Your answers so far will be lost.',
  confirmLabel: 'Leave',
  cancelLabel: 'Keep playing',
}

const factory = () =>
  mountWith(ConfirmDialog, { props, stubs: { teleport: true } })

afterEach(() => {
  document.body.innerHTML = ''
})

describe('@/components/ui/ConfirmDialog.vue', () => {
  it('renders the title, message and both labels', () => {
    const wrapper = factory()

    expect(wrapper.find('[data-testid="confirm-title"]').text()).toBe(
      props.title
    )
    expect(wrapper.find('[data-testid="confirm-message"]').text()).toBe(
      props.message
    )
    expect(wrapper.find('[data-testid="confirm-accept"]').text()).toBe(
      props.confirmLabel
    )
    expect(wrapper.find('[data-testid="confirm-cancel"]').text()).toBe(
      props.cancelLabel
    )
  })

  it('describes itself to assistive tech', () => {
    const dialog = factory().find('[role="alertdialog"]')

    expect(dialog.attributes('aria-modal')).toBe('true')
    expect(dialog.attributes('aria-labelledby')).toBeTruthy()
    expect(dialog.attributes('aria-describedby')).toBeTruthy()
  })

  it('emits "confirm" from the accept button', async () => {
    const wrapper = factory()

    await wrapper.find('[data-testid="confirm-accept"]').trigger('click')

    expect(wrapper.emitted('confirm')).toBeTruthy()
    expect(wrapper.emitted('cancel')).toBeFalsy()
  })

  it('emits "cancel" from the cancel button', async () => {
    const wrapper = factory()

    await wrapper.find('[data-testid="confirm-cancel"]').trigger('click')

    expect(wrapper.emitted('cancel')).toBeTruthy()
    expect(wrapper.emitted('confirm')).toBeFalsy()
  })

  it('emits "cancel" when the backdrop is clicked', async () => {
    const wrapper = factory()

    await wrapper.find('[data-testid="confirm-backdrop"]').trigger('click')

    expect(wrapper.emitted('cancel')).toBeTruthy()
  })

  it('emits "cancel" on Escape', async () => {
    const wrapper = factory()

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))

    expect(wrapper.emitted('cancel')).toBeTruthy()
  })

  it('ignores other keys', () => {
    const wrapper = factory()

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }))

    expect(wrapper.emitted('cancel')).toBeFalsy()
  })

  it('stops listening for Escape once unmounted', () => {
    const wrapper = factory()

    wrapper.unmount()
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))

    expect(wrapper.emitted('cancel')).toBeFalsy()
  })
})
