import { describe, it, expect } from 'vitest'
import {
  calcDpAmounts,
  isValidDpPercent,
  getSchemeLabel,
  getStageLabel,
} from './payment'

describe('lib/payment - calcDpAmounts', () => {
  it('calculates even total amounts correctly (50% and 30%)', () => {
    const res50 = calcDpAmounts(1000000, 50)
    expect(res50.dpAmount).toBe(500000)
    expect(res50.finalAmount).toBe(500000)
    expect(res50.dpAmount + res50.finalAmount).toBe(1000000)

    const res30 = calcDpAmounts(1000000, 30)
    expect(res30.dpAmount).toBe(300000)
    expect(res30.finalAmount).toBe(700000)
    expect(res30.dpAmount + res30.finalAmount).toBe(1000000)
  })

  it('calculates odd total amount with floor rounding preserving exact sum', () => {
    // T-15c: DP 33% total Rp1.000.001 -> floor(1000001 * 0.33) = 330000, final = 670001
    const res = calcDpAmounts(1000001, 33)
    expect(res.dpAmount).toBe(330000)
    expect(res.finalAmount).toBe(670001)
    expect(res.dpAmount + res.finalAmount).toBe(1000001)
  })

  it('handles boundary percentages: 10% (min) and 90% (max)', () => {
    const resMin = calcDpAmounts(1000000, 10)
    expect(resMin.dpAmount).toBe(100000)
    expect(resMin.finalAmount).toBe(900000)

    const resMax = calcDpAmounts(1000000, 90)
    expect(resMax.dpAmount).toBe(900000)
    expect(resMax.finalAmount).toBe(100000)
  })
})

describe('lib/payment - isValidDpPercent', () => {
  it('accepts integers between 10 and 90', () => {
    expect(isValidDpPercent(10)).toBe(true)
    expect(isValidDpPercent(50)).toBe(true)
    expect(isValidDpPercent(90)).toBe(true)
    expect(isValidDpPercent(33)).toBe(true)
    expect(isValidDpPercent('30')).toBe(true)
  })

  it('rejects values outside 10..90 range, non-integers, and empty inputs', () => {
    expect(isValidDpPercent(0)).toBe(false)
    expect(isValidDpPercent(5)).toBe(false)
    expect(isValidDpPercent(9)).toBe(false)
    expect(isValidDpPercent(91)).toBe(false)
    expect(isValidDpPercent(95)).toBe(false)
    expect(isValidDpPercent(100)).toBe(false)
    expect(isValidDpPercent(-10)).toBe(false)
    expect(isValidDpPercent(12.5)).toBe(false)
    expect(isValidDpPercent('abc')).toBe(false)
    expect(isValidDpPercent('')).toBe(false)
    expect(isValidDpPercent(null)).toBe(false)
    expect(isValidDpPercent(undefined)).toBe(false)
  })
})

describe('lib/payment - getSchemeLabel', () => {
  it('returns appropriate scheme descriptions', () => {
    expect(getSchemeLabel('full_after_completion')).toBe('Pelunasan 100% setelah selesai')
    expect(getSchemeLabel({ payment_scheme: 'full_after_completion' })).toBe(
      'Pelunasan 100% setelah selesai'
    )

    expect(getSchemeLabel('dp_percentage', 30)).toBe('DP 30% + Pelunasan 70%')
    expect(getSchemeLabel({ payment_scheme: 'dp_percentage', dp_percent: 50 })).toBe(
      'DP 50% + Pelunasan 50%'
    )

    expect(getSchemeLabel({ payment_scheme: 'dp_percentage', dp_percent: null })).toBe(
      'Uang Muka (DP) + Pelunasan'
    )
  })
})

describe('lib/payment - getStageLabel', () => {
  it('formats payment stages with dynamic percentages', () => {
    expect(getStageLabel('full')).toBe('Pelunasan 100%')
    expect(getStageLabel('dp', 30)).toBe('DP 30%')
    expect(getStageLabel('final', 30)).toBe('Pelunasan 70%')
    expect(getStageLabel('dp', { dp_percent: 50 })).toBe('DP 50%')
    expect(getStageLabel('final', { dp_percent: 50 })).toBe('Pelunasan 50%')
    expect(getStageLabel('dp', null)).toBe('Uang Muka (DP)')
    expect(getStageLabel('final', null)).toBe('Pelunasan')
  })
})
