import { describe, expect, it } from 'vitest'
import { mountWith, messages } from '~~/tests/utils/mount'
import BoardScreen from '@/components/game/BoardScreen.vue'
import { ALL_FRUITS } from '@/constants/fruits'

const factory = () => mountWith(BoardScreen, { props: { fruits: ALL_FRUITS } })

describe('@/components/game/BoardScreen.vue', () => {
  it('asks the player to pick a fruit', () => {
    expect(factory().find('[data-testid="board-title"]').text()).toBe(
      messages.en['fruit.pick-fruit']
    )
  })

  it('tells the player to keep it secret', () => {
    expect(factory().text()).toContain(messages.en['board.hint'])
  })

  it('shows the whole catalogue', () => {
    expect(factory().findAll('[data-testid="fruit"]')).toHaveLength(
      ALL_FRUITS.length
    )
  })

  // Its actions live in the shared GameActions bar; see that component's spec.
  it('owns no action bar of its own', () => {
    expect(factory().find('[data-testid="action-bar"]').exists()).toBe(false)
  })
})
