import { describe, it, expect } from 'vitest'
import { formatRupiah } from '@/lib/format'

describe('lib/format', () => {
  it('formats integer rupiah correctly', () => {
    expect(formatRupiah(1250000)).toBe('Rp1.250.000')
    expect(formatRupiah(0)).toBe('Rp0')
  })
})
