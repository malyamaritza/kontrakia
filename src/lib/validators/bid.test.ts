import { describe, it, expect } from 'vitest'
import { getBidHints } from './bid'

describe('getBidHints', () => {
  it('sets upper to current_lowest_amount - 1 when current_lowest_amount exists', () => {
    const hints = getBidHints({
      price_floor: 500000,
      budget_max: 2000000,
      current_lowest_amount: 1500000,
    })
    expect(hints.lower).toBe(500000)
    expect(hints.upper).toBe(1499999)
  })

  it('sets upper to budget_max when there are no bids yet', () => {
    const hints = getBidHints({
      price_floor: 300000,
      budget_max: 1000000,
      current_lowest_amount: null,
    })
    expect(hints.lower).toBe(300000)
    expect(hints.upper).toBe(1000000)
  })

  it('handles null/undefined values safely', () => {
    const hints = getBidHints({
      price_floor: undefined,
      budget_max: undefined,
      current_lowest_amount: undefined,
    })
    expect(hints.lower).toBeNull()
    expect(hints.upper).toBeNull()
  })
})
